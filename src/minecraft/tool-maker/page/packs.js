// The finished downloads: the resource pack, and the zip of game files for the commercial license.
import { zipSync } from 'fflate'; import { FORMAT } from '../gen/index.js'; import { fitted } from './gen.js'; import { order, still } from './order.js'; import { clean } from './items.js'; import { glb } from './glb.js'; import README from '../shared/README.md';
const T = s => new TextEncoder().encode(s), J = o => T(JSON.stringify(o, null, 2) + '\n'), lines = (...l) => T(l.flat().join('\r\n') + '\r\n'), NS = 'tools_and_weapons';
export const zip = F => zipSync(Object.fromEntries(Object.entries(F).sort(([a], [b]) => a < b ? -1 : 1).map(([k, v]) => [k, [v, { mtime: new Date(2026, 0, 1), level: /\.(png|glb)$/.test(k) ? 6 : 9 }]])));
const plain = s => String(s || '').replace(/[^\x20-\x7e]/g, '').trim(), words = k => { const s = k.replace(/_/g, ' '); return s[0].toUpperCase() + s.slice(1); };
/* list: [{ key: the game item, item }]. format: the pack_format of the Minecraft version the pack is for. step(i): i tools are done */
export function pack({ list, name, format = FORMAT.min, version = '1.20.1' }, step = () => { }) {
  const title = plain(name) || 'My pack', F = { 'pack.mcmeta': J({ pack: { description: `${title}. Not an official Minecraft product.`, pack_format: format, supported_formats: [format, FORMAT.max], min_format: format, max_format: FORMAT.max } }) }, names = [];
  list.forEach(({ key, item }, i) => { const it = clean(item); if (!it) throw new Error('not a tool: ' + key); Object.assign(F, { [`assets/minecraft/models/item/${key}.json`]: J({ parent: `${NS}:item/${key}` }) }, fitted(order(it, key)).files); names.push(`${words(key)}: ${plain(it.name) || words(it.t)}`); step(i + 1); });
  F['README.txt'] = lines(title, 'Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', 'NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.', '', `For Minecraft Java Edition ${version}. Put this zip in the resourcepacks folder and turn it on in Options, Resource Packs.`, '', 'It changes how these items look:', names, '', 'Personal license: for playing and videos. Not for selling, or for use in other games.');
  return F;
}
/* the same tools as .glb models that stand still */
export function models({ list }, step = () => { }) {
  const F = { 'README.md': T(README) }, used = new Set(), names = [];
  list.forEach(({ key, item }, i) => { const it = clean(item); if (!it) throw new Error('not a tool: ' + key); const slug = (it.name || it.t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); let file = slug; for (let n = 2; used.has(file); n++) file = `${slug}-${n}`; used.add(file); const r = glb(fitted(still(it, key)), it.name || words(it.t)); F[`models/${file}.glb`] = r.bytes; names.push(`models/${file}.glb: ${r.size.map(v => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles, ${r.texture.join(' x ')} px texture`); step(i + 1); });
  F['ABOUT-THE-MODELS.txt'] = lines('Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', names, '', 'Each .glb is one mesh with one material, and its texture is inside.', 'Size: meters. One pixel at x8 is 2.5 cm, so a sword is about 1.5 m long.', 'Origin: the middle of the grip, where the hand goes. Up is +Y, the front is +Z.', 'Pixels: turn texture filtering off (Nearest or Point) if your engine makes them blurry.', '',
    'The models stand still. Moving particles, the pulsing glow and swinging cloth or chains are only in the Minecraft pack. The glow is painted on the texture.', '', 'Unreal Engine 5 and Godot 4 open .glb files by themselves. Unity needs its free glTFast package.', '', 'Credit is required: see README.md.');
  return F;
}
