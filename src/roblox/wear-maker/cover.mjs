// The two wide pictures (home page, menu, directory, share cards): static/grug/experimental/roblox-3d-<shirt|pants>-maker.webp, 1840 x 552.
//   cd src/roblox/wear-maker && node cover.mjs shirt pants
import fs from 'fs'; import { open, ROOT } from './browser.mjs';
const { b, HOME } = await open(), D = {
  shirt: { bg: '#FFC4DF', list: ['knight', 'gown', ['VarsityJacket', {}], 'robe'] },
  pants: { bg: '#A9ECE2', list: ['greaves', 'pleats', ['Jeans', { pics: [{ img: 'patch-star', spots: ['legL'], kind: 'patch', size: .7, dy: 0 }] }], 'bells'] } };
for (const kind of process.argv.slice(2)) {
  const g = await b.newPage(); await g.goto(HOME + '/404.html');
  const d = await g.evaluate(async ({ bg, list, kind }) => {
    const E = await import('/static/wear/engine.js'), RC = await import('/static/wear/recipes.js'), c = E.canvas(1840, 552), x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 1840, 552);
    for (const [i, it] of list.entries()) { const d = typeof it === 'string' ? RC.start(kind, it) : { name: it[0], p: { ...E.Kit3D.garment(it[0]).base, ...it[1] } }, n = E.nameOf(d), m = E.keep(await E.paintNow(n, d.p, 1024)), s = await E.picture(n, m, false, 470); x.drawImage(s, 460 * i - 5, 41); }
    return c.toDataURL('image/webp', .9).split(',')[1];
  }, { ...D[kind], kind });
  fs.writeFileSync(`${ROOT}/static/grug/experimental/roblox-3d-${kind}-maker.webp`, Buffer.from(d, 'base64')); console.log(kind, Math.round(d.length * .75 / 1024) + ' KB'); await g.close();
}
process.exit();
