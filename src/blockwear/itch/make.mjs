// Renders the itch.io asset pack's files and pictures from the live page's own code (window.Blockwear).
// Needs a local server at the repo root (python3 -m http.server 8765), Chrome, and puppeteer-core:
//   node src/blockwear/itch/make.mjs OUT_DIR [files|frames|all]
// then: python3 src/blockwear/itch/assemble.py OUT_DIR
import puppeteer from 'puppeteer-core';
import fs from 'fs'; import path from 'path';
const OUT = process.argv[2] || 'itch-out', WHAT = process.argv[3] || 'all';
const PAGE = process.env.BLOCKWEAR_URL || 'http://localhost:8765/allumeria-skin-creator/';
const CFG = JSON.parse(fs.readFileSync(new URL('./' + (process.env.PACK || 'pack.json'), import.meta.url)));   // PACK=pack-cute.json for the cute pack
const inPack = h => !CFG.hats || CFG.hats.includes(h);                             // a pack's own hats (all of them if it has no list)
const SELL_OUTFITS = CFG.sell_outfits !== false;
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
const open = async (w, h, dpr = 1) => {
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr });
  await p.goto(PAGE, { waitUntil: 'load', timeout: 180000 });
  await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'load', timeout: 180000 });
  await p.waitForFunction(() => window.Blockwear && window.Blockwear.hats().length, { timeout: 180000 });
};
const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const set = o => p.evaluate(o => window.Blockwear.set(o), o);
const png = (rel, url) => write(rel, Buffer.from(url.split(',')[1], 'base64'));

if (WHAT === 'files' || WHAT === 'all') {
  await open(1000, 700);
  const MODELS = { classic: 'classic', allum: 'allumeria', roblox: 'roblox' };
  const ONLY = process.env.ONLY_HATS ? process.env.ONLY_HATS.split(',') : null;   // remake just these hats (and no outfits)
  const hats = (await p.evaluate(() => window.Blockwear.hats())).filter(h => inPack(h) && (!ONLY || ONLY.includes(h)));
  for (const [m, dir] of Object.entries(MODELS)) for (const x2 of [false]) {     // 1x only: the packs have no HD versions
    for (const hat of hats) {
      await set({ model: m, x2, hat, top: null, bottom: null });
      for (const fmt of ['bbmodel', 'obj', 'glb', 'fbx']) {
        const files = await p.evaluate(async f => (await window.Blockwear.hatFiles(f)).map(x => [x.name, Array.from(x.data)]), fmt);
        for (const [n, d] of files) write(`files/hats/${dir}/${hat}/${n}`, Buffer.from(d));
      }
    }
    for (const id of ONLY || !SELL_OUTFITS ? [] : CFG.outfits.map(o => o[0])) {
      await set({ model: m, x2, hat: null, top: id, bottom: id });
      const files = await p.evaluate(async () => (await window.Blockwear.outfitFiles()).map(x => [x.name, Array.from(x.data)]));
      for (const [n, d] of files) write(`files/outfits/${id}/${dir}${m === 'roblox' ? '' : x2 ? '-128' : '-64'}${m === 'roblox' ? '-' + n : '.png'}`, Buffer.from(d));
    }
    console.log('files', m, x2 ? '2x' : '1x');
  }
}

