const esbuild = require('esbuild');
const path = require('path');

esbuild.build({
  entryPoints: ['example/src/main.ts'],
  bundle: true,
  outfile: 'example/dist/bundle.js',
  format: 'iife',
  platform: 'browser',
  target: ['ES2020'],
  sourcemap: true,
  logLevel: 'info',
  external: ['leaflet'],
  globalName: 'AngularLeaflet',
  alias: {
    'leaflet': path.resolve(__dirname, 'example/src/leaflet.shim.js'),
  },
}).catch(() => process.exit(1));
