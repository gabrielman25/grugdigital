// Renders the Blocky Pets asset pack's files and pictures from the page's own code (window.BlockyPets).
// Needs the repo served on port 8765 (python3 -m http.server 8765), Chrome, and puppeteer-core (npm i in this folder):
//   node src/blockpets/itch/make.mjs OUT [files|frames|all]      then: python3 src/blockpets/itch/assemble.py OUT
// FRAMES=grid,hero,colours,cover picks pictures; ONLY=pug,frog remakes just those pets' files; PACK=pack-<slug>.json picks the pack.
import puppeteer from 'puppeteer-core';
import fs from 'fs'; import path from 'path';
const OUT = process.argv[2] || 'itch-out', WHAT = process.argv[3] || 'all';
const PAGE = process.env.PETS_URL || 'http://localhost:8765/blocky-pets/';
const CFG = JSON.parse(fs.readFileSync(new URL('./' + (process.env.PACK || 'pack.json'), import.meta.url)));   // PACK=pack-cats.json for the cats pack
const inPack = id => !CFG.pets || CFG.pets.includes(id);
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
const open = async (w, h, dpr = 1) => {
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  await p.goto(PAGE, { waitUntil: 'load', timeout: 180000 });
  await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'load', timeout: 180000 });
  await p.waitForFunction(() => window.BlockyPets && window.BlockyPets.pets().length, { timeout: 180000 });
};
const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const set = o => p.evaluate(o => window.BlockyPets.set(o), o);
const png = (rel, url) => write(rel, Buffer.from(url.split(',')[1], 'base64'));
const shot = (t, yaw, pitch, line, same) => p.evaluate((...a) => window.BlockyPets.shot(...a), t, yaw, pitch, line, same);
const Y0 = Math.PI - .62;

if (WHAT === 'files' || WHAT === 'all') {
  await open(1000, 700);
  const ids = process.env.ONLY ? process.env.ONLY.split(',') : (await p.evaluate(() => window.BlockyPets.pets())).filter(inPack);
  for (const id of ids) {
    await set({ pet: id, cols: {} });
    const get = (fmt, units) => p.evaluate(async (f, u, id) => (await window.BlockyPets.petFiles(f, u, id)).map(x => [x.name, Array.from(x.data)]), fmt, units, id);
    for (const [fmt, dir, units] of [['glb', 'glb', 'm'], ['fbx', 'fbx', 'm'], ['bbmodel', 'blockbench', 'm'], ['obj', `obj/${id}`, 'm'], ['obj', `obj-roblox/${id}`, 'studs'], ['png', 'textures', 'm']])
      for (const [n, d] of await get(fmt, units)) write(`files/${dir}/${n}`, Buffer.from(d));
    console.log('files', id);
  }
}

if (WHAT === 'frames' || WHAT === 'all') {
  const PART = (process.env.FRAMES || 'grid,hero,colours,cover').split(',');
  const N = 32, LOOP = 2000;                       // 32 frames over 2 s: two walk cycles, one idle cycle, one whole turn
  await open(1400, 1000, 2);
  const ids = (await p.evaluate(() => window.BlockyPets.pets())).filter(inPack);
  // the grid and the cover: every pet walking while it turns once, framed alike (same) so they line up in the cells
  if (PART.includes('grid') || PART.includes('cover')) for (const id of ids) {
    await set({ pet: id, anim: 'walk', cols: {} });
    for (let f = 0; f < N; f++) png(`frames/spin/${id}/${String(f).padStart(3, '0')}.png`, await shot(f / N * LOOP, Y0 + f / N * 2 * Math.PI, .32, 16, true));
    console.log('spin', id);
  }
  // the hero: a few pets walking side-on, then idling, big
  if (PART.includes('hero')) for (const [i, [id, anim]] of CFG.hero.entries()) {
    await set({ pet: id, anim, cols: {} });
    for (let f = 0; f < N; f++) png(`frames/hero/${i}/${String(f).padStart(3, '0')}.png`, await shot(f / N * LOOP, Y0 + .35 * Math.sin(f / N * 2 * Math.PI), .26, 14, true));
    console.log('hero', i);
  }
  // colours: one pet idling while its main colour steps through the ramps
  if (PART.includes('colours')) {
    const [id, slotIx, picks] = CFG.colours;
    await set({ pet: id, anim: 'idle', cols: {} });
    const slot = await p.evaluate((id, k) => window.BlockyPets.slotIds(id)[k], id, slotIx);
    for (let f = 0; f < picks.length * 8; f++) {
      const k = Math.floor(f / 8), pick = picks[k];
      await set({ cols: pick == null ? {} : { [id]: { [slot]: pick } } });
      png(`frames/colours/${String(f).padStart(3, '0')}.png`, await shot(f / 8 / picks.length * 4000, Y0, .26, 14, true));
    }
    console.log('colours');
  }
}
console.log(errs.length ? 'page errors:\n' + errs.join('\n') : 'no page errors');
await b.close();
