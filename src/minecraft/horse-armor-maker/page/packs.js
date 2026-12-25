// The horse armor's part of a resource pack, and the whole pack when it holds nothing else. The files are the generator's own (A.files).
import { zipSync } from 'fflate'; import A from '../gen/horse-armor.js'; import S from '../gen/shared/horse-shape.js'; import { NAME, SLOTS, clean, nameOf } from './items.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
export const MIN = 15, MAX = 104, zip = F => zipped(zipSync, F);
/* One pack for every version from 1.20.1 on: up to 1.21.1 the game reads entity/horse/armor/, after that entity/equipment/horse_body/. From 1.21.11 (format 75) leather is made of two pictures: those are in a folder of their own, which only that version and later ones read */
const ERAS = [['1.20.1', ''], ['1.21.2', ''], ['1.21.11', 'horse_75/']];
/* list: [{ key, item }]. step(i): i things are done */
export function part({ list }, step = () => { }) {
  const files = {}, names = []; let late = false, i = 0; if (!list.length) throw new Error('nothing to make');
  for (const { key, item } of list) {
    const it = clean(item); if (!it || !SLOTS.includes(key)) throw new Error('not a horse armor: ' + key); const { code, size } = it.params;
    for (const [era, dir] of ERAS) { if (dir && key !== 'leather') continue; for (const f of A.files({ [key]: code }, size, era)) files[dir + f.path] = f.data; if (dir) late = true; }
    names.push(`${NAME[key]} horse armor: ${plain(nameOf(it))} (${code})`); step(++i);
  }
  return { files, names, max: MAX, overlays: late ? [{ directory: 'horse_75', formats: [75, MAX], min_format: 75, max_format: MAX }] : [], heading: 'What it changes:' };
}
/* a horse in it on a square that is see-through: for My pack, and for the pack's own icon */
export const picture = (key, it, n = 96) => { const { code, size } = clean(it).params, Q = 2, r = S.render([S.plain(), ...A.layers(A.make({ code, size, slot: key === 'leather' ? 'leather' : 'iron' }), null, 'new')], { width: n * Q, height: n * Q, yaw: 52, pitch: 14, soft: .35, scale: n * Q / 41, x: 0, y: n * Q * .015 }), d = new Uint8ClampedArray(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let c = [0, 0, 0], a = 0; for (const o of [0, 1, n * Q, n * Q + 1]) { const p = ((y * Q * n * Q) + x * Q + o) * 4; if (r.data[p + 3]) { a++; for (const k of [0, 1, 2]) c[k] += r.data[p + k]; } } if (a) d.set([c[0] / a, c[1] / a, c[2] / a, 255 * a / 4], (y * n + x) * 4); } return { width: n, height: n, data: d }; };
export function pack(o, step) { const p = part(o, step), more = o.more || [], own = o.list.find(x => x.key !== 'leather') || o.list[0]; if (!more.length) p.files['pack.png'] = S.png(picture(own.key, own.item, 128)); return finish({ name: o.name, format: o.format || MIN, version: o.version || '1.20.1', parts: [...more, p] }); }
