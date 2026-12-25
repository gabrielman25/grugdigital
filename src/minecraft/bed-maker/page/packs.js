// The beds' part of a resource pack, and the whole pack when it holds nothing else. The files are the generator's own: a painted bed for every version from 1.20.1 on, and a 3D one in the folder bed_46, which only 1.21.4 and later read.
import { zipSync } from 'fflate'; import { FORMAT, part as beds } from '../gen/index.js'; import { png } from '../gen/png.js'; import { ORDER, clean, nameOf } from './items.js'; import { still } from './still.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
export const MIN = FORMAT.min, MAX = FORMAT.max, zip = F => zipped(zipSync, F);
/* list: [{ key, item }]. step(i): i things are done */
export function part({ list }, step = () => { }) {
  if (!list.length) throw new Error('nothing to make');
  return beds(list.map(({ key, item }) => { const it = clean(item); if (!it || !ORDER.includes(key)) throw new Error('not a bed: ' + key); return { color: key, item: { ...it, name: plain(nameOf(it)) } }; }), { step });
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(new Uint8Array(still(clean(o.list[0].item), 128, 128).px.buffer), 128, 128, 4, 9); return finish({ name: o.name, format: o.format || MIN, version: o.version || '1.20.1', parts: [...more, p] }); }
