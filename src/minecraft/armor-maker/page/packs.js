// The armor's and the trims' part of a resource pack, and the whole pack when it holds nothing else. The files are gen/pack.js's.
import { zipSync } from 'fflate'; import { armorPart, iconOf, plainIcon, SLOTS, GAME_TRIMS, FORMAT, make, makeTrim, paintTrim, calmFor } from '../gen/index.js'; import { png } from '../gen/png.js'; import { clean, toMake, trimOf, nameOf } from './items.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
export { FORMAT }; export const zip = F => zipped(zipSync, F);
/* one picture over the other: an armor and its trim. The finer one decides how fine */
const fine = (S, w) => { if (S.w >= w) return S; const k = w / S.w, o = { w, h: S.h * k, px: new Uint8Array(w * S.h * k * 4) }; for (let y = 0; y < o.h; y++) for (let x = 0; x < w; x++) { const i = ((y / k | 0) * S.w + (x / k | 0)) * 4; o.px.set(S.px.subarray(i, i + 4), (y * w + x) * 4); } return o; };
const over = (a, b) => { const w = Math.max(a.w, b.w), A = fine(a, w), B = fine(b, w), px = A.px.slice(); for (let i = 0; i < px.length; i += 4) if (B.px[i + 3]) px.set(B.px.subarray(i, i + 4), i); return { w, h: A.h, px }; };
/* the two pictures that somebody wears. armor: an item, or nothing for a calm one that lets the trim show. trim: an item, color: what it is made of */
export function worn({ armor, trim, color }, pieces) { const r = make(armor ? toMake(clean(armor)) : calmFor(color, trim.params.density), pieces && { pieces }); if (!trim) return { outer: r.outer, inner: r.inner }; const t = paintTrim(makeTrim(toMake(clean(trim))), color); return { outer: over(r.outer, t.outer), inner: over(r.inner, t.inner) }; }
/* a trim on a chest, small */
export function chip(trim, color = 'gold') { const { outer: S } = worn({ trim, color }), d = S.w / 64, w = 8 * d, h = 12 * d, px = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) px.set(S.px.subarray(((20 * d + y) * S.w + 20 * d) * 4, ((20 * d + y) * S.w + 28 * d) * 4), y * w * 4); return { w, h, px }; }
/* the picture in the inventory, or our plain stand-in for a piece that nobody has replaced */
export const icon = (key, it) => trimOf(key) ? it ? chip(it) : null : it ? iconOf(toMake(clean(it)), SLOTS[key].piece) : plainIcon(key);
/* the same on a square, for My pack and the pack's own picture: hard pixels, as big as they fit */
export function picture(key, it, S = 96) { const p = icon(key, it), k = Math.floor(S / Math.max(p.w, p.h)) || 1, x0 = (S - p.w * k) >> 1, y0 = (S - p.h * k) >> 1, px = new Uint8Array(S * S * 4); for (let y = 0; y < p.h * k; y++) for (let x = 0; x < p.w * k; x++) { const i = ((y / k | 0) * p.w + (x / k | 0)) * 4; px.set(p.px.subarray(i, i + 4), ((y + y0) * S + x + x0) * 4); } return px; }
/* list: [{ key, item }]. step(i): i things are done. In the pack's README a trim also says which smithing template it is, or nobody could find it in the game */
export function part({ list }, step = () => { }) {
  const picks = {}, trims = {}, names = []; for (const { key, item } of list) { const it = clean(item), t = trimOf(key); if (!it || it.t !== (t ? 'trim' : 'armor') || !t && !Object.hasOwn(SLOTS, key)) throw new Error('not for this maker: ' + key); (t ? trims : picks)[t ? t.id : key] = toMake(it);
    names.push(`${t ? `${t.name} (${t.id[0].toUpperCase() + t.id.slice(1)} Armor Trim)` : SLOTS[key].name}: ${plain(nameOf(it)) || 'My armor'}`); }
  if (!names.length) throw new Error('nothing to make'); const r = armorPart(picks, trims); step(list.length); return { files: r.files, overlays: r.overlays, names, max: FORMAT.max, heading: 'What it changes:' };
}
export function pack(o, step) { const p = part(o, step), more = o.more || []; if (!more.length) p.files['pack.png'] = png(picture(o.list[0].key, o.list[0].item, 128), 128, 128, 4, 9); return finish({ name: o.name, format: o.format || FORMAT.min, version: o.version || '1.20.1', parts: [...more, p] }); }
