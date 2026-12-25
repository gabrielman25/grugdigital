// Builds static/pack-shack/paintings/ from this folder: npm install && node build.mjs. Read README.md first.
//   maker.js     the editor on /pack-shack/home/paintings/, with three.js for the wall view
//   worker.js    draws the finished frames and makes the downloads, in a worker
//   easel.js     makes new ready-made pictures, on a page of its own (easel.html, written by hand) that is only loaded when somebody asks for one
//   step.js      the painting part of the skin converter's way through (/skins/), and step.css
//   me.js        the visitor's own Roblox character as a finished painting, for its card in the catalog. Only loaded when the converter left one
//   pet.js       their pet from the pet maker, sitting, for the portrait with both. Only loaded when there is a pet in My pack
//   maker.css    how it looks: the sword maker's styles, the shield maker's still screen, then the few that are the paintings' own
//   player.png   the player who stands in when a visitor has no skin yet: the sword maker's
// art/ holds the ready-made pictures. They come from art.mjs, not from here.
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), at = f => path.join(here, f), tools = at('../tool-maker/page'), out = at('../../../static/pack-shack/paintings'), three = at('node_modules/three'); fs.mkdirSync(out, { recursive: true });
await Promise.all(['maker.js', 'worker.js', 'easel.js', 'step.js', 'me.js', 'pet.js'].map(f => esbuild.build({ entryPoints: [at('page/' + f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', globalName: { 'step.js': 'GrugFlowPainting', 'me.js': 'GrugMe', 'pet.js': 'GrugPetPicture' }[f], target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.md': 'text' }, logLevel: 'error',
  nodePaths: [at('node_modules')], alias: f === 'maker.js' ? { three } : {},   // one three.js, also for the files that come from the sword maker
  banner: { js: '/* Written by src/minecraft/painting-maker/build.mjs: do not edit by hand.' + (f === 'maker.js' ? ' Holds three.js (MIT, threejs.org).' : '') + ' */' } })));
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/painting-maker/build.mjs from the makers\' styles: do not edit by hand. */\n' + [path.join(tools, 'maker.css'), at('../shield-maker/page/maker.css'), at('../shield-maker/page/screen.css'), at('page/maker.css')].map(f => fs.readFileSync(f, 'utf8')).join('\n'));
fs.copyFileSync(path.join(tools, 'player.png'), path.join(out, 'player.png'));
fs.copyFileSync(at('page/step.css'), path.join(out, 'step.css'));
for (const f of ['maker.js', 'worker.js', 'easel.js', 'step.js', 'me.js', 'pet.js', 'step.css', 'maker.css', 'player.png']) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
