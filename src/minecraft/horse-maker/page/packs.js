// The horses' part of a resource pack, and the whole pack when it holds nothing else. The files are the generator's own (HorsePack.files), without the papers of its own pack: ../../pack-files.js writes those.
import { zipSync } from 'fflate'; import HP from '../gen/src/horse-pack.js'; import S from '../gen/shared/horse-shape.js'; import { KEYS, clean, nameOf, shows, spec } from './items.js'; import { finish, plain, zip as zipped } from '../../pack-files.js'; import { shot } from './work.js';
export const MIN = 15, MAX = 104, zip = F => zipped(zipSync, F);   // the same places in every version from 1.20 on, so there are no folders for some versions only
/* list: [{ key, item }]. step(i): i things are done */
export function part({ list }, step = () => { }) {
  const L = list.map(({ key, item }) => { const it = clean(item); if (!it || !KEYS.includes(key)) throw new Error('not a horse: ' + key); return { key, it }; }).sort((a, b) => a.key < b.key ? -1 : 1); if (!L.length) throw new Error('nothing to make');
  const { size, foals, donkeys } = L[0].it.params, made = HP.files({ horses: L.map(x => spec(x.it.params.code)), size, foals, donkeys }), files = {}, same = new Map(); for (const k of ['pack.mcmeta', 'pack.png', 'README.txt']) delete made[k];
  for (const [k, T] of Object.entries(made)) { if (!same.has(T)) same.set(T, S.png(T)); files[k] = same.get(T); } step(L.length);
  return { files, max: MAX, heading: 'What it changes:', names: [...L.map(({ it }, i) => { const on = shows(i, L.length); return `${on[0].toUpperCase() + on.slice(1)}: ${plain(nameOf(it))} (${it.params.code})`; }), 'The saddle, in the colors of the first horse', ...(donkeys ? ['Donkeys and mules'] : []), ...(foals ? ['Foals, with pictures of their own from 26.1 on'] : [])] };
}
/* the horse on a square that is see-through: for My pack, and for the pack's own icon */
export const picture = (it, n = 96) => { const { code, size } = clean(it).params; return shot({ what: { code, size }, view: { width: n, height: n, yaw: 52, pitch: 14 } }); };
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = S.png(picture(o.list.slice().sort((a, b) => a.key < b.key ? -1 : 1)[0].item, 128)); return finish({ name: o.name, format: o.format || MIN, version: o.version || '1.20.1', parts: [...more, p] }); }
