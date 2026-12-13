// Card configs rendered by the local test page. Each one exercises a
// feature area; cache is off so every load goes through the mock hass.

const T = 'sensor.living_room_temperature';
const H = 'sensor.living_room_humidity';
const P = 'sensor.house_power';
const S = 'sensor.solar_power';
const B = 'sensor.battery_level';
const E = 'sensor.house_energy';

export const scenarios = [
  {
    id: 'line-header',
    title: 'Line, header states, extremas',
    config: {
      header: { show: true, title: 'Temperature', show_states: true, colorize_states: true },
      graph_span: '24h',
      series: [{ entity: T, name: 'Temp', show: { extremas: true } }],
    },
  },
  {
    id: 'area-gradient',
    title: 'Area, apex_config gradient + toolbar, invert',
    config: {
      graph_span: '6h',
      header: { show: true, title: 'Power in/out' },
      apex_config: {
        chart: { toolbar: { show: true, tools: { zoom: true, zoomin: true, zoomout: true, pan: true, reset: true } }, zoom: { enabled: true } },
        fill: { type: 'gradient', gradient: { type: 'vertical', shadeIntensity: 0.8, inverseColors: false } },
      },
      series: [
        { entity: S, name: 'Solar', type: 'area', curve: 'straight', color: '#f1c40f', show: { extremas: true } },
        { entity: P, name: 'House', type: 'area', curve: 'straight', invert: true, show: { extremas: 'time' } },
      ],
    },
  },
  {
    id: 'column-group-by',
    title: 'Columns, group_by 1h avg/max, datalabels',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Power per hour' },
      series: [
        { entity: P, name: 'Avg', type: 'column', group_by: { duration: '1h', func: 'avg' }, show: { datalabels: true } },
        { entity: P, name: 'Max', type: 'column', group_by: { duration: '1h', func: 'max' } },
      ],
    },
  },
  {
    id: 'stacked',
    title: 'Stacked columns',
    config: {
      graph_span: '24h',
      stacked: true,
      header: { show: true, title: 'Stacked' },
      all_series_config: { type: 'column', group_by: { duration: '2h', func: 'avg' } },
      series: [
        { entity: P, name: 'House' },
        { entity: S, name: 'Solar' },
      ],
    },
  },
  {
    id: 'multi-yaxis',
    title: 'Two y-axes, soft min/max',
    config: {
      graph_span: '24h',
      header: { show: true, title: 'Climate', show_states: true },
      yaxis: [
        { id: 'temp', min: '~18', max: '~24', decimals: 1 },
        { id: 'hum', opposite: true, min: 0, max: 100, decimals: 0 },
      ],
      series: [
        { entity: T, name: 'Temp', yaxis_id: 'temp' },
        { entity: H, name: 'Humidity', yaxis_id: 'hum', type: 'area', opacity: 0.2 },
      ],
    },
  },
  {
    id: 'span-now',
    title: 'span start day, now marker, extend_to now',
    config: {
      graph_span: '1d',
      span: { start: 'day' },
      now: { show: true, label: 'Now' },
      header: { show: true, title: 'Solar today' },
      series: [{ entity: S, name: 'Solar', type: 'area', extend_to: 'now', group_by: { duration: '15min', func: 'avg' } }],
    },
  },
  {
    id: 'offset-compare',
    title: 'Today vs yesterday (offset)',
    config: {
      graph_span: '24h',
      header: { show: true, title: 'Temp vs yesterday', show_states: true },
      series: [
        { entity: T, name: 'Today' },
        { entity: T, name: 'Yesterday', offset: '-1d', stroke_dash: 4, show: { offset_in_name: true } },
      ],
    },
  },
  {
    id: 'pie',
    title: 'Pie',
    config: {
      chart_type: 'pie',
      header: { show: true, title: 'Pie' },
      series: [
        { entity: P, name: 'House' },
        { entity: S, name: 'Solar' },
      ],
    },
  },
  {
    id: 'donut',
    title: 'Donut, datalabels percent',
    config: {
      chart_type: 'donut',
      header: { show: true, title: 'Donut', show_states: true },
      series: [
        { entity: P, name: 'House', show: { datalabels: 'percent' } },
        { entity: S, name: 'Solar', show: { datalabels: 'percent' } },
      ],
    },
  },
  {
    id: 'radialbar',
    title: 'RadialBar',
    config: {
      chart_type: 'radialBar',
      header: { show: true, title: 'Battery', show_states: true },
      series: [{ entity: B, name: 'Battery', min: 0, max: 100 }],
    },
  },
  {
    id: 'scatter',
    title: 'Scatter',
    config: {
      chart_type: 'scatter',
      graph_span: '12h',
      header: { show: true, title: 'Scatter' },
      series: [{ entity: T, name: 'Temp' }],
    },
  },
  {
    id: 'color-threshold',
    title: 'experimental.color_threshold',
    config: {
      experimental: { color_threshold: true },
      graph_span: '24h',
      header: { show: true, title: 'Thresholds', show_states: true, colorize_states: true },
      series: [
        {
          entity: T,
          name: 'Temp',
          type: 'area',
          show: { header_color_threshold: true },
          color_threshold: [
            { value: 18, color: '#3498db' },
            { value: 21, color: '#2ecc71' },
            { value: 23, color: '#e74c3c' },
          ],
        },
      ],
    },
  },
  {
    id: 'brush',
    title: 'experimental.brush',
    config: {
      experimental: { brush: true },
      graph_span: '2d',
      brush: { selection_span: '6h' },
      header: { show: true, title: 'Brush' },
      series: [{ entity: T, name: 'Temp', show: { in_brush: true } }, { entity: H, name: 'Humidity', show: { in_brush: false } }],
    },
  },
  {
    id: 'statistics',
    title: 'Long-term statistics, daily change',
    config: {
      graph_span: '7d',
      span: { end: 'day' },
      header: { show: true, title: 'Energy per day' },
      series: [
        {
          entity: E,
          name: 'Energy',
          type: 'column',
          float_precision: 1,
          statistics: { type: 'change', period: 'day', align: 'middle' },
          show: { datalabels: true },
        },
      ],
    },
  },
  {
    id: 'data-generator',
    title: 'data_generator',
    config: {
      graph_span: '6h',
      header: { show: true, title: 'Generated' },
      series: [
        {
          entity: T,
          name: 'Sine',
          data_generator: `
            const out = [];
            for (let t = start.getTime(); t <= end.getTime(); t += 10 * 60 * 1000) {
              out.push([t, Math.round(Math.sin(t / 3600000) * 100) / 10]);
            }
            return out;`,
        },
      ],
    },
  },
  {
    id: 'attribute-stepline',
    title: 'Attribute, stepline, legend values',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Outdoor (weather attribute)' },
      series: [
        { entity: 'weather.home', attribute: 'temperature', name: 'Outdoor', unit: '°C', curve: 'stepline', fill_raw: 'last', show: { legend_value: true } },
        { entity: 'weather.home', attribute: 'humidity', name: 'Humidity', unit: '%', curve: 'stepline', show: { legend_value: true } },
      ],
    },
  },
  {
    id: 'minimal-transform',
    title: 'layout minimal, transform, float_precision',
    config: {
      graph_span: '24h',
      layout: 'minimal',
      header: { show: true, title: 'Humidity ratio', show_states: true },
      series: [{ entity: H, name: 'Ratio', transform: 'return x / 100;', float_precision: 2, unit: '' }],
    },
  },
  {
    id: 'locale-de',
    title: 'locale de, 24h clock',
    config: {
      locale: 'de',
      graph_span: '24h',
      header: { show: true, title: 'Leistung', show_states: true },
      series: [{ entity: P, name: 'Haus', group_by: { duration: '30min', func: 'avg' } }],
    },
  },
  // Behaviour fixed upstream between ApexCharts 4.7.0 and 5.3.3 (what the 2.2.4 release shipped).
  // Each one is set up to hit the case described in the public issue.
  {
    id: 'fix-5036-last-datalabel',
    title: '#5036: last data label cut off at right edge',
    config: {
      graph_span: '6h',
      header: { show: true, title: 'Long labels at the edge' },
      series: [
        {
          entity: P,
          name: 'Power',
          unit: 'mW',
          transform: 'return x * 1000;',
          float_precision: 0,
          group_by: { duration: '1h', func: 'avg' },
          show: { datalabels: true },
        },
      ],
    },
  },
  {
    id: 'datalabels-zoomed',
    title: 'Data labels after zoom: points just outside the plot keep their labels outside',
    // Zooms so the first and last labelled points sit 22px outside the plot.
    zoomPastEdges: 22,
    config: {
      graph_span: '6h',
      header: { show: true, title: 'Zoomed, labels at the edge' },
      series: [
        {
          entity: P,
          name: 'Power',
          unit: 'mW',
          transform: 'return x * 1000;',
          float_precision: 0,
          group_by: { duration: '1h', func: 'avg' },
          show: { datalabels: true },
        },
      ],
    },
  },
  {
    id: 'fix-5040-first-bar',
    title: '#5040: first column missing or cropped',
    config: {
      graph_span: '7d',
      span: { end: 'day' },
      header: { show: true, title: 'Daily columns' },
      all_series_config: { type: 'column', group_by: { duration: '1d', func: 'avg' } },
      series: [
        { entity: P, name: 'House' },
        { entity: S, name: 'Solar' },
      ],
    },
  },
  {
    id: 'fix-4964-xlabel-trim',
    title: '#4964: trimmed x-axis labels not shown (narrow card)',
    width: 280,
    config: {
      graph_span: '24h',
      header: { show: true, title: 'Narrow' },
      apex_config: {
        xaxis: { labels: { trim: true, hideOverlappingLabels: false, format: 'dddd HH:mm' } },
      },
      series: [{ entity: T, name: 'Temp' }],
    },
  },
  {
    id: 'fix-small-range-ticks',
    title: 'Y ticks on a small integer range (0..3)',
    config: {
      graph_span: '24h',
      header: { show: true, title: 'People home', show_states: true },
      yaxis: [{ min: 0, decimals: 0 }],
      series: [{ entity: 'sensor.people_home', name: 'People', curve: 'stepline' }],
    },
  },
  {
    id: 'fix-null-bars',
    title: 'Null values in columns (isNullValue)',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Meter with gaps' },
      series: [
        {
          entity: 'sensor.flaky_power',
          name: 'Flaky',
          type: 'column',
          group_by: { duration: '1h', func: 'avg', fill: 'null' },
          show: { datalabels: true },
        },
      ],
    },
  },
  {
    id: 'fix-touch-toolbar',
    title: 'Pan/zoom-select toolbar on touch devices (check in mobile emulation)',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Toolbar' },
      apex_config: {
        chart: {
          toolbar: { show: true, tools: { download: false, selection: true, zoom: true, zoomin: true, zoomout: true, pan: true, reset: true } },
          zoom: { enabled: true },
        },
      },
      series: [{ entity: P, name: 'Power' }],
    },
  },
  // Changes cherry-picked from upstream's unreleased dev branch.
  {
    id: 'dev-edit-reconfigure',
    title: 'Editor: setConfig again with a changed config (upstream e18c69f)',
    // Calls setConfig a second time with these changes once the chart is drawn,
    // as the dashboard editor does on every edit.
    reconfigure: {
      header: { show: true, title: 'After edit', show_states: true },
      series: [{ entity: T, name: 'Renamed', color: '#9b59b6', type: 'column', group_by: { duration: '2h', func: 'avg' } }],
    },
    config: {
      graph_span: '24h',
      header: { show: true, title: 'Before edit', show_states: true },
      series: [{ entity: T, name: 'Temp', color: '#e67e22' }],
    },
  },
  {
    id: 'dev-unit-before-value',
    title: 'show.unit: before_value and false (upstream 97447eb)',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Unit placement', show_states: true },
      series: [
        { entity: P, name: 'Cost', unit: '$', transform: 'return x / 1000;', float_precision: 2, show: { unit: 'before_value', legend_value: true } },
        { entity: T, name: 'No unit', show: { unit: false, legend_value: true } },
        { entity: H, name: 'Default', show: { legend_value: true } },
      ],
    },
  },
  {
    id: 'dev-float-precision-padding',
    title: 'float_precision pads with zeros (upstream 59dea8f, #841)',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Padding', show_states: true },
      series: [
        { entity: T, name: '3 digits', float_precision: 3, show: { legend_value: true } },
        { entity: H, name: '2 digits', float_precision: 2, show: { legend_value: true } },
        { entity: H, name: 'unset', show: { legend_value: true } },
      ],
    },
  },
  {
    id: 'up-timeline',
    title: 'chart_type: timeline (upstream 2.4.0)',
    config: {
      chart_type: 'timeline',
      graph_span: '24h',
      header: { show: true, title: 'Timeline', show_states: true, colorize_states: true },
      all_series_config: { show: { datalabels: true } },
      series: [
        { entity: 'binary_sensor.front_door', state_map: { on: { color: '#e74c3c', label: 'Open' }, off: { color: '#2ecc71' } } },
        { entity: 'sensor.people_home', name: 'People' },
      ],
    },
  },
  {
    id: 'up-candlestick',
    title: 'type: candlestick, group_by 1h (upstream 2.4.0)',
    config: {
      graph_span: '12h',
      header: { show: true, title: 'Candles', show_states: true },
      series: [{ entity: T, name: 'Temp', type: 'candlestick', group_by: { duration: '1h', start_with_last: true } }],
    },
  },
  {
    id: 'up-rangearea',
    title: 'rangeArea band from two entities + line (upstream 2.4.0)',
    config: {
      graph_span: '24h',
      header: { show: true, title: 'Outside band', show_states: true },
      series: [
        { type: 'rangeArea', name: 'Min/max', range: { low: { entity: 'sensor.outside_temperature_min' }, high: { entity: 'sensor.outside_temperature_max' } } },
        { entity: 'weather.home', attribute: 'temperature', name: 'Forecast temp' },
      ],
    },
  },
  {
    id: 'up-range-selector',
    title: 'range_selector buttons + arrows, statistics columns (upstream 2.4.0)',
    config: {
      header: { show: true, title: 'Energy', show_states: true },
      all_series_config: { type: 'column', statistics: { type: 'change', period: 'day' } },
      series: [{ entity: E, name: 'Energy' }],
      range_selector: { default: 'this_week', navigation: true, presets: ['today', 'this_week', 'this_month'] },
    },
  },
];
