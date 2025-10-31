const esbuild = require('esbuild');
const path = require('path');


esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'background.js')],
  bundle: true,
  outfile: path.join(__dirname, 'public', 'background.js'),
  format: 'esm',
  platform: 'browser',
  target: ['chrome90'],
  external: ['chrome'],
  minify: true,
}).catch(() => process.exit(1));