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
import * as pt_br from '../vendor/apexcharts/src/locales/pt-br.json';
import * as pt from '../vendor/apexcharts/src/locales/pt.json';
import * as rs from '../vendor/apexcharts/src/locales/rs.json';
import * as ru from '../vendor/apexcharts/src/locales/ru.json';
import * as se from '../vendor/apexcharts/src/locales/se.json';
import * as sk from '../vendor/apexcharts/src/locales/sk.json';
import * as sl from '../vendor/apexcharts/src/locales/sl.json';
import * as sq from '../vendor/apexcharts/src/locales/sq.json';
import * as th from '../vendor/apexcharts/src/locales/th.json';
import * as tr from '../vendor/apexcharts/src/locales/tr.json';
import * as ua from '../vendor/apexcharts/src/locales/ua.json';
import * as vi from '../vendor/apexcharts/src/locales/vi.json';
import * as zh_cn from '../vendor/apexcharts/src/locales/zh-cn.json';
import * as zh_tw from '../vendor/apexcharts/src/locales/zh-tw.json';

export function getLocales(): Record<string, unknown> {
  return {
    ar: ar,
    'be-cyrl': be_cyrl,
    'be-latn': be_latn,
    ca: ca,
    cs: cs,
    da: da,
    de: de,
    el: el,
    en: en,
    es: es,
    et: et,
    fa: fa,
    fi: fi,
    fr: fr,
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
    'pt-br': pt_br,
    pt: pt,
    rs: rs,
    ru: ru,
    se: se,
    sk: sk,
    sl: sl,
    sq: sq,
    th: th,
    tr: tr,
    ua: ua,
    vi: vi,
    'zh-cn': zh_cn,
    'zh-tw': zh_tw,
  };
}

export function getDefaultLocale(): unknown {
  return en;
}
