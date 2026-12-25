// Builds static/pack-shack/shulkers/ from this folder: npm install && node build.mjs. Read README.md first.
//   worker.js    draws the shulker boxes and makes the finished downloads, in a worker. And the new boxes of the catalog's endless part
//   fresh.js     one line that loads worker.js: the catalog asks for it by this name
//   maker.js     the editor on /pack-shack/home/shulker-boxes/. Its big view runs on WebGL2 by itself, so there is no three.js in it
//   maker.css    how it looks: the sword maker's styles, the shield maker's, the armor maker's, then the few that are the shulker box maker's own
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), tools = path.join(here, '../tool-maker/page'), shield = path.join(here, '../shield-maker/page'), armor = path.join(here, '../armor-maker/page'), out = path.join(here, '../../../static/pack-shack/shulkers'); fs.mkdirSync(out, { recursive: true });
await Promise.all(['maker.js', 'worker.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', logLevel: 'error', nodePaths: [path.join(here, 'node_modules')],
  banner: { js: '/* Written by src/minecraft/shulker-maker/build.mjs: do not edit by hand. */' } })));
fs.writeFileSync(path.join(out, 'fresh.js'), '/* Written by src/minecraft/shulker-maker/build.mjs: do not edit by hand. */\nimportScripts(\'worker.js\');\n');
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/shulker-maker/build.mjs from the four makers\' styles: do not edit by hand. */\n' + [[tools, 'maker.css'], [shield, 'maker.css'], [shield, 'screen.css'], [armor, 'maker.css'], [path.join(here, 'page'), 'maker.css']].map(p => fs.readFileSync(path.join(...p), 'utf8')).join('\n'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
