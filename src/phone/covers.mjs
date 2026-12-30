// Looks at every pack picture at phone size: home, all of /packs/ with every filter, the tools page, the tool pages, the offers under a finished skin and Megan, also
// after moving between pages inside the app. itch.io is unreachable here on purpose: the cards must not need it. Then our own copies fail too: the name must show.
//   cd src/phone && node covers.mjs
import { chromium } from 'playwright-core'; import Chromium from '@sparticuz/chromium'; import fs from 'node:fs'; import { serve } from './serve.mjs'; import APPS from '../../static/grug/store/apps.mjs';
const server = await serve(0), HOME = 'http://localhost:' + server.address().port, feed = JSON.parse(fs.readFileSync('../../static/itch-assets.json', 'utf8'));
feed.updated = new Date().toISOString(); feed.items[3].cover = 'https://img.itch.zone/changed/315x250%23c/new.png';   // the owner changed a cover: until it loads, ours stands in
const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: Chromium.args, headless: true }); let wrong = 0, seen = new Set(), total = 0;
async function open(path, bad) {
  const x = await b.newContext({ viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), g = await x.newPage();
  await x.route('https://img.itch.zone/**', r => r.abort()); await x.route('**/api/itch-assets*', r => r.fulfill({ json: feed })); if (bad) await x.route('**/static/grug/packs/**', r => r.abort());
  await g.goto(HOME + path, { waitUntil: 'domcontentloaded' }); await g.waitForTimeout(2500); return g;
}
const page = g => g.frames().find(f => f.parentFrame() === g.mainFrame() && /^http/.test(f.url())) || g.mainFrame();
async function look(g, what, names) {
  const f = page(g), r = await f.evaluate(async () => { const q = () => [...document.querySelectorAll('a[href*="polysw.itch.io/"]')].filter(a => a.pathname.length > 1 && a.querySelector('.g-cover,img') && a.offsetWidth);
    for (const a of q()) { a.scrollIntoView({ block: 'center' }); await new Promise(f => setTimeout(f, 60)); } await new Promise(f => setTimeout(f, 700));
    return q().map(a => { const i = a.querySelector('img'), w = a.querySelector('.g-cover-word'); return { url: a.href.split('/').pop(), ok: !!(i && i.complete && i.naturalWidth), name: !i && !!w && w.offsetHeight > 10, src: i ? i.currentSrc : '' }; }); });
  const bad = r.filter(p => names ? !p.name && !/pics\/|previews\/|tools\//.test(p.src) : !p.ok && !(p.name && /needlepoint/.test(p.url))); if (bad.length || !r.length) wrong++; total += r.length; r.forEach(p => seen.add(p.url));
  console.log(bad.length || !r.length ? 'WRONG' : 'ok   ', what, '|', r.length, 'pictures', bad.map(p => p.url + ' ' + p.src).join(', '));
}
let g = await open('/'); await look(g, 'home');
await g.evaluate(() => GrugPhone.go('/packs/')); await g.waitForTimeout(4000); await look(g, 'packs, opened inside the app');
for (const c of ['characters', 'accessories', 'pets', 'kits', 'textures']) { await page(g).evaluate(c => document.querySelector(`[data-cat="${c}"]`).click(), c); await g.waitForTimeout(400); await look(g, 'packs, ' + c); }
await page(g).evaluate(() => { document.querySelector('[data-cat="all"]').click(); document.querySelector('[data-sort="low"]').click(); }); await look(g, 'packs, lowest price');
await g.evaluate(() => GrugPhone.go('/toolbox/')); await g.waitForTimeout(3500); await look(g, 'tools');
g = await open('/roblox-car-maker/'); await g.evaluate(() => GrugPhone.go('/packs/')); await g.waitForTimeout(4000); await look(g, 'packs, after a page with strict rules');
for (const t of APPS) { const p = await open(t.page); await look(p, 'store page ' + t.id); await p.context().close(); }
g = await open('/skins/'); await g.waitForTimeout(5500); await g.evaluate(() => { document.querySelectorAll('[data-offers]').forEach(b => { document.body.append(b); b.style.cssText = 'display:grid;position:relative;z-index:9'; }); [...document.body.children].forEach(n => { if (!n.matches('[data-offers]')) n.style.display = 'none'; }); }); await look(g, 'the offers after a free skin');
for (const [from, bad] of [['/', false], ['/roblox-car-maker/', false], ['/', true]]) { const p = await open(from, bad); await p.evaluate(() => { sessionStorage.setItem('pa.made', '/pack-shack/held-items/swords-and-tools/'); GrugPhone.ask(); }); await p.waitForTimeout(4500);
  const r = await p.evaluate(() => { const a = [...document.querySelector('#pa-ask').shadowRoot.querySelectorAll('.mo[target]')][0], i = a && a.querySelector('img'); return !a ? 'no pack' : i ? (i.naturalWidth ? 'picture' : 'broken') : 'name'; }); const ok = r === (bad ? 'name' : 'picture'); if (!ok) wrong++; console.log(ok ? 'ok   ' : 'WRONG', 'Megan, from', from, bad ? '(our copies gone)' : '', '|', r); }
g = await open('/', true); await look(g, 'home, our copies gone: the names', true); if (process.env.SHOT) await g.screenshot({ path: process.env.SHOT });
await g.evaluate(() => GrugPhone.go('/packs/')); await g.waitForTimeout(4000); await look(g, 'packs, our copies gone: the names', true);
await b.close(); server.close(); console.log(`${total} looked at, ${seen.size} packs`, wrong ? `\n${wrong} wrong` : '\nAll as meant.'); process.exit(wrong ? 1 : 0);
