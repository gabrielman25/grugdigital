// Builds static/pack-shack/pets/ from this folder: npm install && node build.mjs. Read README.md first.
//   maker.js      the editor on /pack-shack/animals/pets/ and /animals/wolf-armor/
//   worker.js     the finished downloads, in a worker
//   fresh.js      the pets catalog's endless part, in a worker: new pets for as long as somebody scrolls
//   maker.css     how it looks, on top of the brand kit
//   ogg.wasm      libvorbis, which writes the cries as .ogg. LICENSES.txt has to stay beside it
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { MOVES } from './moves.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../../../static/pack-shack/pets'), V = f => path.join(here, 'vendor', f); fs.mkdirSync(out, { recursive: true });
await Promise.all(['maker.js', 'worker.js', 'fresh.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', legalComments: 'none', logLevel: 'error', define: { MOVES: String(MOVES) }, nodePaths: [path.join(here, 'node_modules')],
  banner: { js: '/* Written by src/minecraft/pet-maker/build.mjs: do not edit by hand.' + (f === 'worker.js' ? ' Holds wasm-media-encoders (MIT) and uses libvorbis (BSD): see LICENSES.txt.' : '') + ' */' } })));
fs.copyFileSync(path.join(here, 'page/maker.css'), path.join(out, 'maker.css')); fs.copyFileSync(V('ogg.wasm'), path.join(out, 'ogg.wasm'));
fs.writeFileSync(path.join(out, 'LICENSES.txt'), `wasm-media-encoders 0.7.0 (in worker.js and ogg.wasm)\n\n${fs.readFileSync(V('LICENSE-wasm-media-encoders.txt'), 'utf8')}\n\nlibvorbis and libogg (in ogg.wasm)\n\n${fs.readFileSync(V('LICENSE-libvorbis.txt'), 'utf8')}`);
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
