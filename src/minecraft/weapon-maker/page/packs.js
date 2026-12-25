// The guns', bows' and crossbows' part of a resource pack, and the whole pack when it holds nothing else. The files are gen/index.js's.
import { zipSync } from 'fflate'; import { ARROW, FORMAT, build, make, swap } from '../gen/index.js'; import { png } from '../gen/png.js'; import { X, draw, place, quads } from '../gen/view.js';
import { KEYS, clean, nameOf, toMake } from './items.js'; import { ITEMS } from './said.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
export { FORMAT }; export const zip = F => zipped(zipSync, F);
export const pictures = r => Object.fromEntries(r.sheets.map(s => [s.key, { S: s.S, px: s.px.subarray(0, s.S * s.S * 4) }]));
/* the picture in the inventory, on a square that is see-through: for My pack, and for the pack's own icon */
export function picture(it, S = 96) { const m = toMake(clean(it)), r = build(m.params, { seed: m.seed, density: m.density, finish: { shadow: { rays: 24 } } }); return draw(S, S, [{ quads: quads(r.model, pictures(r)).map(q => ({ ...q, glow: 0 })), m: place(r.model.display.gui) }], { view: X.id(), ortho: 1.04 }, { ss: 3, light: 'front' }); }
/* list: [{ key, item }], one for the bow, one for the crossbow, or both. step(i): i of them are done */
export function part({ list }, step = () => { }) {
  const files = {}, names = [], done = new Set(); let shot = null; if (!list.length) throw new Error('nothing to make');
  for (const { key, item } of [...list].sort((a, b) => KEYS.indexOf(a.key) - KEYS.indexOf(b.key))) {
    const it = KEYS.includes(key) && clean(item, key); if (!it) throw new Error('not a weapon'); if (done.has(key)) throw new Error('a pack holds one for each'); done.add(key);
    const r = make(toMake(it)), name = plain(nameOf(it)) || 'My own'; Object.assign(files, swap(r), r.files); names.push(`${ITEMS[key]}: ${name}`); if (it.params.arrow && r.shot && !shot) shot = { r, name }; step(done.size);
  }
  if (shot) { const s = shot.r.shot; files[ARROW] = png(s.px, s.S, s.S, 4, 9); names.push(`Arrows in flight, those of skeletons too: from ${shot.name}`); }
  return { files, names, max: FORMAT.max, heading: 'What it changes:' };
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(picture(o.list[0].item, 128), 128, 128, 4, 9); return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
