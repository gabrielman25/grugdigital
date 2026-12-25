// Builds static/pack-shack/headpieces/ from this folder: npm install && node build.mjs. Read README.md first.
//   worker.js    draws the headpieces and makes the finished downloads, in a worker
//   fresh.js     the catalog's endless part, in a worker: new headpieces for as long as somebody scrolls
//   maker.js     the editor on /pack-shack/headpieces/headpiece-maker/. Its big view runs on WebGL2 by itself, so there is no three.js in it
//   maker.css    how it looks: the sword maker's styles, the shield maker's, the armor maker's, then the few that are the headpiece's own
//   shapes.webp  a small picture of every shape, for the list of shapes. Written by shapes.mjs, not by this
//   player.png   only so that ../tool-maker/page/skin.js finds something when a visitor has no skin yet: the sword maker's
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), tools = path.join(here, '../tool-maker/page'), shield = path.join(here, '../shield-maker/page'), armor = path.join(here, '../armor-maker/page'), out = path.join(here, '../../../static/pack-shack/headpieces'); fs.mkdirSync(out, { recursive: true });
/* ../catalog/pose.js also draws the tools: their whole generator would come along into fresh.js, which uses none of it */
const light = { name: 'light', setup(b) { b.onResolve({ filter: /tool-maker\/(page|gen)\/(gen|order|pack|display)\.js$/ }, a => ({ path: path.resolve(a.resolveDir, a.path), sideEffects: false })); } };
await Promise.all(['maker.js', 'worker.js', 'fresh.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.png': 'binary', '.md': 'text' }, logLevel: 'error', nodePaths: [path.join(here, 'node_modules')], plugins: [light],
  banner: { js: '/* Written by src/minecraft/headpiece-maker/build.mjs: do not edit by hand. */' } })));
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/headpiece-maker/build.mjs from the four makers\' styles: do not edit by hand. */\n' + [[tools, 'maker.css'], [shield, 'maker.css'], [shield, 'screen.css'], [armor, 'maker.css'], [path.join(here, 'page'), 'maker.css']].map(p => fs.readFileSync(path.join(...p), 'utf8')).join('\n'));
fs.copyFileSync(path.join(tools, 'player.png'), path.join(out, 'player.png'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
