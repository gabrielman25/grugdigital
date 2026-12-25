// Builds static/pack-shack/armor/ from this folder: npm install && node build.mjs. Read README.md first.
//   worker.js    draws the armor and makes the finished downloads, in a worker
//   fresh.js     the catalog's endless part, in a worker: new armors and trims for as long as somebody scrolls
//   maker.js     the editor on /pack-shack/worn/armor/, with three.js for the 3D view
//   maker.css    how it looks: the sword maker's styles, the shield maker's, then the few that are the armor's own
//   player.png   only so that ../tool-maker/page/skin.js finds something when a visitor has no skin yet: the sword maker's
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), tools = path.join(here, '../tool-maker/page'), shield = path.join(here, '../shield-maker/page'), out = path.join(here, '../../../static/pack-shack/armor'); fs.mkdirSync(out, { recursive: true });
await Promise.all(['maker.js', 'worker.js', 'fresh.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.png': 'binary' }, logLevel: 'error',
  nodePaths: [path.join(here, 'node_modules')], alias: f === 'maker.js' ? { three: path.join(here, 'node_modules/three') } : {},   // one three.js, also for the files that come from the other makers
  banner: { js: '/* Written by src/minecraft/armor-maker/build.mjs: do not edit by hand.' + (f === 'maker.js' ? ' Holds three.js (MIT, threejs.org).' : '') + ' */' } })));
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/armor-maker/build.mjs from the three makers\' styles: do not edit by hand. */\n' + [[tools, 'maker.css'], [shield, 'maker.css'], [shield, 'screen.css'], [path.join(here, 'page'), 'maker.css']].map(p => fs.readFileSync(path.join(...p), 'utf8')).join('\n'));
fs.copyFileSync(path.join(tools, 'player.png'), path.join(out, 'player.png'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
