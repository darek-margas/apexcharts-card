import { ApexLocale } from 'apexcharts';
import * as ar from '../vendor/apexcharts/src/locales/ar.json';
import * as be_cyrl from '../vendor/apexcharts/src/locales/be-cyrl.json';
import * as be_latn from '../vendor/apexcharts/src/locales/be-latn.json';
import * as ca from '../vendor/apexcharts/src/locales/ca.json';
import * as cs from '../vendor/apexcharts/src/locales/cs.json';
import * as da from '../vendor/apexcharts/src/locales/da.json';
import * as de from '../vendor/apexcharts/src/locales/de.json';
import * as el from '../vendor/apexcharts/src/locales/el.json';
import * as en from '../vendor/apexcharts/src/locales/en.json';
import * as es from '../vendor/apexcharts/src/locales/es.json';
import * as et from '../vendor/apexcharts/src/locales/et.json';
import * as fa from '../vendor/apexcharts/src/locales/fa.json';
import * as fi from '../vendor/apexcharts/src/locales/fi.json';
import * as fr from '../vendor/apexcharts/src/locales/fr.json';
import * as he from '../vendor/apexcharts/src/locales/he.json';
import * as hi from '../vendor/apexcharts/src/locales/hi.json';
import * as hr from '../vendor/apexcharts/src/locales/hr.json';
import * as hu from '../vendor/apexcharts/src/locales/hu.json';
import * as hy from '../vendor/apexcharts/src/locales/hy.json';
import * as id from '../vendor/apexcharts/src/locales/id.json';
import * as it from '../vendor/apexcharts/src/locales/it.json';
import * as ja from '../vendor/apexcharts/src/locales/ja.json';
import * as ka from '../vendor/apexcharts/src/locales/ka.json';
import * as ko from '../vendor/apexcharts/src/locales/ko.json';
import * as lt from '../vendor/apexcharts/src/locales/lt.json';
import * as lv from '../vendor/apexcharts/src/locales/lv.json';
import * as ms from '../vendor/apexcharts/src/locales/ms.json';
import * as nb from '../vendor/apexcharts/src/locales/nb.json';
import * as nl from '../vendor/apexcharts/src/locales/nl.json';
import * as pl from '../vendor/apexcharts/src/locales/pl.json';
import * as pt from '../vendor/apexcharts/src/locales/pt.json';
import * as pt_br from '../vendor/apexcharts/src/locales/pt-br.json';
import * as ru from '../vendor/apexcharts/src/locales/ru.json';
import * as sk from '../vendor/apexcharts/src/locales/sk.json';
import * as sl from '../vendor/apexcharts/src/locales/sl.json';
import * as sq from '../vendor/apexcharts/src/locales/sq.json';
import * as sr_470 from '../vendor/apexcharts/src/locales/rs.json';
import * as sv_470 from '../vendor/apexcharts/src/locales/se.json';
import * as th from '../vendor/apexcharts/src/locales/th.json';
import * as tr from '../vendor/apexcharts/src/locales/tr.json';
import * as uk_470 from '../vendor/apexcharts/src/locales/ua.json';
import * as vi from '../vendor/apexcharts/src/locales/vi.json';
import * as zh_cn from '../vendor/apexcharts/src/locales/zh-cn.json';
import * as zh_tw from '../vendor/apexcharts/src/locales/zh-tw.json';

// apexcharts-card: the locales come from the vendored ApexCharts 4.7.0. Three of them have the codes 4.7.0
// used before they were renamed; they are keyed by the current code. The locales added to ApexCharts after
// 4.7.0 are not copied from it: their month and day names come from the browser (Intl), the toolbar stays
// in English.
function renamed(locale: ApexLocale, name: string): ApexLocale {
  return { ...locale, name };
}

function fromIntl(name: string): ApexLocale {
  const english = en as ApexLocale;
  if (typeof Intl === 'undefined' || Intl.DateTimeFormat.supportedLocalesOf([name]).length === 0) {
    return { ...english, name };
  }
  const format = (options: Intl.DateTimeFormatOptions, date: Date) =>
    new Intl.DateTimeFormat(name, { ...options, timeZone: 'UTC' }).format(date);
  const month = (m: number) => new Date(Date.UTC(2021, m, 1));
  // 3 January 2021 was a Sunday
  const day = (d: number) => new Date(Date.UTC(2021, 0, 3 + d));
  const twelve = [...Array(12).keys()];
  const seven = [...Array(7).keys()];
  return {
    name,
    options: {
      ...english.options,
      months: twelve.map((m) => format({ month: 'long' }, month(m))),
      shortMonths: twelve.map((m) => format({ month: 'short' }, month(m))),
      days: seven.map((d) => format({ weekday: 'long' }, day(d))),
      shortDays: seven.map((d) => format({ weekday: 'short' }, day(d))),
    },
  };
}

const sr = renamed(sr_470, 'sr');
const sv = renamed(sv_470, 'sv');
const uk = renamed(uk_470, 'uk');
const az = fromIntl('az');
const bg = fromIntl('bg');
const eu = fromIntl('eu');
const gl = fromIntl('gl');
const ro = fromIntl('ro');
const tg = fromIntl('tg');

// Locale codes renamed by apexcharts, kept for backward compatibility with existing `locale:` configs
const LOCALE_ALIASES: Record<string, string> = {
  rs: 'sr',
  se: 'sv',
  ua: 'uk',
  // Home Assistant language codes with no apexcharts locale of the same name
  'zh-hans': 'zh-cn',
  'zh-hant': 'zh-tw',
  'zh-hk': 'zh-tw',
  nn: 'nb',
};

export function getLocales(): Record<string, ApexLocale> {
  return {
    ar: ar,
    az: az,
    'be-cyrl': be_cyrl,
    'be-latn': be_latn,
    bg: bg,
    ca: ca,
    cs: cs,
    da: da,
    de: de,
    el: el,
    en: en,
    es: es,
    et: et,
    eu: eu,
    fa: fa,
    fi: fi,
    fr: fr,
    gl: gl,
    he: he,
    hi: hi,
    hr: hr,
    hu: hu,
    hy: hy,
    id: id,
    it: it,
    ja: ja,
    ka: ka,
    ko: ko,
    lt: lt,
    lv: lv,
    ms: ms,
    nb: nb,
    nl: nl,
    pl: pl,
    pt: pt,
    'pt-br': pt_br,
    ro: ro,
    ru: ru,
    sk: sk,
    sl: sl,
    sq: sq,
    sr: sr,
    sv: sv,
    tg: tg,
    th: th,
    tr: tr,
    uk: uk,
    vi: vi,
    'zh-cn': zh_cn,
    'zh-tw': zh_tw,
  };
}

function findLocaleName(lang: string): string | undefined {
  const name = LOCALE_ALIASES[lang] || lang;
  return getLocales()[name] ? name : undefined;
}

// Home Assistant languages carry a region or script (`pt-BR`, `de-CH`, `zh-Hans`): match them case-insensitively,
// then fall back to the language alone
export function resolveLocaleName(lang: string | undefined): string | undefined {
  if (!lang) return undefined;
  const lower = lang.toLowerCase();
  return findLocaleName(lower) || findLocaleName(lower.split('-')[0]);
}

export function getDefaultLocale(): ApexLocale {
  return en;
}
