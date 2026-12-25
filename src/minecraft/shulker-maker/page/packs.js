// The shulker boxes' part of a resource pack, and the whole pack when it holds nothing else. The pictures are gen/index.js's: 34 of them, two for each of the seventeen boxes.
import { zipSync } from 'fflate'; import { FORMAT, allFiles, makeAll } from '../gen/index.js'; import { png } from '../gen/png.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
import { ALL, KEY, clean, dyeName, nameOf, toMake, worn } from './items.js'; import { icon } from './work.js';
export { FORMAT }; export const zip = F => zipped(zipSync, F);
/* for My pack and the pack's own icon */
export const picture = (it, S = 96) => { const c = clean(it), k = c.params.own.none ? 'none' : ALL.find(k => !c.params.own[k]) || 'none'; return icon(worn(c, k), k === 'none' ? null : k, S, 3); };
const called = d => plain(nameOf(d)) || 'My own';
/* list: [{ key, item }]. step(i): i things are done */
export function part({ list }, step = () => { }) {
  if (list.length !== 1 || list[0].key !== KEY) throw new Error('a pack holds one set of shulker boxes'); const it = clean(list[0].item); if (!it) throw new Error('not shulker boxes');
  const { density, own } = it.params, only = Object.keys(own), files = allFiles(makeAll(toMake(worn({ ...it, params: { ...it.params, own: {} } }, 'none'), density), Object.fromEntries(only.map(k => [k, toMake(own[k], density)])))); step(1);
  return { files, max: FORMAT.max, heading: 'What it changes:', names: [...(only.length < ALL.length ? [`${only.length ? 'The other shulker boxes' : 'Shulker boxes'}: ${called({ ...it.params, name: it.name })}`] : []), ...ALL.filter(k => own[k]).map(k => `${dyeName(k)} shulker box: ${called(own[k])}`), 'Shulkers in the End wear the undyed box too'] };
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) { const q = picture(o.list[0].item, 128); p.files['pack.png'] = png(q.px, q.w, q.h, 4, 9); } return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
