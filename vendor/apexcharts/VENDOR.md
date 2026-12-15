# Vendored ApexCharts 4.7.0

This directory is ApexCharts.js 4.7.0, the last release published under the MIT licence. From 5.0.0 the library ships under a dual licence that requires a paid OEM licence for redistribution, which is why the card no longer depends on the npm package.

Source: the npm tarball `https://registry.npmjs.org/apexcharts/-/apexcharts-4.7.0.tgz`
(integrity `sha512-iZSrrBGvVlL+nt2B1NpqfDuBZ9jX61X9I2+XV0hlYXHtTwhwLTHDKGXjNXAgFBDLuvSYCB/rq2nPWVPRv2DrGA==`).
`src/`, `types/` and `LICENSE` are copied from it, with the changes listed below. Upstream repository: https://github.com/apexcharts/apexcharts.js (tag `v4.7.0`).

Nothing from ApexCharts 5.x or later goes in here. Changes to this copy are written from observed behaviour and public documentation, and each one is listed below.

## Licences

- ApexCharts 4.7.0: MIT, see `LICENSE`.
- `src/libs/Treemap-squared.js`: MIT, Imran Ghory (header in file).
- `src/libs/monotone-cubic.js`: MIT, yr.no (header in file).
- `src/svgjs/svg.pathmorphing.js`: MIT, Ulrich-Matthias Schäfer (header in file).
- `src/modules/Graphics.js` contains a path-rounding function under Apache-2.0, Yona Appletree (header in file).

Runtime dependencies, installed from npm and listed in the card's `package.json`, all MIT:
`@svgdotjs/svg.js` 3.2.4, `@svgdotjs/svg.filter.js` 3.0.9, `@svgdotjs/svg.draggable.js` 3.0.6, `@svgdotjs/svg.resize.js` 2.0.5, `@svgdotjs/svg.select.js` 4.0.3.

## How the card builds it

`rollup.config.mjs` resolves `import ApexCharts from 'apexcharts'` to `src/apexcharts.js` and loads the `.svg` icons and `apexcharts.css` as strings. `tsconfig.json` maps the `apexcharts` types to `types/apexcharts.d.ts`. The card's `src/locales.ts` imports the locales from `src/locales/`.

Babel transpiles the whole bundle, this source included, for every browser that loads ES modules (upstream's build setup).

## Changes from 4.7.0

Each change is marked with an `apexcharts-card:` comment in the source.

- `src/modules/DataLabels.js`, `drawDataLabel`: when a point label (line, area, scatter) would run past the left or right edge of the plot, it is anchored at its point (`text-anchor` `start` or `end`) so it extends inwards instead of being centred. Covers ApexCharts #5036 (last label clipped). 5.3.3 only handles the right edge. This applies only to points inside the plot: after zoom or pan, points just outside it keep their centred labels, which stay out of view. Bubble charts are excluded. A label is only measured when it is long enough to reach an edge. Tests: `fix-5036-last-datalabel`, `datalabels-zoomed`.
- `src/modules/Toolbar.js`: the pan and selection-zoom buttons are no longer hidden on touch devices. 4.7.0 gave them `opacity: 0` but left them clickable, while touch panning and selection already worked. Test: `fix-touch-toolbar` in mobile emulation.

Added in 2.5.1, so that upstream's card code (written against ApexCharts 8.x) runs on 4.7.0. Each was found on the test page by running the card next to upstream's own 2.5.1 build:

- `src/apexcharts.js`, `getState()`: new method. Returns the chart's globals plus `config`. The card reads `minX`, `maxX`, `minYArr`, `maxYArr`, `gridHeight`, `series`, `seriesYAxisReverseMap` and `config.yaxis` from it, all of which 4.7.0 keeps in `w.globals` and `w.config`.
- `src/apexcharts.js`, `updateOptions()`: top-level keys whose value is `undefined` are dropped before merging. The card passes `stroke: undefined` when it has no threshold strokes, which replaced the stroke defaults and made `Theme.applyColorTypes` throw. Test: `color-threshold`.
- `src/apexcharts.js`, `destroy()` and `update()`: a destroyed chart is flagged, its pending resize timer cleared, and `update()` does nothing on it. The card destroys its chart and draws a new one in the same element after a config change; an update still pending on the old chart put the old SVG back. Test: `dev-edit-reconfigure`.
- `src/apexcharts.js`, `update()`: the "options identical to the last ones" check is removed. `updateOptions()` already makes it, stores the options and passes the same object on, so the second check matched whenever the options were not rewritten on the way, and the chart never redrew. That is the case for pie, donut and radialBar series, which are plain numbers: those charts stayed on their no-data text. Tests: `pie`, `donut`, `radialbar`.
- `types/apexcharts.d.ts`: declares `getState()` and the methods 4.7.0 has but did not declare (`addEventListener`, `removeEventListener`, `isSeriesHidden`), and makes `ApexYAxis`, `PointAnnotations`, `ApexFill` and `ApexLocale` reachable as `ApexCharts.<name>`, the way the card refers to them.

Added in 2.5.2:

- `src/modules/Series.js`, `isSeriesHidden()`: a series with no element in the chart answers "not hidden" instead of throwing on `null`. The card asks about every series on each update; when one had not been drawn yet, the TypeError aborted the update and series still waiting for data (a Solcast forecast from a `data_generator`) never appeared. `toggleSeries()`, `showSeries()` and `hideSeries()` do nothing for such a series.

## Known differences from 8.x

Upstream's card 2.5.1 release bundles ApexCharts 8.10. Checked by running both builds side by side on the test page (`npm run test:local`, `?right=` the upstream release).

- x-axis datetime labels: 8.x picks fewer ticks with longer labels (`13 Dec 09:00 am`), 4.7.0 more ticks with shorter ones (`09:00 am`, `13 Dec` at midnight).
- With `experimental.brush`, 4.7.0 draws the selection rectangle on the brush chart.
- The two patches above for edge data labels and touch toolbar buttons.

Earlier, against 5.3.3 (upstream 2.2.4): the scenarios for #5040 (first column), #4964 (trimmed x-axis labels), y-axis ticks on a 0..3 integer range and null values in grouped columns showed no difference. They were written from the issue descriptions, not from the original reproductions, so they show these configs render the same, not that 4.7.0 is free of those bugs.
