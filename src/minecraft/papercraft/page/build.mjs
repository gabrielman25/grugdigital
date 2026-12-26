/* node src/minecraft/papercraft/page/build.mjs        needs esbuild: npm install in ../../tool-maker, or TOOLS=<a folder with node_modules/esbuild>
   Writes, from the site's folder:
     papercraft/index.html, app.js, page.css      the page of its own
     skins/kit/papercraft-finish.js               the skin converter's part: the question, and the figure at Finish (page/finish.js)
     skins/kit/papercraft-makers.js               the sword and tool maker and the shield maker for paper. Both load it, and only when somebody wants something to hold
   With a file's name after it, also the whole page as that one file, for looking at a new version before it goes on the site: node src/minecraft/papercraft/page/build.mjs papercraft-maker.html */
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), site = path.join(root, '../../..'), read = f => fs.readFileSync(path.join(here, f), 'utf8'), esbuild = createRequire(path.join(process.env.TOOLS || path.join(root, '../tool-maker'), 'x.js'))('esbuild');
const done = [], write = (f, s) => { fs.mkdirSync(path.dirname(path.join(site, f)), { recursive: true }); fs.writeFileSync(path.join(site, f), s); done.push(`${f} ${Math.round(s.length / 1024)} KB`); }, tag = s => createHash('sha256').update(s).digest('hex').slice(0, 8), note = '/* Written by papercraft/page/build.mjs: do not edit by hand. */\n';
const base = { bundle: true, write: false, format: 'iife', minify: true, target: 'es2021', charset: 'utf8', legalComments: 'none', logLevel: 'error' }, bundle = async o => (await esbuild.build({ ...base, ...o })).outputFiles[0].text;
// words in place of an import: icons, samples, makers
const give = o => ({ name: 'give', setup(b) { b.onResolve({ filter: new RegExp(`^(${Object.keys(o).join('|')})$`) }, a => ({ path: a.path, namespace: 'give' })); b.onLoad({ filter: /.*/, namespace: 'give' }, a => ({ contents: o[a.path], loader: 'js' })); } });
const loader = from => `let wait; export const load = () => wait ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = ${from}; s.onload = () => ok(window.GrugPaperMakers); s.onerror = () => { wait = null; no(new Error('papercraft-makers.js')); }; document.head.append(s); });`;

const makers = note + (await bundle({ entryPoints: [path.join(root, 'makers/index.js')], globalName: 'Makers', alias: { fflate: path.join(root, 'makers/no-zip.js') } })).replace(/^\s*(?:"use strict";)?\s*var Makers\s*=/, 'window.GrugPaperMakers=');
write('skins/kit/papercraft-makers.js', makers);
write('skins/kit/papercraft-finish.js', await bundle({ entryPoints: [path.join(here, 'finish.js')], globalName: 'GrugPapercraft', plugins: [give({ makers: `const src = document.currentScript?.src || ''; ` + loader(`src.replace(/[^/]*$/, 'papercraft-makers.js')`) })], banner: { js: note.trim() } }));

// the page: the brand kit's icons that it uses, and our own characters to start with
const NAMES = ['person', 'person_plus', 'hand', 'file', 'file_arrow_up', 'box', 'box_wireframe', 'expand', 'cross', 'printer', 'checkmark', 'dice', 'sword', 'ground', 'arrow_left', 'arrow_right'];
const data = /<script id="grug-data"[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(site, 'src/brand/GrugDigital-BrandKit-v3.html'), 'utf8').replace(/^[\s\S]*?-->/, ''))[1], win = {}; new Function('window', data)(win); const icons = Object.fromEntries(NAMES.map(n => { if (!win.GRUG_DATA.icons[n]) throw new Error('no icon ' + n); return [n, win.GRUG_DATA.icons[n][0]]; }));
const samples = Object.fromEntries([['king', 'King', 'king-classic-128', false], ['coder', 'Coder', 'coder-thin-128', true], ['varsity', 'Varsity', 'varsity-classic-64', false], ['knight', 'Knight', 'knight-classic-128', false], ['fan', 'Grug fan', 'fan-thin-128', true], ['ranger', 'Ranger', 'ranger-classic-128', false], ['hoodie', 'Hoodie', 'hoodie-thin-128', true]].map(([id, name, f, thin]) => [id, [name, 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'samples', f + '.png')).toString('base64'), thin]]));
const app = makers => bundle({ entryPoints: [path.join(here, 'app.js')], plugins: [give({ icons: 'export default ' + JSON.stringify(icons), samples: 'export default ' + JSON.stringify(samples), makers })] });
const js = note + await app(loader(JSON.stringify('/skins/kit/papercraft-makers.js?v=' + tag(makers)))), css = note + read('page.css');
write('papercraft/app.js', js); write('papercraft/page.css', css); write('papercraft/index.html', read('index.html').replace('/*css*/', tag(css)).replace('/*js*/', tag(js)));
console.log(done.join('\n'));

// everything in one file: without the site's menu, its links lead to the site
if (process.argv[2]) {
  const look = fs.readFileSync(path.join(site, 'static/grug/grug.css'), 'utf8').split('\n').filter(l => !/^\[data-g-pattern=|^@font-face\{font-family:'Fredoka'|^:root\{--g-mark-url/.test(l)).join('\n'), logo = fs.readFileSync(path.join(site, 'static/grug/logo-lockup.svg'), 'utf8').replace(/<\?xml[^>]*>/, '').replace('<svg', '<svg class="g-logo"');
  const code = (await app(`let made; const make = () => { ${makers.replace('window.GrugPaperMakers=', 'const Makers = ')}; return Makers; }; export const load = async () => made ||= make();`)).replaceAll('"/skins/"', '"https://grugdigital.com/skins/"').replace(/<\/script/g, '<\\/script'), put = (s, a, b) => { if (!s.match(a)) throw new Error('not in index.html: ' + a); return s.replace(a, () => b); };
  let out = read('index.html').replace(/^<(link|meta property|meta name="twitter|script).*\n/gm, ''); out = put(out, '</head>', `<style>${look}${read('page.css')}</style>\n</head>`); out = put(out, '<span data-g-logo="lockup"></span>', logo); out = put(out, 'href="/" aria-label', 'href="https://grugdigital.com/" aria-label'); out = put(out, /<div class="g-nav-links">[\s\S]*?<\/div>/, ''); out = put(out, '</body>', `<script>${code}</script>\n</body>`);
  const f = path.resolve(process.argv[2]); fs.writeFileSync(f, out); console.log(f, Math.round(out.length / 1024) + ' KB');
}
