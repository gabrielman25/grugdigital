// The shield's part of a resource pack, the whole pack when it holds nothing else, and the game file of its custom shape for the commercial license.
import { unzipSync, zipSync } from 'fflate'; import { model } from '../gen/model.js'; import README from '../../tool-maker/shared/README.md'; import { make, picture as front, PLACES } from '../gen/index.js'; import { FORMAT } from '../gen/index.js'; import { png } from '../gen/png.js'; import { clean, toMake, KEY } from './items.js'; import { T, finish, lines, plain, zip as zipped } from '../../pack-files.js';
export const zip = F => zipped(zipSync, F);
/* a small square picture of the front, see-through round it: for My pack, and for the pack's own icon. px: S x S x 4 */
export function picture(item, S = 96) {
  const f = front(toMake(item)), k = S * .94 / f.h, w = f.w * k, x0 = (S - w) / 2, y0 = S * .03, px = new Uint8Array(S * S * 4), n = 4;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let r = 0, g = 0, b = 0, a = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = Math.floor((x + (i + .5) / n - x0) / k), v = Math.floor((y + (j + .5) / n - y0) / k); if (u < 0 || v < 0 || u >= f.w || v >= f.h) continue; const q = (v * f.w + u) * 4; r += f.px[q]; g += f.px[q + 1]; b += f.px[q + 2]; a++; } if (a) px.set([r / a, g / a, b / a, a / (n * n) * 255], (y * S + x) * 4); }
  return px;
}
/* list: [{ key, item }]. step(i): i things are done. The two pictures go to both places the game has looked for them (gen/index.js) */
export function part({ list }, step = () => { }) {
  if (list.length !== 1 || list[0].key !== KEY) throw new Error('a pack holds one shield'); const it = clean(list[0].item); if (!it) throw new Error('not a shield');
  const r = make(toMake(it)); step(1); return { files: { ...r.files }, names: [`Shield: ${plain(it.name) || 'My shield'}`], max: FORMAT.max, heading: 'What it changes:' };
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(picture(clean(o.list[0].item), 128), 128, 128, 4, 9); return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
/* the shield in its custom shape, as a .glb: a body of our own, with nothing of the game's model in it. more: [{ zip }], the game files the tools' worker made, which this one joins */
export function models({ list, more = [] }, step = () => { }) {
  const it = clean(list[0]?.item); if (list.length !== 1 || !it) throw new Error('not a shield'); const F = Object.assign({}, ...more.map(m => unzipSync(m.zip))), was = F['ABOUT-THE-MODELS.txt'], name = plain(it.name) || 'My shield', slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'shield', r = model(toMake(it), name);
  let file = slug; for (let n = 2; F[`models/${file}.glb`]; n++) file = `${slug}-${n}`; F[`models/${file}.glb`] = r.bytes; step(1);
  const line = `models/${file}.glb: ${r.size.map(v => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles, ${r.texture.join(' x ')} px texture`, hold = 'The shield\'s origin is the middle of its handle, for the left hand.';
  F['README.md'] = T(README); F['ABOUT-THE-MODELS.txt'] = was ? lines(new TextDecoder().decode(was).trimEnd().split('\r\n'), '', line, hold) : lines('Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', line, '', 'The .glb is one mesh with one material, and its texture is inside. It has a shape of its own, not the shape of the shield in Minecraft.', 'Size: meters. One pixel at x8 is 2.5 cm.', hold + ' Up is +Y, the front is +Z.', 'Pixels: turn texture filtering off (Nearest or Point) if your engine makes them blurry.', '', 'Unreal Engine 5 and Godot 4 open .glb files by themselves. Unity needs its free glTFast package.', '', 'Credit is required: see README.md.');
  return F;
}
export { PLACES };
