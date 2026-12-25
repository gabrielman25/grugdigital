// Builds the page twice from the same source: node tools/build-page.js [folder of the grugdigital repo] [folder for the site's version]
//   page/effects-maker.html   one file that needs nothing else, for a private page
//   roblox-effects/           a plain folder for grugdigital.com/roblox-effects/, with the site's own bar and menu.
//                             It goes to page/roblox-effects, or into the repo itself when this lies in src/roblox/effects-maker
// Uses Node alone. From the repo it reads static/grug/grug.css and grug.js (font, colors, icons, logo).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const top = path.join(__dirname, '..'), home = path.join(top, '../../..'), inside = fs.existsSync(path.join(home, 'static/grug/grug.css')), repo = process.argv[2] || process.env.GRUG || (inside ? home : ''); if (!repo) throw new Error('say where the grugdigital repo is');
const page = f => fs.readFileSync(path.join(top, 'page', f), 'utf8'), src = f => fs.readFileSync(path.join(top, 'src', f), 'utf8'), kit = f => fs.readFileSync(path.join(repo, 'static/grug', f), 'utf8');
const TITLE = 'Roblox effects maker: pick or make an effect for your game', SHARE = 'Roblox effects maker: make an effect for your game · Grug Digital', DESCRIPTION = 'Slashes, hits, fire, portals and more for your Roblox game, all made of plain parts. Scroll through as many as you like, make one yours and take it into Studio. Free, no sign-up.';
const GEN = ['core', 'pieces', 'figure', 'elements', 'families', 'calm', 'catalog', 'code', 'show', 'file'], URL = 'https://grugdigital.com/roblox-effects/';

// a very small bundler: every file is a function, require() finds it by name
const bundle = (mods, start) => `(function () {\nvar defs = {\n${mods.map(([n, t]) => `${JSON.stringify('./' + n + '.js')}: function (module, exports, require) {\n${t}\n}`).join(',\n')}\n}, got = {};\nfunction require(n) { if (!got[n]) { var m = got[n] = { exports: {} }; defs[n](m, m.exports, require); } return got[n].exports; }\n${start}\n})();\n`;
const gen = GEN.map(n => [n, src(n + '.js')]).concat([['gen', `module.exports = Object.assign({}, ${GEN.filter(n => !['pieces', 'elements', 'families'].includes(n)).map(n => `require('./${n}.js')`).join(', ')});`], ['work', page('work.js')]]);
const worker = bundle(gen, "require('./work.js');"), app = bundle(gen.concat([['view', page('view.js')], ['license', page('license.js')], ['app', page('app.js')]]), "require('./app.js');");
new vm.Script(worker); new vm.Script(app); // stops here on a slip

// icons and logo out of the brand kit
const box = { window: {}, document: { readyState: 'loading', addEventListener() {}, documentElement: { setAttribute() {}, getAttribute() {} }, querySelectorAll: () => [] }, navigator: {}, setTimeout, console }; box.window.document = box.document; vm.createContext(box); vm.runInContext(kit('grug.js').replace(/\bwindow\.GRUG\b(?!_)/g, 'window.GRUG'), box);
const GRUG = box.window.GRUG, used = [...new Set([...(page('app.js') + page('license.js')).matchAll(/'([a-z_]+)'/g)].map(m => m[1]))].filter(n => box.window.GRUG_DATA.icons[n]), icons = Object.fromEntries(used.map(n => [n, GRUG.icon(n).replace(/^<svg[^>]*>|<\/svg>$/g, '')]));
const safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--'), json = v => safe(JSON.stringify(v)), data = site => `window.FX_SITE=${site};window.FX_ICONS=${json(icons)};\nwindow.FX_PLAYER=${json(fs.readFileSync(path.join(top, 'roblox/EffectPlayer.lua'), 'utf8'))};\nwindow.FX_WORKER=${json(worker)};\n`;
const put = o => { let t = page('page.html'); for (const [k, v] of Object.entries({ TITLE, DESCRIPTION, ...o })) t = t.split(`/*${k}*/`).join(v); return t; };
const css = page('style.css');

// 1: alone. The kit's font, colors and parts come along; its second font and its patterns stay behind
const kitCss = kit('grug.css').replace(/@font-face\{font-family:'Fredoka'[^}]*\}/, '').replace(/--g-pattern:url\(data:image\/png;base64,[^)]*\)/g, '--g-pattern:none').replace(/\[data-g-pattern=[a-z]+\]\{--g-pattern:none\}\n?/g, '');
const one = put({ HEAD: `<style>${kitCss}\n${css}</style>`, NAV: `<header class="g-nav" aria-label="Grug Digital">${GRUG.logo('lockup', 'light').replace('<svg', '<svg class="g-logo"')}</header>`, END: `<script>${data(false)}</script>\n<script>${safe(app)}</script>` });
fs.writeFileSync(path.join(top, 'page/effects-maker.html'), one);

// 2: for the site
const out = process.argv[3] || (inside ? path.join(home, 'roblox-effects') : path.join(top, 'page/roblox-effects')); fs.mkdirSync(out, { recursive: true });
const head = `<link rel="icon" href="/favicon.png">
<link rel="canonical" href="${URL}">
<meta name="theme-color" content="#EFEFEF">
<meta property="og:site_name" content="Grug Digital">
<meta property="og:type" content="website">
<meta property="og:title" content="${SHARE}">
<meta property="og:description" content="${DESCRIPTION}">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="${URL}share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Effects made of plain Roblox parts">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${SHARE}">
<meta name="twitter:description" content="${DESCRIPTION}">
<meta name="twitter:image" content="${URL}share.jpg">
<link rel="stylesheet" href="/static/grug/grug.css">
<link rel="stylesheet" href="/static/grug/menu.css">
<link rel="stylesheet" href="/static/grug/site.css">
<link rel="stylesheet" href="/roblox-effects/style.css">
<script src="/static/grug/grug.js" defer></script>
<script src="/static/grug/menu.js" defer></script>
<script src="/roblox-effects/data.js" defer></script>
<script src="/roblox-effects/app.js" defer></script>`;
const nav = `<nav class="g-nav" aria-label="Grug Digital">
  <a href="/" aria-label="Grug Digital home"><span data-g-logo="lockup"></span></a>
  <div class="g-nav-links">
    <a class="g-btn g-btn--primary g-btn--sm" data-g-accent="purple" href="/gold/"><i data-g-icon="gem"></i>Gold</a>
    <button class="gm-open" type="button" aria-label="Menu" aria-expanded="false" aria-controls="gmenu"><span></span><span></span><span></span></button>
  </div>
</nav>`;
for (const [f, t] of Object.entries({ 'index.html': put({ HEAD: head, NAV: nav, END: page('foot.html').trim() }), 'style.css': css, 'data.js': data(true), 'app.js': app })) fs.writeFileSync(path.join(out, f), t);
if (fs.existsSync(path.join(top, 'pictures/share.jpg'))) fs.copyFileSync(path.join(top, 'pictures/share.jpg'), path.join(out, 'share.jpg'));
const size = t => `${Math.round(Buffer.byteLength(t) / 1024)} KB (${Math.round(zlib.gzipSync(t).length / 1024)} KB zipped)`;
console.log('effects-maker.html', size(one)); for (const f of fs.readdirSync(out)) console.log('roblox-effects/' + f, /\.(html|css|js)$/.test(f) ? size(fs.readFileSync(path.join(out, f), 'utf8')) : Math.round(fs.statSync(path.join(out, f)).size / 1024) + ' KB'); console.log('icons', used.join(' '));
