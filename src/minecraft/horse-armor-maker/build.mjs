// Builds static/pack-shack/horse-armor/ from this folder: npm install && node build.mjs. Read README.md first.
//   maker.js     the editor on /pack-shack/animals/horse-armor/
//   worker.js    the small pictures and the finished downloads, in a worker
//   fresh.js     the catalog's endless part, in a worker: new horse armor for as long as somebody scrolls
//   maker.css    how it looks, on top of the brand kit
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../../../static/pack-shack/horse-armor'); fs.mkdirSync(out, { recursive: true });
await Promise.all(['maker.js', 'worker.js', 'fresh.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', logLevel: 'error', nodePaths: [path.join(here, 'node_modules')], banner: { js: '/* Written by src/minecraft/horse-armor-maker/build.mjs: do not edit by hand. */' } })));
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/horse-armor-maker/build.mjs: do not edit by hand. */\n' + fs.readFileSync(path.join(here, 'page/maker.css'), 'utf8'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
