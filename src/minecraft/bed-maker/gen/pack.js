// The files of a resource pack. One pack holds both beds: the painted one for every version from 1.20.1, and the 3D one in a folder that only versions from 1.21.4 on read (an "overlay" in pack.mcmeta).
import { build } from './build.js'; import { flat } from './flat.js'; import { corners, elements, sheet, turned } from './model.js'; import { png } from './png.js'; import { clean } from './spec.js';
/* the sixteen beds of the game */
export const COLORS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'];
/* pack formats: 15 is 1.20.1, 46 is 1.21.4 (the first that draws a bed's block model), 104 is 26.4.1 (the newest one looked at) */
export const FORMAT = { min: 15, solid: 46, max: 104 }, DIR = 'bed_46', OWN = 'bed_maker';
const J = o => new TextEncoder().encode(JSON.stringify(o));
/* how the bed is held: the item is the whole bed in one model, its middle at the middle of the block */
export const DISPLAY = { thirdperson_righthand: { rotation: [30, 340, 0], translation: [0, 1.5, -1], scale: [.21, .21, .21] }, firstperson_righthand: { rotation: [30, 340, 0], translation: [0, 2, 0], scale: [.33, .33, .33] }, gui: { rotation: [30, 335, 0], translation: [0, 1, 0], scale: [.42, .42, .42] }, ground: { rotation: [0, 180, 0], translation: [0, 2, 0], scale: [.25, .25, .25] }, head: { rotation: [0, 0, 0], translation: [0, 10, 0], scale: [1, 1, 1] }, fixed: { rotation: [270, 180, 0], translation: [0, 0, -3], scale: [.46, .46, .46] }, on_shelf: { rotation: [90, 0, 0], translation: [0, 6, 0], scale: [.8, .8, .8] } };
/* in a slot every bed is as big as it fits, with its middle in the middle, however high its headboard or canopy is */
export function gui(M) { const rot = DISPLAY.gui.rotation, lo = [9e9, 9e9], hi = [-9e9, -9e9]; for (const e of M.boxes) for (const p of corners(e)) { let q = [p[0] - 8, p[1] - 8, p[2] - 16]; for (const i of [2, 1, 0]) q = turned(q, { axis: 'xyz'[i], angle: rot[i], origin: [0, 0, 0] }); for (const i of [0, 1]) { lo[i] = Math.min(lo[i], q[i]); hi[i] = Math.max(hi[i], q[i]); } } const s = Math.min(.46, 15 / Math.max(hi[0] - lo[0], hi[1] - lo[1])), r = v => Math.round(v * 1000) / 1000; return { rotation: rot, translation: [r(-(lo[0] + hi[0]) / 2 * s), r(-(lo[1] + hi[1]) / 2 * s), 0], scale: [r(s), r(s), r(s)] }; }
const TURN = { north: 0, east: 90, south: 180, west: 270 };
/* everything one bed is made of: { model, sheet, flat, head, foot, item }: block models as plain objects without their picture's name */
export function make(raw, o = {}) { const it = clean(raw), M = build(it, o), S = sheet(M), tall = it.params.over !== 'none', F = flat(tall ? build(it, { ...o, high: false }) : M); return { it, model: M, sheet: S, flat: F, head: elements(M, 'head', S.S), foot: elements(M, 'foot', S.S, 16), item: elements(M, null, S.S, 8) }; }
/* list: [{ color: one of COLORS, item }]. Gives { files, overlays, names, max } as src/minecraft/pack-files.js takes them. solid: false leaves the 3D bed out */
export function part(list, { solid = true, step = () => { } } = {}) {
  const files = {}, names = [], made = new Map(); let n = 0;
  for (const { color, item } of list) {
    if (!COLORS.includes(color)) throw new Error('no such bed: ' + color); const key = JSON.stringify(clean(item)); let r = made.get(key); if (!r) { r = { ...make(item), id: color }; made.set(key, r); r.flatPng = png(r.flat.px, r.flat.w, r.flat.h, 4, 9); }
    files[`assets/minecraft/textures/entity/bed/${color}.png`] = r.flatPng;
    if (solid) { const A = DIR + '/assets/', own = `${OWN}:block/${r.id}`, tex = { bed: own, particle: own };
      if (r.id === color) { files[`${A}${OWN}/textures/block/${color}.png`] = png(r.sheet.px, r.sheet.S, r.sheet.S, 4, 9); for (const h of ['head', 'foot']) files[`${A}${OWN}/models/block/${color}_${h}.json`] = J({ ambientocclusion: false, textures: tex, elements: r[h] }); files[`${A}${OWN}/models/item/${color}.json`] = J({ gui_light: 'side', textures: tex, display: { ...DISPLAY, gui: gui(r.model) }, elements: r.item }); }
      const variants = {}; for (const [f, y] of Object.entries(TURN)) for (const h of ['foot', 'head']) variants[`facing=${f},part=${h}`] = { model: `${own}_${h}`, ...(y ? { y } : {}) };
      files[`${A}minecraft/blockstates/${color}_bed.json`] = J({ variants }); files[`${A}minecraft/items/${color}_bed.json`] = J({ model: { type: 'minecraft:model', model: `${OWN}:item/${r.id}` } }); }
    names.push(`${color[0].toUpperCase() + color.slice(1).replace('_', ' ')} bed: ${item.name || 'My bed'}`); step(++n);
  }
  return { files, overlays: solid ? [{ directory: DIR, formats: [FORMAT.solid, FORMAT.max], min_format: FORMAT.solid, max_format: FORMAT.max }] : [], names, max: FORMAT.max, heading: 'What it changes:' };
}
/* a whole pack by itself, not zipped */
export function pack(list, { title = 'My beds', solid } = {}) { const p = part(list, { solid }); return { 'pack.mcmeta': J({ pack: { description: title + '. Not an official Minecraft product.', pack_format: FORMAT.min, supported_formats: [FORMAT.min, FORMAT.max], min_format: FORMAT.min, max_format: FORMAT.max }, ...(p.overlays.length ? { overlays: { entries: p.overlays } } : {}) }), ...p.files }; }
