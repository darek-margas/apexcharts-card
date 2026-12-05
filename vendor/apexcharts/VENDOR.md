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

None yet.

## Known differences from 5.3.3

5.3.3 is what the upstream card 2.2.4 release shipped. Found with the `fix-*` scenarios on the test page (`npm run test:local`).

- **Last data label at the right edge is clipped** (ApexCharts issue #5036). 4.7.0 keeps the label centred on the last point, so a long value runs past the plot. 5.3.3 anchors it to the end instead. In `fix-5036-last-datalabel` the label overflows the SVG by 16 px. The first label overflows on the left in both versions.
- **Pan and selection-zoom buttons are invisible on touch devices.** 4.7.0 gives them `opacity: 0` when the browser reports touch support. They still take space and still respond to taps. 5.3.3 shows them. See `fix-touch-toolbar` in mobile emulation.

Checked and the same in both: first column at the left edge (#5040), trimmed x-axis labels on a narrow card (#4964), y-axis ticks on a 0..3 integer range, null values in grouped columns.
