// The baked thumbnails of the 3D shirt and pants makers: static/wear/pics/<shirt|pants>-<ideas|patterns|made>.webp, eight pictures in a row.
//   cd src/roblox/wear-maker && node bake.mjs shirt-ideas pants-ideas shirt-patterns pants-patterns shirt-made pants-made      (slow without a graphics card: run them side by side)
// Needs playwright-core and @sparticuz/chromium (see src/phone/package.json). Every picture comes from static/wear/engine.js, so it looks like the page.
import fs from 'fs'; import { open, ROOT } from './browser.mjs';
const OUT = ROOT + '/static/wear/pics/', { b, HOME } = await open();
for (const job of process.argv.slice(2)) {
  const cells = []; let g, total = 1, n = 240;
  for (let i = 0; i < total; i++) {
    if (i % 12 === 0) { await g?.close(); g = await b.newPage(); g.on('pageerror', e => console.log(job, e.message)); await g.goto(HOME + '/404.html'); }      // a fresh page now and then keeps the memory low
    const d = await g.evaluate(async ([job, i]) => {
      const E = window.E ??= await import('/static/wear/engine.js'), facts = window.F ??= await (await fetch('/static/wear/facts.json')).json(), pieces = window.P ??= await (await fetch('/avatar-maker/engines/pieces.json')).json();
      const [kind, what] = job.split('-'), top = kind === 'shirt', names = E.garments(kind).map(g => g.name), base = name => ({ ...E.Kit3D.garment(name).base });
      const plain = top ? { t1: '#3f74c9', t2: 'cream', t3: 'red', pics: [], wear: 0 } : { b1: '#3f74c9', b2: 'cream', t3: 'red', pics: [], wear: 0 };
      const RC = window.R ??= await import('/static/wear/recipes.js'), list = what === 'made' ? Object.keys(RC.SHAPES[kind]).map(id => RC.start(kind, id)) : what === 'ideas' ? pieces.filter(p => names.includes(p.name)).map(p => ({ name: p.name, p: { ...base(p.name), ...p.p, decals: 0 } }))
        : E.Kit3D.PATTERNS.map(q => { const name = top ? 'TShirt' : 'Joggers'; return { name, p: { ...base(name), ...plain, [top ? 'pat' : 'bpat']: q, size: 1.1 } }; });
      const d = list[i], id = E.nameOf(d), c = await E.picture(id, E.keep(await E.paintNow(id, d.p, 512)), false, facts.cell); return { total: list.length, n: facts.cell, png: c.toDataURL('image/png') };
    }, [job, i]);
    total = d.total; n = d.n; cells.push(d.png);
  }
  const d = await g.evaluate(async ([cells, n]) => {
    const c = Object.assign(document.createElement('canvas'), { width: n * 8, height: n * Math.ceil(cells.length / 8) }), x = c.getContext('2d');
    for (const [i, u] of cells.entries()) { const im = new Image(); im.src = u; await im.decode(); x.drawImage(im, i % 8 * n, Math.floor(i / 8) * n); }
    return c.toDataURL('image/webp', .86).split(',')[1];
  }, [cells, n]);
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(OUT + job + '.webp', Buffer.from(d, 'base64')); console.log(job, Math.round(d.length * .75 / 1024) + ' KB'); await g.close();
}
process.exit();
