// The headpiece's part of a resource pack, the whole pack when it holds nothing else, and the headpiece as a game file. The files of the pack are gen/index.js's.
import { unzipSync, zipSync } from 'fflate'; import { FORMAT, build, clear, glb, make, swap } from '../gen/index.js'; import { png } from '../gen/png.js'; import { X, draw, place, quads } from '../gen/view.js'; import README from '../../tool-maker/shared/README.md';
import { KEY, clean, nameOf, toMake } from './items.js'; import { T, finish, lines, plain, zip as zipped } from '../../pack-files.js';
export { FORMAT }; export const zip = F => zipped(zipSync, F);
/* the model alone, without its files. rough: no shadows, or only quick ones */
export const model = (it, { finish = true, only } = {}) => { const m = toMake(it); return build(m.params, { seed: m.seed, density: m.density, finish, only }); }, QUICK = { shadow: { rays: 24 } }, BARE = { shadow: { on: false } };
export const first = r => Object.fromEntries(r.sheets.map(s => [s.key, { S: s.S, px: s.px.subarray(0, s.S * s.S * 4) }]));
/* the picture in the inventory, on a square that is see-through: for My pack, and for the pack's own icon */
export function picture(it, S = 96) { const r = model(clean(it), { finish: QUICK, only: 'gui' }); return draw(S, S, [{ quads: quads(r.model, first(r)), m: place(r.model.display.gui) }], { view: X.id(), ortho: 1.02 }, { ss: 2, light: 'front' }); }
/* list: [{ key, item }]. step(i): i things are done. It takes the helmet's place on the head: a pack may hold a painted helmet too, and players wear one or the other */
export function part({ list }, step = () => { }) {
  if (list.length !== 1 || list[0].key !== KEY) throw new Error('a pack holds one headpiece'); const it = clean(list[0].item); if (!it) throw new Error('not a headpiece');
  const r = make(toMake(it)); step(1); return { files: { ...swap(r.id), ...clear(), ...r.files }, names: [`Carved pumpkin: ${plain(nameOf(it)) || 'My headpiece'}. Wear a carved pumpkin to put it on, in the place of a helmet`], max: FORMAT.max, heading: 'What it changes:' };
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(picture(o.list[0].item, 128), 128, 128, 4, 9); return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
/* the headpiece as a .glb, for the commercial license: a shape of our own. NOT ON SALE: the site asks for it once 'headpieces' is in GAME_FILES.makers (static/pack-shack/data.js), which is the owner's call.
   more: [{ zip }], the game files another maker's worker made, which this one joins */
export function models({ list, more = [] }, step = () => { }) {
  const it = clean(list[0]?.item); if (list.length !== 1 || !it) throw new Error('not a headpiece'); const F = Object.assign({}, ...more.map(m => unzipSync(m.zip))), was = F['ABOUT-THE-MODELS.txt'], name = plain(nameOf(it)) || 'My headpiece', slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'headpiece', r = glb(make(toMake(it)), name);
  let file = slug; for (let n = 2; F[`models/${file}.glb`]; n++) file = `${slug}-${n}`; F[`models/${file}.glb`] = r.bytes; step(1);
  const line = `models/${file}.glb: ${r.size.map(v => v.toFixed(2)).join(' x ')} m, ${r.triangles} triangles, ${r.texture.join(' x ')} px texture`, hold = 'Its origin is under the head, where a head turns on its neck. The head it fits is 0.4 m wide.';
  F['README.md'] = T(README); F['ABOUT-THE-MODELS.txt'] = was ? lines(new TextDecoder().decode(was).trimEnd().split('\r\n'), '', line, hold) : lines('Made with Pack Shack by Grug Digital (grugdigital.com/pack-shack)', '', line, '', 'The .glb is one mesh with one material, and its texture is inside.', 'Size: meters. ' + hold + ' Up is +Y, the front is +Z.', 'Pixels: turn texture filtering off (Nearest or Point) if your engine makes them blurry.', '', 'Unreal Engine 5 and Godot 4 open .glb files by themselves. Unity needs its free glTFast package.', '', 'Credit is required: see README.md.');
  return F;
}
