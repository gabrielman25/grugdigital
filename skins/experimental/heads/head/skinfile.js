// A finished skin someone already has: read it, and put a new head on it. Body, arms and legs keep their own pixels.
import { faces, PARTS, Skin } from '../core.js'; import { drawHead, drawNeck } from './index.js';
const SIZES = [64, 128];
// { w, h, rgba } -> { size, slim, rgba, old } or { error }
export function readSkin({ w, h, rgba }) {
  if (!SIZES.includes(w) || h !== w && h !== w / 2) return { error: 'size' };
  let px = new Uint8ClampedArray(rgba), old = false;
  if (h === w / 2) { // old files have one arm and one leg: the other side is its mirror, as the game does it
    old = true; const S = w / 64, out = new Uint8ClampedArray(w * w * 4); out.set(px); px = out;
    for (const [a, b] of [['armR', 'armL'], ['legR', 'legL']]) { const f = faces(a, 0, false), g = faces(b, 0, false); for (const [i, j] of [['T', 'T'], ['D', 'D'], ['R', 'L'], ['L', 'R'], ['F', 'F'], ['B', 'B']]) { const [ax, ay, fw, fh] = f[i].map(v => v * S), [bx, by] = g[j].map(v => v * S); for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { const p = ((ay + y) * w + ax + x) * 4, q = ((by + y) * w + bx + fw - 1 - x) * 4; for (let c = 0; c < 4; c++) px[q + c] = px[p + c]; } } }
  }
  const S = w / 64; let empty = 0, n = 0; // the last two columns of the arm are only used by wide arms
  for (const [x0, y0, a, b] of [[54, 20, 2, 12], [50, 16, 2, 4]]) for (let y = y0 * S; y < (y0 + b) * S; y++) for (let x = x0 * S; x < (x0 + a) * S; x++) { n++; if (px[(y * w + x) * 4 + 3] < 10) empty++; }
  return { size: w, slim: !old && empty > n * .9, rgba: px, old };
}
export function enlarge(rgba, from, to) { const k = to / from; if (k === 1) return new Uint8ClampedArray(rgba); const o = new Uint8ClampedArray(to * to * 4); for (let y = 0; y < to; y++) for (let x = 0; x < to; x++) { const p = ((y / k | 0) * from + (x / k | 0)) * 4, q = (y * to + x) * 4; for (let c = 0; c < 4; c++) o[q + c] = rgba[p + c]; } return o; }
// head: always. body: neck pieces, bags and hair on the shoulders, raised layer only
export function putHead(file, H, N, { size = file.size, body = true, slim = file.slim, shade = 1 } = {}) {
  size = Math.max(size, file.size); const out = enlarge(file.rgba, file.size, size), s = new Skin(size / 64, slim); s.shade = shade; drawHead(s, H); if (body) drawNeck(s, H, N); const t = s.rgba(), W = size;
  for (let y = 0; y < W / 4; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; for (let c = 0; c < 4; c++) out[i + c] = t[i + c]; }
  if (body) for (let i = W * W; i < t.length; i += 4) if (t[i + 3]) for (let c = 0; c < 4; c++) out[i + c] = t[i + c];
  return { size, slim, rgba: out };
}
