// The pictures in the inventory. Painted from the armor itself, seen from the front, so an icon always matches what is worn. 16 pixels a side with x8, 32 with x16.
import { places } from './layout.js';
/* what each icon is put together from: [box, first column on the strip, how many, first row, how many, where to], all in units; at: pixels to a unit for a 16 and a 32 pixel icon */
const LAYOUT = {
  helmet: { at: [2, 3], w: 8, h: 8, from: [['head', 8, 8, 0, 8, 0, 0]], over: 'hat' }, chestplate: { at: [1, 2], w: 16, h: 12, from: [['arm', 4, 4, 0, 7, 0, 0], ['body', 4, 8, 0, 12, 4, 0], ['arm', 4, 4, 0, 7, 12, 0, true]] },
  leggings: { at: [1, 2], w: 12, h: 14, from: [['body', 3, 10, 7, 5, 1, 0], ['leg', 3, 5, 0, 9, 0.5, 5], ['leg', 3, 5, 0, 9, 6.5, 5, true]] }, boots: { at: [2, 3], w: 8, h: 7, from: [['leg', 4, 4, 5, 7, 0, 0], ['leg', 4, 4, 5, 7, 4, 0, true]], gap: true }
};
export const iconScale = (piece, d) => LAYOUT[piece].at[d - 1];
/* parts: { box: Part } painted at iconScale() => { w, h, px } */
export function icon(piece, parts, d) {
  const L = LAYOUT[piece], k = L.at[d - 1], S = 16 * d, w = L.w * k, h = L.h * k, ox = S - w >> 1, oy = Math.floor((S - h) / 2), c = new Array(S * S).fill(null), put = (x, y, q) => { x += ox; y += oy; if (q && x >= 0 && y >= 0 && x < S && y < S) c[y * S + x] = q; };
  for (const [box, u0, n, v0, m, x, y, flip] of L.from) for (const f of [parts[box].ring, ...(L.over ? [parts[L.over].ring] : [])]) for (let v = 0; v < m * k; v++) for (let u = 0; u < n * k; u++) put(Math.round(x * k) + (flip ? n * k - 1 - u : u), Math.round(y * k) + v, f.color(f.at(u0 * k + u, v0 * k + v)));
  if (piece === 'helmet') { const dark = [34, 30, 40]; for (let x = 0; x < w; x++) for (let y = 1; y < h; y++) { const i = (y + oy) * S + x + ox; if (c[i]) continue; let low = false; for (let j = y + 1; j < h; j++) if (c[(j + oy) * S + x + ox]) low = true; if (low || y < h * .72 && y > h * .4) c[i] = dark; } } // the dark inside behind an open face
  const cut = (x, y) => { c[(y + oy) * S + x + ox] = null; }; // rounder corners, a neck, and room between two boots
  if (piece === 'helmet') { for (const [a, b] of d > 1 ? [[0, 0], [1, 0], [0, 1]] : [[0, 0]]) { cut(a, b); cut(w - 1 - a, b); } } if (piece === 'chestplate') { cut(0, 0); cut(w - 1, 0); for (let x = 7 * k; x < 9 * k; x++) for (let y = 0; y < k; y++) cut(x, y); } if (L.gap) for (let y = 0; y < h; y++) for (let i = 0; i < d; i++) { cut(w / 2 - 1 - i, y); cut(w / 2 + i, y); }
  const px = new Uint8Array(S * S * 4), has = (x, y) => x >= 0 && y >= 0 && x < S && y < S && c[y * S + x]; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const q = c[y * S + x]; if (!q) continue; const e = !has(x, y + 1) || !has(x + 1, y) ? .5 : !has(x - 1, y) ? .68 : !has(x, y - 1) ? .86 : 1; px.set([...q.map(v => Math.round(v * e)), 255], (y * S + x) * 4); } return { w: S, h: S, px };
}
