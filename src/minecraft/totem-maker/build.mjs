// Builds static/pack-shack/totem/ from this folder: npm install && node build.mjs. Read README.md first.
//   maker.js     the editor on /pack-shack/totems/totem-maker/. Its big view runs on WebGL2 by itself, so there is no three.js in it
//   worker.js    the pictures, the catalog's cards and its endless part, and the finished downloads, in a worker. The samples are inside
//   fresh.js     the name catalog.js asks for the endless part by: it is worker.js
//   maker.css    how it looks, on top of the brand kit
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../../../static/pack-shack/totem'), mark = '/* Written by src/minecraft/totem-maker/build.mjs: do not edit by hand. */\n'; fs.mkdirSync(out, { recursive: true });
/* only the brand kit's icons that this page uses: grug.js holds the ones the whole site shares, and not all of these */
const kit = fs.readFileSync(path.join(here, '../../brand/GrugDigital-BrandKit-v3.html'), 'utf8'), src = ['maker.js', 'bench.js'].map(f => fs.readFileSync(path.join(here, 'page', f), 'utf8')).join('\n'), icons = {}; for (const [, n] of src.matchAll(/['"]([a-z][a-z0-9_]+)['"]/g)) { const m = kit.match(new RegExp(`"${n}":(\\["(?:[^"\\\\]|\\\\.)*")`)); if (m && !icons[n]) icons[n] = JSON.parse(m[1] + ']')[0]; }
const plug = { name: 'icons', setup(b) { b.onResolve({ filter: /^icons$/ }, () => ({ path: 'icons', namespace: 'icons' })); b.onLoad({ filter: /.*/, namespace: 'icons' }, () => ({ contents: JSON.stringify(icons), loader: 'json' })); } };
await Promise.all(['maker.js', 'worker.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.png': 'binary', '.md': 'text' }, logLevel: 'error', nodePaths: [path.join(here, 'node_modules')], plugins: [plug], banner: { js: mark.trim() } })));
fs.writeFileSync(path.join(out, 'fresh.js'), mark + "importScripts('worker.js');\n"); fs.writeFileSync(path.join(out, 'maker.css'), mark + fs.readFileSync(path.join(here, 'page/maker.css'), 'utf8'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB'); console.log(Object.keys(icons).length, 'icons');
