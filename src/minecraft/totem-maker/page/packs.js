// The totem's part of a resource pack, the whole pack when it holds nothing else, and the totem as a game file for the commercial license. The files of the pack are gen/index.js's.
import { unzipSync, zipSync } from 'fflate'; import { FORMAT, build, make } from '../gen/index.js'; import { picture as slot } from '../gen/pack.js'; import { png } from '../gen/png.js'; import README from '../../tool-maker/shared/README.md';
import { KEY, clean, nameOf, toMake } from './items.js'; import { decode } from './skins.js'; import { sample } from './people.js'; import { glb } from './glb.js'; import { T, finish, lines, plain, zip as zipped } from '../../pack-files.js';
export { FORMAT }; export const zip = F => zipped(zipSync, F);
/* the character of a totem: the copy it carries, or a sample */
export const skinOf = it => it.skin ? decode(it.skin) || sample('ash') : sample(it.params.who);
const one = list => { if (list.length !== 1 || list[0].key !== KEY) throw new Error('a pack holds one totem'); const it = clean(list[0].item); if (!it) throw new Error('not a totem'); return it; };
/* the picture in the inventory, on a square that is see-through: for My pack, and for the pack's own icon */
export const picture = (item, S = 96) => { const it = clean(item); return slot(build({ skin: skinOf(it), ...toMake(it.params) }), S); };
/* list: [{ key, item }]. step(i): i things are done */
export function part({ list }, step = () => { }) { const it = one(list), r = make({ skin: skinOf(it), ...toMake(it.params) }); step(1); return { files: r.files, names: [`Totem of undying: ${plain(nameOf(it)) || 'My own'}`], max: FORMAT.max, heading: 'What it changes:' }; }
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(picture(o.list[0].item, 128), 128, 128, 4, 9); return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
/* the totem as a .glb: boxes of our own, with nothing of the game's in it. more: [{ zip }], the game files other makers' workers made, which this one joins */
export function models({ list, more = [] }, step = () => { }) {
  const it = one(list), F = Object.assign({}, ...more.map(m => unzipSync(m.zip))), was = F['ABOUT-THE-MODELS.txt'], name = plain(nameOf(it)) || 'My totem', slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'totem', r = glb(build({ skin: skinOf(it), ...toMake(it.params) }), name);
  let file = slug; for (let n = 2; F[`models/${file}.glb`]; n++) file = `${slug}-${n}`; F[`models/${file}.glb`] = r.bytes; step(1);
  const line = [`models/${file}.glb: ${r.size.map(v => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles, ${r.texture.join(' x ')} px texture`, 'The totem\'s origin is under the middle of its foot, so it stands on a floor.' + (r.soft ? ' It has two materials: the second one is for its see-through parts.' : ''), ...(it.skin ? ['The character is the one you brought. If its clothes or skin are somebody else\'s work, you need their permission to sell it.'] : [])];
  F['README.md'] = T(README); F['ABOUT-THE-MODELS.txt'] = was ? lines(new TextDecoder().decode(was).trimEnd().split('\r\n'), '', line) : lines('Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', line, '', 'The .glb is one mesh, and its texture is inside.', 'Size: meters. One pixel at x8 is 2.5 cm. Up is +Y, the front is +Z.', 'Pixels: turn texture filtering off (Nearest or Point) if your engine makes them blurry.', '', 'Unreal Engine 5 and Godot 4 open .glb files by themselves. Unity needs its free glTFast package.', '', 'Credit is required: see README.md.');
  return F;
}