if (WHAT === 'frames' || WHAT === 'all') {
  const PART = (process.env.FRAMES || 'hero,hats,looks').split(',');   // which pictures to (re)make
  const WALK = 2 * 2 * Math.PI / 5.5 * 1000;        // two steps of the walk, in ms: the GIFs loop on it
  // 1. the three avatars side by side, walking, each in a look
  if (PART.includes('hero')) await open(1280, 900);
  for (const [i, [m, hat, outfit, body]] of PART.includes('hero') ? CFG.hero.entries() : []) {
    await set({ model: m, x2: false, hat, top: outfit, bottom: outfit, body, walk: true, tab: 'shirts' });
    for (let f = 0; f < 48; f++) { const t = f / 48 * WALK; png(`frames/hero/${i}/${String(f).padStart(3, '0')}.png`, await p.evaluate((t, y) => window.Blockwear.shot(t, y, .12, 9), t, Math.PI - .55 + .45 * Math.sin(f / 48 * 2 * Math.PI))); }
    console.log('hero', i);
  }
  // 1b. the cover: the featured hats, standing, chest up
  if (PART.includes('cover')) {
    await open(1280, 900);
    for (const [i, [m, hat, outfit]] of (CFG.cover || []).entries()) {
      await set({ model: m, x2: false, hat, top: outfit, bottom: outfit, body: CFG.body || 'snow', walk: false, tab: 'shirts' });
      png(`frames/cover/${i}.png`, await p.evaluate(y => window.Blockwear.shot(0, y, .15, 9), Math.PI - .4));
    }
  }
  // 2. every hat turning on the head
  // 2b. the cover's turntable: every hat framed the same way (the head never moves), 32 frames a turn
  if (PART.includes('spin')) await open(900, 700, 2);
  for (const hat of PART.includes('spin') ? (await p.evaluate(() => window.Blockwear.hats())).filter(inPack) : []) {
    await set({ model: 'classic', x2: false, hat, top: null, bottom: null, body: CFG.body || 'snow', walk: false, tab: 'hats' });
    for (let f = 0; f < 32; f++) png(`frames/spin/${hat}/${String(f).padStart(3, '0')}.png`, await p.evaluate((t, y) => window.Blockwear.shot(t, y, .3, 16, true), f * 50, Math.PI - .55 + f / 32 * 2 * Math.PI));
  }
  if (PART.includes('hats')) await open(900, 700);
  for (const hat of PART.includes('hats') ? (await p.evaluate(() => window.Blockwear.hats())).filter(inPack) : []) {
    await set({ model: 'classic', x2: false, hat, top: null, bottom: null, body: CFG.body || 'snow', walk: false, tab: 'hats' });
    for (let f = 0; f < 36; f++) png(`frames/hats/${hat}/${String(f).padStart(3, '0')}.png`, await p.evaluate((t, y) => window.Blockwear.shot(t, y, .3, 16), f * 60, Math.PI - .55 + f / 36 * 2 * Math.PI));
    console.log('hat', hat);
  }
  // 3. one walker changing looks; 4. one look on each avatar; 5. a hat and the mannequin changing colour
  if (PART.includes('looks')) {
  await open(1280, 900);
  let n = 0;
  for (const [hat, outfit, body] of CFG.looks) {
    await set({ model: 'classic', x2: false, hat, top: outfit, bottom: outfit, body, walk: true, tab: 'shirts' });
    for (let f = 0; f < 12; f++, n++) png(`frames/looks/${String(n).padStart(3, '0')}.png`, await p.evaluate((t, y) => window.Blockwear.shot(t, y, .12, 9), n * 50, Math.PI - .5));
  }
  n = 0;
  for (const m of ['classic', 'roblox', 'allum']) {
    await set({ model: m, x2: false, hat: CFG.models[0], top: CFG.models[1], bottom: CFG.models[1], body: CFG.models[2], walk: true, tab: 'shirts' });
    for (let f = 0; f < 16; f++, n++) png(`frames/models/${String(n).padStart(3, '0')}.png`, await p.evaluate((t, y) => window.Blockwear.shot(t, y, .12, 9), n * 50, Math.PI - .55 + n / 48 * 2 * Math.PI));
  }
  n = 0;
  for (const [cols, body] of CFG.colours.steps) {
    await set({ model: 'classic', x2: false, hat: CFG.colours.hat, top: CFG.colours.outfit, bottom: CFG.colours.outfit, body, walk: false, tab: 'hats', cols: { [CFG.colours.hat]: cols } });
    for (let f = 0; f < 8; f++, n++) png(`frames/colours/${String(n).padStart(3, '0')}.png`, await p.evaluate((t, y) => window.Blockwear.shot(t, y, .25, 9), n * 60, Math.PI - .55 + n / (8 * CFG.colours.steps.length) * 2 * Math.PI));
  }
  }
  console.log('frames done');
}
console.log(errs.length ? 'page errors: ' + errs.join(' / ') : 'no page errors');
await b.close();
