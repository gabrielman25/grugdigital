// The pictures the editor asks for, off the page's thread. The same few as in the shulker box chat's own page.
import { make, view } from '../gen/index.js'; import { paint } from '../gen/box.js'; import { hashStr } from '../gen/rng.js'; import { toMake } from './items.js';
const box = (d, size, dye) => make(toMake(d, size), d.plain ? null : dye || null).box;
/* one side of the box, flat, for the little pictures of a choice */
function face(d, side) { const m = toMake(d), F = paint(m.params, hashStr(m.seed + '|shulker') % 1e6, 1, null)[side], px = new Uint8Array(F.w * F.h * 4); for (let v = 0; v < F.h; v++) for (let u = 0; u < F.w; u++) if (F.R[v * F.w + u]) px.set([...F.color(u, v), 255], (v * F.w + u) * 4); return { w: F.w, h: F.h, px }; }
export const icon = (d, dye, n = 96, ss = 2) => view(box(d, 8, dye), { w: n, h: n, zoom: n * .61, tilt: 30, ss });
/* m.job: box { d, size, dye } the picture for the big view   icon { d, dye, size } as it lies in a slot   face { d, side } one side, flat   photo { d, size, dye, turn, tilt, open, w, h } the big view without a graphics card */
export function run(m) {
  if (m.job === 'box') { const b = box(m.d, m.size, m.dye); return { S: b.S, px: b.px }; } if (m.job === 'icon') return icon(m.d, m.dye, m.size); if (m.job === 'face') return face(m.d, m.side);
  return view(box(m.d, m.size, m.dye), { w: m.w, h: m.h, zoom: Math.min(m.w, m.h) * (m.open ? .42 : .5), turn: m.turn, tilt: m.tilt, open: m.open ? 1 : 0, up: m.open ? -4 : 0, ss: 2 });
}
