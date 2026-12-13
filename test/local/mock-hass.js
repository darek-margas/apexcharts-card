// Minimal fake Home Assistant for rendering the card outside HA.
// Values are a deterministic function of (entity, time), aligned to a fixed
// grid, so two pages loaded a few seconds apart get identical data.

const MIN = 60 * 1000;
const HOUR = 60 * MIN;

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Deterministic noise in [0, 1) for an entity at a grid slot.
function noise(entity, slot) {
  let t = (hash(entity) ^ Math.imul(slot | 0, 2654435761)) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function hourOfDay(t) {
  const d = new Date(t);
  return d.getHours() + d.getMinutes() / 60;
}

const ENTITIES = {
  'sensor.living_room_temperature': {
    name: 'Living room temperature',
    unit: '°C',
    step: 5 * MIN,
    value: (t, n) => 21 + 3 * Math.sin((2 * Math.PI * (hourOfDay(t) - 10)) / 24) + (n - 0.5),
    precision: 1,
  },
  'sensor.living_room_humidity': {
    name: 'Living room humidity',
    unit: '%',
    step: 5 * MIN,
    value: (t, n) => 55 - 10 * Math.sin((2 * Math.PI * (hourOfDay(t) - 10)) / 24) + 4 * (n - 0.5),
    precision: 0,
  },
  'sensor.house_power': {
    name: 'House power',
    unit: 'W',
    step: 2 * MIN,
    value: (t, n) => 250 + 300 * n + (n > 0.93 ? 2200 : 0) + (hourOfDay(t) > 17 && hourOfDay(t) < 21 ? 600 : 0),
    precision: 0,
  },
  'sensor.solar_power': {
    name: 'Solar power',
    unit: 'W',
    step: 5 * MIN,
    value: (t, n) => {
      const h = hourOfDay(t);
      if (h < 6 || h > 18) return 0;
      return 4000 * Math.sin((Math.PI * (h - 6)) / 12) * (0.6 + 0.4 * n);
    },
    precision: 0,
  },
  'sensor.battery_level': {
    name: 'Battery level',
    unit: '%',
    step: 5 * MIN,
    value: (t) => 55 + 40 * Math.sin((2 * Math.PI * t) / (9 * HOUR)),
    precision: 0,
  },
  'sensor.house_energy': {
    name: 'House energy',
    unit: 'kWh',
    step: 5 * MIN,
    // Energy in kWh used during this 5-minute slot.
    value: (t, n) => ENTITIES['sensor.house_power'].value(t, n) / 12 / 1000,
    precision: 2,
    stateClass: 'total_increasing',
  },
  'sensor.people_home': {
    name: 'People home',
    step: 15 * MIN,
    // Small integer range (0..3) for y-axis tick tests.
    value: (t, n) => {
      const h = hourOfDay(t);
      if (h > 8 && h < 17) return n > 0.7 ? 1 : 0;
      return n > 0.5 ? 3 : 2;
    },
    precision: 0,
  },
  'sensor.flaky_power': {
    name: 'Flaky power meter',
    unit: 'W',
    step: 5 * MIN,
    // Goes unavailable for whole hours at a time, so grouped buckets come out null.
    value: (t, n) => (Math.floor(t / HOUR) % 4 === 1 ? null : 400 + 300 * n),
    precision: 0,
  },
  'sensor.outside_temperature_min': {
    name: 'Outside min',
    unit: '°C',
    step: 15 * MIN,
    value: (t, n) => 3 + 3 * Math.sin((2 * Math.PI * (hourOfDay(t) - 14)) / 24) + (n - 0.5),
    precision: 1,
  },
  'sensor.outside_temperature_max': {
    name: 'Outside max',
    unit: '°C',
    step: 15 * MIN,
    value: (t, n) => 9 + 4 * Math.sin((2 * Math.PI * (hourOfDay(t) - 14)) / 24) + (n - 0.5),
    precision: 1,
  },
  'binary_sensor.front_door': {
    name: 'Front door',
    step: 20 * MIN,
    // Open now and then during the day, closed at night.
    state: (t, n) => (hourOfDay(t) > 7 && hourOfDay(t) < 22 && n > 0.75 ? 'on' : 'off'),
    attributes: () => ({ device_class: 'door' }),
  },
  'weather.home': {
    name: 'Home',
    step: 10 * MIN,
    state: () => 'partlycloudy',
    attributes: (t, n) => ({
      temperature: Math.round((6 + 4 * Math.sin((2 * Math.PI * (hourOfDay(t) - 14)) / 24) + (n - 0.5)) * 10) / 10,
      humidity: Math.round(70 + 20 * n),
    }),
  },
};

function round(v, p) {
  const f = 10 ** p;
  return Math.round(v * f) / f;
}

function slotOf(def, t) {
  return Math.floor(t / def.step);
}

function stateAt(entityId, t) {
  const def = ENTITIES[entityId];
  const slot = slotOf(def, t);
  const ts = slot * def.step;
  const n = noise(entityId, slot);
  const attributes = { friendly_name: def.name };
  if (def.unit) attributes.unit_of_measurement = def.unit;
  if (def.stateClass) attributes.state_class = def.stateClass;
  let state;
  if (def.state) {
    state = def.state(ts, n);
    Object.assign(attributes, def.attributes(ts, n));
  } else {
    const v = def.value(ts, n);
    state = v === null ? 'unavailable' : String(round(v, def.precision));
  }
  const iso = new Date(ts).toISOString();
  return { entity_id: entityId, state, attributes, last_changed: iso, last_updated: iso, context: { id: '' } };
}

function historyPeriod(path) {
  // history/period/<start>?filter_entity_id=...&end_time=...&skip_initial_state&...
  const [base, query = ''] = path.split('?');
  const params = new URLSearchParams(query);
  const now = Date.now();
  const startStr = base.split('/')[2];
  const start = startStr ? new Date(decodeURIComponent(startStr)).getTime() : now - 24 * HOUR;
  const end = Math.min(params.get('end_time') ? new Date(params.get('end_time')).getTime() : now, now);
  const skipInitial = params.has('skip_initial_state');
  return params
    .get('filter_entity_id')
    .split(',')
    .map((id) => {
      const def = ENTITIES[id];
      if (!def) return [];
      const out = [];
      if (!skipInitial && start <= end) {
        const first = stateAt(id, start);
        const iso = new Date(start).toISOString();
        out.push({ ...first, last_changed: iso, last_updated: iso });
      }
      for (let s = slotOf(def, start) + 1; s * def.step <= end; s++) {
        out.push(stateAt(id, s * def.step));
      }
      return out;
    });
}

const PERIODS = {
  '5minute': 5 * MIN,
  hour: HOUR,
};

function periodStart(period, t) {
  const d = new Date(t);
  if (PERIODS[period]) return Math.floor(t / PERIODS[period]) * PERIODS[period];
  d.setHours(0, 0, 0, 0);
  if (period === 'week') d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  if (period === 'month') d.setDate(1);
  return d.getTime();
}

function nextPeriod(period, t) {
  if (PERIODS[period]) return t + PERIODS[period];
  const d = new Date(t);
  if (period === 'day') d.setDate(d.getDate() + 1);
  if (period === 'week') d.setDate(d.getDate() + 7);
  if (period === 'month') d.setMonth(d.getMonth() + 1);
  return d.getTime();
}

function statistics(msg) {
  const now = Date.now();
  const period = msg.period || 'hour';
  const start = new Date(msg.start_time).getTime();
  const end = Math.min(msg.end_time ? new Date(msg.end_time).getTime() : now, now);
  const result = {};
  for (const id of msg.statistic_ids) {
    const def = ENTITIES[id];
    if (!def || def.state) continue;
    const rows = [];
    let sum = 1000;
    for (let p = periodStart(period, start); p < end; p = nextPeriod(period, p)) {
      const pEnd = nextPeriod(period, p);
      const values = [];
      for (let s = slotOf(def, p); s * def.step < Math.min(pEnd, now); s++) {
        const v = def.value(s * def.step, noise(id, s));
        if (v !== null) values.push(v);
      }
      if (!values.length) continue;
      const change = values.reduce((a, b) => a + b, 0);
      sum += change;
      rows.push({
        start: p,
        end: pEnd,
        mean: round(change / values.length, 3),
        min: round(Math.min(...values), 3),
        max: round(Math.max(...values), 3),
        state: round(values[values.length - 1], 3),
        sum: round(sum, 3),
        change: round(change, 3),
      });
    }
    result[id] = rows;
  }
  return result;
}

export function createHass(onChange) {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const build = () => {
    const now = Date.now();
    const states = {};
    for (const id of Object.keys(ENTITIES)) states[id] = stateAt(id, now);
    return {
      states,
      language: 'en',
      selectedLanguage: null,
      locale: {
        language: 'en',
        number_format: 'language',
        time_format: 'language',
        date_format: 'language',
        first_weekday: 'language',
        time_zone: 'local',
      },
      config: { time_zone: tz, unit_system: { temperature: '°C' }, version: '2026.12.0' },
      themes: { darkMode: false },
      user: { id: 'test', name: 'Test', is_admin: true },
      callApi: async (method, path) => {
        if (method === 'GET' && path.startsWith('history/period')) return historyPeriod(path);
        throw new Error(`mock-hass: unsupported callApi ${method} ${path}`);
      },
      callWS: async (msg) => {
        if (msg.type === 'recorder/statistics_during_period') return statistics(msg);
        throw new Error(`mock-hass: unsupported callWS ${msg.type}`);
      },
      callService: async (domain, service, data) => console.info('mock-hass callService', domain, service, data),
    };
  };
  let current = build();
  // Push a new hass object every 30s; entity objects only change when their grid slot does.
  setInterval(() => {
    const next = build();
    for (const id of Object.keys(next.states)) {
      if (next.states[id].last_changed === current.states[id].last_changed) next.states[id] = current.states[id];
    }
    current = next;
    onChange?.(current);
  }, 30 * 1000);
  return current;
}
