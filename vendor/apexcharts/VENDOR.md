# Vendored ApexCharts 4.7.0

This directory is ApexCharts.js 4.7.0, the last release published under the MIT licence. From 5.0.0 the library ships under a dual licence that requires a paid OEM licence for redistribution, which is why the card no longer depends on the npm package.

Source: the npm tarball `https://registry.npmjs.org/apexcharts/-/apexcharts-4.7.0.tgz`
(integrity `sha512-iZSrrBGvVlL+nt2B1NpqfDuBZ9jX61X9I2+XV0hlYXHtTwhwLTHDKGXjNXAgFBDLuvSYCB/rq2nPWVPRv2DrGA==`).
`src/`, `types/` and `LICENSE` are copied from it unchanged. Upstream repository: https://github.com/apexcharts/apexcharts.js (tag `v4.7.0`).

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

`rollup.config.js` resolves `import ApexCharts from 'apexcharts'` to `src/apexcharts.js` and loads the `.svg` icons and `apexcharts.css` as strings. `tsconfig.json` maps the `apexcharts` types to `types/apexcharts.d.ts`. Locales are imported from `src/locales/`.

The source is not run through Babel, matching how the precompiled npm build was handled before.

## Changes from 4.7.0

Each change is marked with an `apexcharts-card:` comment in the source.

- `src/modules/DataLabels.js`, `drawDataLabel`: when a point label (line, area, scatter) would run past the left or right edge of the plot, it is anchored at its point (`text-anchor` `start` or `end`) so it extends inwards instead of being centred. Covers ApexCharts #5036 (last label clipped). 5.3.3 only handles the right edge. This applies only to points inside the plot: after zoom or pan, points just outside it keep their centred labels, which stay out of view. Bubble charts are excluded. A label is only measured when it is long enough to reach an edge. Tests: `fix-5036-last-datalabel`, `datalabels-zoomed`.
- `src/modules/Toolbar.js`: the pan and selection-zoom buttons are no longer hidden on touch devices. 4.7.0 gave them `opacity: 0` but left them clickable, while touch panning and selection already worked. Test: `fix-touch-toolbar` in mobile emulation.

## Known differences from 5.3.3

5.3.3 is what the upstream card 2.2.4 release shipped. Checked with the `fix-*` scenarios on the test page (`npm run test:local`).

None known. The two found (#5036 and the touch toolbar) are patched above.

The scenarios for #5040 (first column), #4964 (trimmed x-axis labels), y-axis ticks on a 0..3 integer range and null values in grouped columns show no difference from 5.3.3. They were written from the issue descriptions, not from the original reproductions, so they show these configs render the same, not that 4.7.0 is free of those bugs.
