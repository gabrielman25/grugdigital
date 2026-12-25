// The paintings' part of a resource pack, and the whole pack when it holds nothing else.
import { zipSync } from 'fflate'; import { painting, focus } from '../gen/picture.js'; import { back } from '../gen/back.js'; import { CANVASES } from '../gen/canvases.js'; import { png } from '../../shield-maker/gen/png.js'; import { clean, cleanBack, isCanvas } from './items.js'; import { get } from './store.js'; import { pixels } from './photo.js'; import { finish, plain, zip as zipped } from '../../pack-files.js';
export const zip = F => zipped(zipSync, F), PLACE = 'assets/minecraft/textures/painting/', ART = '/static/pack-shack/paintings/art/';   // the same place in every version since 1.14
const three = px => { const o = new Uint8Array(px.length / 4 * 3); for (let i = 0, j = 0; i < px.length; i += 4) { o[j++] = px[i]; o[j++] = px[i + 1]; o[j++] = px[i + 2]; } return o; };
/* the picture behind a pic: { w, h, px }, or null when it is gone from this browser */
export async function source(pic) { if (pic.startsWith('own:')) { const p = await get(pic.slice(4)); return p && pixels(new Blob([p.bytes], { type: p.type })); } const r = await fetch(ART + pic.slice(4) + '.webp'); if (!r.ok) throw new Error('art ' + r.status); return pixels(await r.blob()); }
export function draw(it, src, id, made) { const { density: R, at, kind, ...p } = it.params, [W, H] = CANVASES[id]; return painting(src, W, H, R, { ...p, kind, made, at: at || focus(kind, W, H, R) }); }
/* list: [{ key: the game's painting, item }]. step(i): i things are done */
export async function part({ list }, step = () => { }, from = source) {
  const files = {}, names = [], seen = new Map(); let i = 0, gone = 0, first = null;
  for (const { key, item } of list) {
    if (key === 'back') { const b = cleanBack(item); if (!b) throw new Error('not a back'); files[PLACE + 'back.png'] = png(three(back(b.params)), 16, 16, 3, 9); names.push('Back and sides of every painting'); step(++i); continue; }
    const it = clean(item); if (!it || !isCanvas(key)) throw new Error('not a painting: ' + key); const p = it.params.pic; if (!seen.has(p)) seen.set(p, await from(p)); const src = seen.get(p), [W, H, name] = CANVASES[key];
    if (!src) { gone++; names.push(`${name} painting: left out, its picture is no longer in this browser`); step(++i); continue; }
    const r = draw(it, src, key); files[PLACE + key + '.png'] = png(three(r.px), r.w, r.h, 3, 9); first ||= r; names.push(`${name} painting (${W} x ${H}): ${plain(it.name) || 'My painting'}`); step(++i);
  }
  if (gone && !first) throw new Error('the pictures are gone'); return { files, names, max: 104, heading: 'What it changes:', first };
}
/* the pack's own picture: the first painting, in a square */
function icon(r) { const S = 128, k = Math.max(r.w, r.h) / S, px = new Uint8Array(S * S * 4), x0 = (S - r.w / k) / 2, y0 = (S - r.h / k) / 2; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = Math.floor((x - x0) * k), v = Math.floor((y - y0) * k); if (u < 0 || v < 0 || u >= r.w || v >= r.h) continue; px.set(r.px.subarray((v * r.w + u) * 4, (v * r.w + u) * 4 + 4), (y * S + x) * 4); } return png(px, S, S, 4, 9); }
export async function pack(o, step, from) { const { first, ...p } = await part(o, step, from), more = o.more || []; if (!more.length && first) p.files['pack.png'] = icon(first); return finish({ name: o.name, format: o.format || 15, version: o.version || '1.20.1', parts: [...more, p] }); }
