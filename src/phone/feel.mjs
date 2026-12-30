// Checks the haptics on a phone sized screen: presses, a slider, a scroll and a swiped card, and prints every vibration asked for.
//   cd src/phone && node feel.mjs
// Only a real Android phone shows how they feel.
import { chromium } from 'playwright-core'; import Chromium from '@sparticuz/chromium'; import { serve } from './serve.mjs';
const server = await serve(0), HOME = 'http://localhost:' + server.address().port;
const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: [...Chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=600,1100'], headless: true });
let wrong = 0;
const open = async (p, framed, o = {}) => {
  const x = await b.newContext({ viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, hasTouch: true, isMobile: true, acceptDownloads: true, ...o }), g = await x.newPage();
  await g.addInitScript(() => { window.buzz = []; Navigator.prototype.vibrate = v => { buzz.push([].concat(v).join('-')); return true; }; });
  await g.goto(HOME + (framed ? '/wallet/' : p), { waitUntil: 'domcontentloaded' }); await g.waitForTimeout(2500); await g.tap('#pa-install .fs'); await g.waitForTimeout(700);
  if (framed) { await g.evaluate(u => GrugPhone.go(u), p); await g.waitForTimeout(6000); } else await g.waitForTimeout(3500);
  g.F = framed ? g.frames().find(f => f.parentFrame() === g.mainFrame()) : g.mainFrame(); g.cdp = await x.newCDPSession(g);
  g.drag = async (x1, y1, x2, y2, n = 14) => { await g.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] }); for (let i = 1; i <= n; i++) { await g.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + (x2 - x1) * i / n, y: y1 + (y2 - y1) * i / n }] }); await g.waitForTimeout(30); } await g.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  g.took = async (what, ok) => { await g.waitForTimeout(500); const v = await g.evaluate(() => buzz.splice(0)), good = ok(v); if (!good) wrong++; console.log(good ? 'ok   ' : 'WRONG', p, '|', what, '|', v.join(', ') || 'still'); };
  return g;
};
const one = s => v => v.length === 1 && v[0] === s, none = v => !v.length;
await Promise.all([
  (async () => {   // a maker, in the frame
    const g = await open('/roblox-custom-chain-maker/', true); await g.took('Full screen, and nothing while loading', one('60'));
    await g.F.tap('.mk-act.hot'); await g.took('Shuffle', v => v.length === 1 && v[0].startsWith('40-34'));
    await g.F.tap('.mk-tabs button:nth-child(2)'); await g.took('a tab', one('48'));
    await g.F.tap('.mk-tabs button:nth-child(1)'); await g.waitForTimeout(300); await g.took('a tab again', one('48'));
    const box = await g.F.evaluate(() => { const e = [...document.querySelectorAll('.mk-panel input[type=range]')].find(n => n.offsetWidth > 40); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x, r.y + r.height / 2, r.width]; });
    await g.waitForTimeout(400);
    await g.drag(box[0] + box[2] * .5, box[1], box[0] + box[2] * .95, box[1]); await g.took('a slider', v => v.length >= 3 && v.length <= 14 && v.every(n => n === '26' || n === '48'));
    await g.drag(200, 780, 200, 560); await g.took('scrolling the panel', none);
  })(),
  (async () => {   // the swipe store, as the first page
    const g = await open('/roblox-classic-clothing/', false); await g.took('Full screen', one('60'));
    await g.tap('.gc-deck-like'); await g.took('Like', one('54-56-86')); await g.waitForTimeout(1800);
    await g.tap('.gc-deck-skip'); await g.took('Skip', one('84')); await g.waitForTimeout(1800);
    await g.drag(190, 420, 330, 425); await g.took('swiped to like', v => v[0] === '70' && v[1] === '54-56-86' && v.length === 2); await g.waitForTimeout(1800);
    await g.drag(190, 420, 235, 422, 20); await g.took('a small pull, let go', none);
  })(),
  (async () => {   // the home page and the switch
    const g = await open('/', false); await g.took('Full screen', one('60'));
    await g.drag(200, 600, 200, 300); await g.took('scrolling', none);
    await g.drag(280, 560, 240, 560); await g.took('a small pull towards the next tab, let go', none);
    await g.tap('#pa-tabs [data-t=menu]'); await g.took('the Menu tab', one('48')); await g.waitForTimeout(500);
    await g.tap('.pa-buzz [data-n="0"]'); await g.took('Off', none); await g.tap('#pa-tabs [data-t=menu]'); await g.took('switched off', none);
    await g.tap('#pa-tabs [data-t=menu]'); await g.waitForTimeout(700); await g.tap('.pa-buzz [data-n="1"]'); await g.took('Light plays itself', one('48')); await g.tap('.pa-buzz [data-n="3"]'); if (process.env.SHOT) await g.screenshot({ path: process.env.SHOT }); await g.took('Strong plays itself', one('84'));
  })(),
  (async () => { const g = await open('/packs/', false, { reducedMotion: 'reduce' }); await g.tap('#pa-tabs [data-t=menu]'); await g.took('asked for less motion, still felt', v => v.join() === '60,48'); })()
]);
await b.close(); server.close(); console.log(wrong ? `\n${wrong} wrong` : '\nAll as meant.'); process.exit(wrong ? 1 : 0);
