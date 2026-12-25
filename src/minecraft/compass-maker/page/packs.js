// The part of a resource pack that compasses and clocks are, and the whole pack when it holds nothing else. The files are gen/index.js's.
import { zipSync } from 'fflate'; import { FORMAT as OURS, builder, itemFiles, make, sheet } from '../gen/index.js'; import { png } from '../gen/png.js'; import { X, draw, place, quads } from '../gen/view.js';
import { SIDES, clean, nameOf, toMake } from './items.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
/* right from 1.20.1 on. max: the newest version whose files the generator's chat read, as in the other makers */
export const FORMAT = { min: OURS.min, max: 104 }, zip = F => zipped(zipSync, F);
export const SHOW = { compass: 3, clock: 5 };   // the step that small pictures show: a compass that points a little to the right, a clock in the afternoon
/* one step of it: its builder, its picture and its faces */
export const one = (b, i = SHOW[b.K.item]) => { const { S, px, models } = sheet([b.step(i)]); return { S, px, Q: quads(models[0], { S, px }) }; };
/* the picture in the inventory, on a square that is see-through: for My pack, and for the pack's own icon */
export function picture(it, W = 96) { const m = toMake(clean(it)), b = builder(m.what, m); return draw(W, W, [{ quads: one(b).Q.map(q => ({ ...q, glow: 0 })), m: place(b.display().gui) }], { view: X.id(), ortho: 1.04 }, { ss: 3, light: 'front' }); }
const WORD = { compass: 'Compass', recovery_compass: 'Recovery compass', clock: 'Clock' };
/* list: [{ key, item }], at most one compass and one clock. step(i): i things are done */
export function part({ list }, step = () => { }) {
  if (!list.length || new Set(list.map(x => x.key)).size !== list.length) throw new Error('a pack holds one compass and one clock'); const files = {}, names = [];
  list.forEach(({ key, item }, i) => {
    const it = clean(item); if (!it || it.t !== key || !SIDES.includes(key)) throw new Error('not a compass or a clock'); const m = toMake(it), r = make(m.what, m);
    for (const id of it.params.recovery ? [key, 'recovery_compass'] : [key]) { Object.assign(files, itemFiles(r, id)); names.push(`${WORD[id]}: ${plain(nameOf(it)) || 'My own'}`); } step(i + 1);
  });
  return { files, names, max: FORMAT.max, heading: 'What it changes:' };
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(picture(o.list[0].item, 128), 128, 128, 4); return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
