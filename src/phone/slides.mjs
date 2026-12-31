// The pictures in the store (/store/): three phone screenshots of each tool, static/grug/store/<id>-1.webp to -3.webp.
//   cd src/phone && node slides.mjs cars chains     these two (the ids are in static/grug/store.mjs)
//   node slides.mjs                                 every tool that has none yet
// The first is the tool as it opens, the others after Shuffle and another tab, or further down the page. STEPS says what to press where that
// doesn't show enough. It writes src/phone/out/slides.png too: LOOK AT IT.
import { chromium } from 'playwright-core'; import Chromium from '@sparticuz/chromium'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { serve } from './serve.mjs';
import { tools } from '../../static/grug/store.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIR = path.resolve(HERE, '../../static/grug/store') + '/';
const menu = (0, eval)(/var MENU = (\[[\s\S]*?\n  \]);\n/.exec(fs.readFileSync(HERE + '/../../static/grug/menu.js', 'utf8'))[1]);
const want = process.argv.slice(2), list = tools(menu).filter(t => t.shots && (want.length ? want.includes(t.id) : !fs.existsSync(DIR + t.id + '-1.webp')));
// what to do before picture 2 and picture 3: a selector to tap, a number of pixels to scroll, or several of them
// or an address ('#…') on the same page. FIRST: the same, before picture 1. SLOW: seconds until the page is ready, when nine are not enough
const SKIP = 'button.gc-act:has-text("Skip")';
const STEPS = {
  find: ['#search-treasure-chest', '#search-haunted-house'], wearables: [[SKIP, SKIP], [SKIP, SKIP, SKIP]], skins: [[SKIP, SKIP], [SKIP, SKIP, SKIP]],
  'roblox-to-minecraft': ['button[aria-label="Example player"] >> nth=1', ['button:has-text("Make my skin")']], level: ['button:has-text("Cellar")', ['button:has-text("Vault")', '#classic']], stylized: ['text=Character >> nth=0', 'text=Scene >> nth=0'], ugc: ['text=I want accessories', 0], 'pet-maker': [['#shuffle', '[role=tab]:has-text("Face")'], ['#shuffle', '[role=tab]:has-text("Coat")']],
  tabletop: ['#tab-props', ['#tab-map', '.tile:has-text("The vault")']], hair: ['text=/^Color$/', 'text=/^Cut$/'], accessories: ['text=/Make one for me/', 'text=/^Blocky$/'],
  'horse-tack': ['.mk-tabs button:nth-child(3)', ['#shuffle', '.mk-tabs button:nth-child(2)']], glass: ['.mk-tabs button:nth-child(2)', '.mk-tabs button:nth-child(3)']
};
Object.assign(STEPS, { 'shirts-3d': [['[data-panel=shape]', '#shapes .tile[title="Knight armor"]'], ['#shapes .tile[title="Ball gown"]', '[data-panel=parts]', '#partpick button >> nth=1']], 'pants-3d': [['[data-panel=shape]', '#shapes .tile[title="Knight legs"]'], ['#shapes .tile[title="Bell bottoms"]', '[data-panel=parts]', '#partpick button >> nth=1']] });
const FIRST = { hair: 'text=/try it/', accessories: 'text=/try it/' }, SLOW = { stylized: 30, hair: 30, accessories: 34, ugc: 45, people: 14, find: 12, 'shirts-3d': 24, 'pants-3d': 24 };
const server = await serve(0), HOME = 'http://localhost:' + server.address().port;
const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: [...Chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=600,1100'], headless: true });
const paint = await (await b.newContext()).newPage();
async function save(g, file) {
  const png = (await g.screenshot({ type: 'png' })).toString('base64');
  const webp = await paint.evaluate(async d => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = 546; c.height = 980; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 546, 980); return c.toDataURL('image/webp', .72).split(',')[1]; }, png);
  fs.writeFileSync(file, Buffer.from(webp, 'base64'));
}
async function shoot(t) {
  const x = await b.newContext({ viewport: { width: 390, height: 700 }, screen: { width: 390, height: 700 }, deviceScaleFactor: 1.4, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }), g = await x.newPage();
  // the phone look, without the box and the bars at the bottom
  await g.addInitScript(() => { const s = document.createElement('style'); s.textContent = 'html.pa.pa #pa-tabs,#pa-install,.gj{display:none!important}html.pa.pa-strip.pa-strip{--pa-in:0px!important;--pa-zone:0px!important}html.pa{--pa-tab:0px!important}'; const put = () => document.documentElement ? document.documentElement.appendChild(s) : setTimeout(put, 1); put(); });
  const doit = async list => { for (const s of [].concat(list)) {
    if (/^#(search|ask)/.test(s)) await g.evaluate(h => { location.hash = h; }, s);
    else if (typeof s === 'number') await g.evaluate(y => { const all = [document.scrollingElement, ...document.querySelectorAll('*')].filter(e => e && e.scrollHeight > e.clientHeight + 40 && e.clientHeight > 250); (all[0] || document.scrollingElement).scrollBy(0, y); }, s);
    else await g.locator(s).first().tap({ timeout: 4000 }).catch(e => console.log(t.id, 'could not press', s));
    await g.waitForTimeout(1500);
  } };
  try {
    await g.goto(HOME + t.href, { waitUntil: 'domcontentloaded' }); await g.waitForTimeout((SLOW[t.id] || 9) * 1000);
    if (FIRST[t.id] != null) await doit(FIRST[t.id]);
    await g.evaluate(() => { document.body.inert = false; });
    await save(g, DIR + t.id + '-1.webp');
    const steps = STEPS[t.id] || [];
    for (const n of [0, 1]) {
      const own = steps[n];
      if (own != null) await doit(own);
      else {        const tabs = g.locator('.mk-tabs button:visible, [role=tab]:visible'), hot = g.locator('.mk-act.hot:visible, button:visible:text-matches("^(shuffle|random|surprise)", "i")').first();
        const some = await tabs.count();
        if (await hot.count()) await hot.tap({ timeout: 3000 }).catch(() => {});
        if (some > 1) await tabs.nth(Math.min(n + 1, some - 1)).tap({ timeout: 3000 }).catch(() => {});
        if (some < 2 || !(await hot.count())) await g.evaluate(() => { const all = [document.scrollingElement, ...document.querySelectorAll('*')].filter(e => e && e.scrollHeight > e.clientHeight + 40 && e.clientHeight > 250); all[0]?.scrollBy(0, 560); });
      }
      await g.waitForTimeout(3000); await save(g, DIR + t.id + '-' + (n + 2) + '.webp');
    }
    console.log('ok', t.id);
  } catch (e) { console.log('FAILED', t.id, e.message.split('\n')[0]); }
  await x.close();
}
const left = [...list]; await Promise.all(Array.from({ length: +process.env.AT_ONCE || 3 }, async () => { for (let t; (t = left.shift());) await shoot(t); }));
// everything on one sheet, to look at
const sheet = await (await b.newContext({ viewport: { width: 1500, height: 900 } })).newPage(), IMG = f => 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64');
await sheet.setContent('<body style="margin:8px;background:#777;font:12px Arial;color:#fff;display:flex;flex-wrap:wrap;gap:10px">' + list.map(t => `<div>${t.id}<br>${[1, 2, 3].map(n => DIR + t.id + '-' + n + '.webp').filter(f => fs.existsSync(f)).map(f => `<img src="${IMG(f)}" height="200">`).join(' ')}</div>`).join(''));
fs.mkdirSync(HERE + '/out', { recursive: true }); await sheet.waitForTimeout(800); await sheet.screenshot({ path: HERE + '/out/slides.png', fullPage: true });
await b.close(); server.close(); console.log('Now look at src/phone/out/slides.png');
