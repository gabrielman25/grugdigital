// Builds static/pack-shack/horses/ from this folder: npm install && node build.mjs. Read README.md first.
//   maker.js     the editor on /pack-shack/animals/horses/
//   worker.js    the small pictures and the finished downloads, in a worker. The horse armor maker asks it for the visitor's own horse
//   fresh.js     the catalog's endless part, in a worker: new horses for as long as somebody scrolls
//   maker.css    how it looks, on top of the brand kit: the horse armor maker's page, and what horses have more of
import esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../../../static/pack-shack/horses'), css = f => fs.readFileSync(path.join(here, f), 'utf8'); fs.mkdirSync(out, { recursive: true });
// coat-motion.js is the generator's own movement, which nobody uses (the owner's call: animals stand still): it is not here, and the generator runs without it
const still = { name: 'still', setup(b) { b.onResolve({ filter: /coat-motion\.js$/ }, () => ({ path: 'none', namespace: 'still' })); b.onLoad({ filter: /./, namespace: 'still' }, () => ({ contents: 'module.exports=null' })); } };
await Promise.all(['maker.js', 'worker.js', 'fresh.js'].map(f => esbuild.build({ entryPoints: [path.join(here, 'page', f)], outfile: path.join(out, f), bundle: true, minify: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', logLevel: 'error', plugins: [still], nodePaths: [path.join(here, 'node_modules')], banner: { js: '/* Written by src/minecraft/horse-maker/build.mjs: do not edit by hand. */' } })));
fs.writeFileSync(path.join(out, 'maker.css'), '/* Written by src/minecraft/horse-maker/build.mjs: do not edit by hand. */\n' + css('../horse-armor-maker/page/maker.css') + css('page/maker.css'));
for (const f of fs.readdirSync(out)) console.log(f.padEnd(14), Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB');
