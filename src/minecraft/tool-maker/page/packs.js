// The finished downloads: the resource pack, and the zip of game files for the commercial license.
import { zipSync } from 'fflate'; import { FORMAT } from '../gen/index.js'; import { fitted } from './gen.js'; import { order, still } from './order.js'; import { clean } from './items.js'; import { glb } from './glb.js'; import README from '../shared/README.md';
import { T, J, lines, plain, words, finish, zip as zipped } from '../../pack-files.js';
const NS = 'tools_and_weapons'; export const zip = F => zipped(zipSync, F);
/* the tools' part of a pack. list: [{ key: the game item, item }]. step(i): i tools are done */
export function part({ list }, step = () => { }) {
  const files = {}, names = [];
  list.forEach(({ key, item }, i) => { const it = clean(item); if (!it) throw new Error('not a tool: ' + key); Object.assign(files, { [`assets/minecraft/models/item/${key}.json`]: J({ parent: `${NS}:item/${key}` }) }, fitted(order(it, key)).files); names.push(`${words(key)}: ${plain(it.name) || words(it.t)}`); step(i + 1); });
  return { files, names, max: FORMAT.max, heading: 'It changes how these items look:' };
}
/* the whole pack. format: the pack_format of the Minecraft version it is for. more: the parts other makers' workers made */
export const pack = (o, step) => finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [part(o, step), ...(o.more || [])] });
/* the same tools as .glb models that stand still */
export function models({ list }, step = () => { }) {
  const F = { 'README.md': T(README) }, used = new Set(), names = [];
  list.forEach(({ key, item }, i) => { const it = clean(item); if (!it) throw new Error('not a tool: ' + key); const slug = (it.name || it.t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); let file = slug; for (let n = 2; used.has(file); n++) file = `${slug}-${n}`; used.add(file); const r = glb(fitted(still(it, key)), it.name || words(it.t)); F[`models/${file}.glb`] = r.bytes; names.push(`models/${file}.glb: ${r.size.map(v => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles, ${r.texture.join(' x ')} px texture`); step(i + 1); });
  F['ABOUT-THE-MODELS.txt'] = lines('Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', names, '', 'Each .glb is one mesh with one material, and its texture is inside.', 'Size: meters. One pixel at x8 is 2.5 cm, so a sword is about 1.5 m long.', 'Origin: the middle of the grip, where the hand goes. Up is +Y, the front is +Z.', 'Pixels: turn texture filtering off (Nearest or Point) if your engine makes them blurry.', '',
    'The models stand still. Moving particles, the pulsing glow and swinging cloth or chains are only in the Minecraft pack. The glow is painted on the texture.', '', 'Unreal Engine 5 and Godot 4 open .glb files by themselves. Unity needs its free glTFast package.', '', 'Credit is required: see README.md.');
  return F;
}
