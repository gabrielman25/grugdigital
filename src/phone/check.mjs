// Looks at pages the way a visitor does: a phone (390 x 844), a small phone (360 x 640) and a computer (1440 x 810).
//   cd src/phone && npm install && node check.mjs /roblox-custom-chain-maker/ /packs/
// With no pages it takes a short list of important ones. It prints what is wrong and writes one picture, src/phone/out/look.png:
// LOOK AT IT. A page can pass every number here and still be ugly. A new page belongs in this list only if it is a new kind of page.
import { chromium } from 'playwright-core'; import Chromium from '@sparticuz/chromium'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { serve } from './serve.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = HERE + '/out/';
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/packs/', '/roblox-classic-clothing/', '/asset-studio/', '/pack-shack/', '/pack-shack/held-items/swords-and-tools/', '/roblox-custom-chain-maker/', '/roblox-car-maker/'];
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const server = await serve(0), HOME = 'http://localhost:' + server.address().port;
const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: [...Chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=600,1100'], headless: true });
const bad = [], shots = [], say = (p, where, what) => bad.push(`${p}  [${where}]  ${what}`);

// what must be true of a page on a phone. deep: also looks inside shadow roots
const look = () => {
  const H = document.documentElement, all = [], walk = n => { for (const e of n.querySelectorAll('*')) { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); } }; walk(document);
  const seen = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.opacity !== '0' && r.bottom > 0 && r.top < innerHeight; };
  const shown = q => all.some(e => e.matches(q) && seen(e));
  const tabs = document.querySelector('#pa-tabs')?.shadowRoot?.querySelector('.tabs'), low = tabs && seen(tabs) ? tabs.getBoundingClientRect().top : innerHeight;
  const maker = document.body.classList.contains('mk');
  return {
    wide: H.scrollWidth - innerWidth, back: shown('.pa-back') || shown('[aria-label^="Back"]') || shown('a[href="/"] svg'), root: H.classList.contains('pa-root'), game: document.body.hasAttribute('data-game'), app: H.classList.contains('pa'), maker,
    scroll: maker ? H.scrollHeight - innerHeight : 0,
    under: maker ? all.filter(e => e.matches('.mk-act') && seen(e) && e.getBoundingClientRect().bottom > low).length : 0,
    small: all.filter(e => e.matches('button,a[href]') && seen(e) && !e.closest('p,li') && Math.min(e.getBoundingClientRect().width, e.getBoundingClientRect().height) < 24).map(e => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 24)).slice(0, 4)
  };
};
async function phone(p, w, h, framed) {
  const where = `${w}x${h}${framed ? ', opened from another page' : ''}`, x = await b.newContext({ viewport: { width: w, height: h }, screen: { width: w, height: h }, hasTouch: true, isMobile: true }), g = await x.newPage();
  g.on('pageerror', e => say(p, where, 'script error: ' + e.message.slice(0, 140)));
  g.on('console', m => /Content Security Policy/.test(m.text()) && say(p, where, 'blocked by the page\'s own policy: ' + m.text().slice(0, 140)));
  try {
    await g.goto(HOME + (framed ? '/wallet/' : p), { waitUntil: 'domcontentloaded' }); await g.waitForTimeout(1500);
    const gate = await g.$('#pa-install .fs');
    if (!gate) { if (!await g.evaluate(() => document.body.hasAttribute('data-game'))) say(p, where, 'the Full screen button is missing'); } else await gate.tap();   // a game has it in its own menu
    await g.waitForTimeout(900);
    if (gate && !await g.evaluate(() => !!document.fullscreenElement)) say(p, where, 'a tap on Full screen did not go to full screen');
    if (framed) await g.evaluate(u => GrugPhone.go(u), p);
    await g.waitForTimeout(6000);
    const f = framed ? g.frames().find(n => n.parentFrame() === g.mainFrame()) : g.mainFrame();
    if (!f) say(p, where, 'the page did not open in the frame');
    else {
      const r = await f.evaluate(look);
      if (!r.app) say(p, where, 'phone-app.js did not run on this page');
      if (r.wide > 1) say(p, where, `${r.wide}px wider than the screen`);
      if (!r.back && !r.root && !r.game) say(p, where, 'no way back in the bar');
      if (r.scroll > 1) say(p, where, `a maker must fit one screen: ${r.scroll}px too tall`);
      if (r.under) say(p, where, `${r.under} round button(s) under the bars at the bottom`);
      if (r.small.length) console.log(`   note: small to tap on ${p} at ${w}: ${r.small.join(' | ')}`);
      if (framed) {
        if (!await g.evaluate(() => !!document.fullscreenElement)) say(p, where, 'full screen was lost on the way here');
        if (await g.evaluate(() => location.pathname) !== p.split(/[?#]/)[0]) say(p, where, 'the address does not match the page');
      }
    }
    const file = `${shots.length}.png`; shots.push([`${p}  ${where}`, file, w]); await g.screenshot({ path: OUT + file });
  } catch (e) { say(p, where, e.message.split('\n')[0]); }
  await x.close();
}
async function computer(p) {
  const x = await b.newContext({ viewport: { width: 1440, height: 810 } }), g = await x.newPage(), got = [];
  g.on('request', r => /phone-app|grug\/app\.webmanifest/.test(r.url()) && got.push(r.url())); g.on('pageerror', e => say(p, 'computer', 'script error: ' + e.message.slice(0, 140)));
  try {
    await g.goto(HOME + p, { waitUntil: 'domcontentloaded' }); await g.waitForTimeout(5000);
    if (got.length || await g.evaluate(() => document.documentElement.classList.contains('pa') || !!window.GrugPhone)) say(p, 'computer', 'loads the phone version: it must not');
    const file = `${shots.length}.png`; shots.push([`${p}  computer`, file, 1440]); await g.screenshot({ path: OUT + file });
  } catch (e) { say(p, 'computer', e.message.split('\n')[0]); }
  await x.close();
}
const jobs = pages.flatMap(p => [() => phone(p, 390, 844, true), () => phone(p, 360, 640, false), () => computer(p)]);
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await jobs.shift()(); }));

shots.sort((a, c) => pages.findIndex(p => a[0].startsWith(p + '  ')) - pages.findIndex(p => c[0].startsWith(p + '  ')) || a[2] - c[2]);
const s = await b.newPage({ viewport: { width: 1500, height: 800 } });
await s.setContent('<style>body{margin:12px;background:#777;color:#fff;font:12px sans-serif;display:flex;flex-wrap:wrap;gap:12px}figure{margin:0}img{display:block;height:420px;margin-top:4px}</style>' + shots.map(([t, f]) => `<figure>${t}<img src="data:image/png;base64,${fs.readFileSync(OUT + f).toString('base64')}"></figure>`).join(''));
await s.waitForTimeout(500); await s.screenshot({ path: OUT + 'look.png', fullPage: true });
await b.close(); server.close();
console.log(bad.length ? '\nFIX THESE\n' + bad.join('\n') : '\nNothing wrong in the numbers.'); console.log('\nNow look at src/phone/out/look.png'); process.exit(bad.length ? 1 : 0);
