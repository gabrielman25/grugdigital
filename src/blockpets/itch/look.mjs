// A quick look at every pet: node look.mjs OUT [yaw] [t_ms] [anim]  (the page served on port 8765) -> OUT/<pet>.png
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const OUT = process.argv[2] || '/tmp/look', YAW = +(process.argv[3] ?? (Math.PI - .62)), T = +(process.argv[4] ?? 250), ANIM = process.argv[5] || 'walk';
fs.mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
await p.setViewport({ width: 900, height: 600, deviceScaleFactor: 1 });
await p.goto(process.env.URL || 'http://localhost:8765/blocky-pets/', { waitUntil: 'load' });
await p.waitForFunction(() => window.BlockyPets && window.BlockyPets.pets().length, { timeout: 60000 });
const ids = process.env.ONLY ? process.env.ONLY.split(',') : await p.evaluate(() => window.BlockyPets.pets());
for (const id of ids) {
  await p.evaluate((id, a) => window.BlockyPets.set({ pet: id, anim: a, tab: 'pets' }), id, ANIM);
  const url = await p.evaluate((t, y) => window.BlockyPets.shot(t, y, .3, 4), T, YAW);
  fs.writeFileSync(`${OUT}/${id}.png`, Buffer.from(url.split(',')[1], 'base64'));
}
if (process.env.PAGE) await p.evaluate(() => { location.reload(); }), await new Promise(r => setTimeout(r, 4000)), await p.screenshot({ path: `${OUT}/_page.png` });
console.log(errs.length ? errs.join('\n') : 'no errors');
await b.close();
