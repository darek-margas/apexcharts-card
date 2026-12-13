import typescript from 'rollup-plugin-typescript2';
import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import { getBabelOutputPlugin } from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';
import serve from 'rollup-plugin-serve';
import json from '@rollup/plugin-json';
import { readFileSync, readdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));

// eslint-disable-next-line no-undef
const dev = process.env.ROLLUP_WATCH;

const serveopts = {
  contentBase: ['./dist'],
  host: '0.0.0.0',
  port: 5000,
  allowCrossOrigin: true,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
};

// ApexCharts 4.7.0 (MIT) is vendored in vendor/apexcharts and built from source.
// Resolve the bare 'apexcharts' import there, and load its .svg/.css imports as strings.
const apexchartsEntry = resolve(root, 'vendor/apexcharts/src/apexcharts.js');
const vendoredApexcharts = {
  name: 'vendored-apexcharts',
  resolveId(source) {
    return source === 'apexcharts' ? apexchartsEntry : null;
  },
  load(id) {
    if (id.endsWith('.svg') || id.endsWith('.css')) {
      return `export default ${JSON.stringify(readFileSync(id, 'utf8'))};`;
    }
    return null;
  },
};

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));

// The minifier strips every comment, licence headers included. This writes the
// licence texts of everything that ends up in the bundle to
// dist/apexcharts-card.LICENSE.txt, which is attached to each release.
const licenceFile = {
  name: 'licence-file',
  generateBundle(_options, bundle) {
    const packages = new Map();
    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== 'chunk') continue;
      for (const [id, mod] of Object.entries(chunk.modules)) {
        if (!mod.renderedLength) continue;
        const file = id.replace(/\\/g, '/').replace(/^\0/, '').split('?')[0];
        const at = file.lastIndexOf('/node_modules/');
        if (at === -1) continue;
        const parts = file.slice(at + 14).split('/');
        const name = parts[0].startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
        packages.set(name, `${file.slice(0, at + 14)}${name}`);
      }
    }
    const read = (...p) => readFileSync(resolve(root, ...p), 'utf8').trim();
    // The comment block in a vendored file that contains `marker`.
    const header = (file, marker) => {
      const blocks = read('vendor/apexcharts/src', file).match(/\/\*[\s\S]*?\*\//g) || [];
      const block = blocks.find((b) => b.includes(marker));
      if (!block) this.error(`licence-file: no comment with "${marker}" in ${file}`);
      return block;
    };
    const rule = '\n\n' + '-'.repeat(72) + '\n';
    const sections = [
      `apexcharts-card ${pkg.version}\n${pkg.homepage}\n\n${read('LICENSE')}`,
      `ApexCharts 4.7.0, vendored in vendor/apexcharts (changes: vendor/apexcharts/VENDOR.md)\n\n${read('vendor/apexcharts/LICENSE')}`,
      `Included in ApexCharts 4.7.0: src/libs/Treemap-squared.js\n\n${header('libs/Treemap-squared.js', 'Imran Ghory')}`,
      `Included in ApexCharts 4.7.0: src/libs/monotone-cubic.js\n\n${header('libs/monotone-cubic.js', 'yr.no')}`,
      `Included in ApexCharts 4.7.0: src/svgjs/svg.pathmorphing.js\n\n${header('svgjs/svg.pathmorphing.js', '@license')}`,
      `Included in ApexCharts 4.7.0: path rounding in src/modules/Graphics.js (Apache-2.0, https://www.apache.org/licenses/LICENSE-2.0)\n\n${header('modules/Graphics.js', 'Yona Appletree')}`,
    ];
    for (const [name, dir] of [...packages].sort()) {
      const meta = JSON.parse(readFileSync(`${dir}/package.json`, 'utf8'));
      const licence = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
      const text = licence ? readFileSync(`${dir}/${licence}`, 'utf8').trim() : `No licence file in the package. Declared licence: ${meta.license}`;
      sections.push(`${name} ${meta.version} (${meta.license})\n\n${text}`);
    }
    this.emitFile({ type: 'asset', fileName: 'apexcharts-card.LICENSE.txt', source: sections.join(rule) + '\n' });
  },
};

const banner = `/*! apexcharts-card ${pkg.version} | MIT | ${pkg.homepage.replace('#readme', '')} | Bundles ApexCharts 4.7.0 (MIT) and other open-source packages. Licence texts: apexcharts-card.LICENSE.txt in the release. */`;

const plugins = [
  vendoredApexcharts,
  licenceFile,
  nodeResolve({ browser: true }),
  commonjs(),
  typescript(),
  json(),
  // Transpile the whole bundle, dependencies included (ApexCharts and Lit ship recent syntax), for every
  // browser that can load the card: it is loaded as a module. Classes stay classes: Lit and custom elements
  // need them.
  getBabelOutputPlugin({
    babelrc: false,
    configFile: false,
    compact: false,
    presets: [
      [
        '@babel/preset-env',
        {
          targets: 'supports es6-module',
          modules: false,
          bugfixes: true,
        },
      ],
    ],
  }),
  // eslint-disable-next-line no-undef
  dev && !process.env.NO_SERVE && serve(serveopts),
  !dev &&
    terser({
      format: {
        comments: false,
        preamble: banner,
      },
      mangle: {
        safari10: true,
      },
    }),
];

export default [
  {
    input: 'src/apexcharts-card.ts',
    output: {
      dir: './dist',
      format: 'es',
      sourcemap: dev ? true : false,
      globals: {
        apexcharts: 'ApexCharts',
      },
    },
    plugins: [...plugins],
    watch: {
      exclude: 'node_modules/**',
    },
  },
];
