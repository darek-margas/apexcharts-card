import typescript from 'rollup-plugin-typescript2';
import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import babel from '@rollup/plugin-babel';
import { terser } from 'rollup-plugin-terser';
import serve from 'rollup-plugin-serve';
import json from '@rollup/plugin-json';
import { readFileSync } from 'fs';
import { resolve } from 'path';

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
const apexchartsEntry = resolve(__dirname, 'vendor/apexcharts/src/apexcharts.js');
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

const plugins = [
  vendoredApexcharts,
  nodeResolve({}),
  commonjs(),
  typescript(),
  json(),
  babel({
    exclude: ['node_modules/**', 'vendor/**'],
    babelHelpers: 'bundled',
    babelrc: false,
    presets: [
      '@babel/preset-env',
      {
        useBuiltIns: 'entry',
        targets: '> 0.25%, not dead',
      },
    ],
  }),
  dev && serve(serveopts),
  !dev &&
    terser({
      format: {
        comments: false,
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
