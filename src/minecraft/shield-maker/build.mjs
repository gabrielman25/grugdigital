// Builds static/pack-shack/shields/ from this folder: npm install && node build.mjs. Read README.md first.
//   worker.js    draws the shields and makes the finished downloads, in a worker
//   maker.js     the editor on /pack-shack/shields/shield-maker/, with three.js for the 3D view
//   maker.css    how it looks: the sword maker's styles, then the few that are the shield's own
//   player.png   the player who stands in when a visitor has no skin yet: the sword maker's
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), tools = path.join(here, '../tool-maker/page'), out = path.join(here, '../../../static/pack-shack/shields'); fs.mkdirSync(out, { recursive: true });
await Promise.all(['maker.js', 'worker.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.md': 'text' }, logLevel: 'error',
  nodePaths: [path.join(here, 'node_modules')], alias: f === 'maker.js' ? { three: path.join(here, 'node_modules/three') } : {},   // one three.js, also for the files that come from the sword maker
  banner: { js: '/* Written by src/minecraft/shield-maker/build.mjs: do not edit by hand.' + (f === 'maker.js' ? ' Holds three.js (MIT, threejs.org).' : '') + ' */' } })));
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/shield-maker/build.mjs from the two makers\' styles: do not edit by hand. */\n' + fs.readFileSync(path.join(tools, 'maker.css'), 'utf8') + '\n' + fs.readFileSync(path.join(here, 'page/maker.css'), 'utf8') + '\n' + fs.readFileSync(path.join(here, 'page/screen.css'), 'utf8'));
fs.copyFileSync(path.join(tools, 'player.png'), path.join(out, 'player.png'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
