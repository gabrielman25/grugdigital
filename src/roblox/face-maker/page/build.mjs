// node page/build.mjs OUT : makes the site folder (../../../roblox-faces). Needs esbuild; see ../README.md
import esbuild from 'esbuild'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const out = process.argv[2], here = path.dirname(fileURLToPath(import.meta.url)) + '/'; fs.mkdirSync(out, { recursive: true });
for (const f of ['maker', 'worker']) { const js = (await esbuild.build({ entryPoints: [here + f + '.js'], bundle: true, minify: true, charset: 'utf8', format: 'iife', write: false })).outputFiles[0].text; fs.writeFileSync(`${out}/${f}.js`, js); console.log(f, Math.round(js.length / 1024) + ' KB'); }
for (const f of ['index.html', 'maker.css', 'gate.js']) fs.copyFileSync(here + f, `${out}/${f}`); fs.copyFileSync(here + '../pictures/share.jpg', `${out}/share.jpg`);
