// Puts a picture into its frame at the game's size: x8, x16 or x32 pixels to a block. A clean reduction: every pixel is the true average of what lies under it, then the picture is made a little
// crisper, and its colors are brought down to a few that differ, so that it looks drawn for the game and a face can still be read.
import { frame } from './frame.js'; import { lab, rgb } from '../../shield-maker/gen/color.js';
const { min, max, floor, ceil, round } = Math, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const LIN = Float32Array.from({ length: 256 }, (_, v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), enc = v => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
/* the part of a w x h picture that fills an opening of ow x oh. at: { x, y: its middle, 0 to 1; zoom: 1 fills the opening as snugly as it can } */
export function part(w, h, ow, oh, at = {}) { const z = clamp(at.zoom || 1, 1, 12), k = min(w / ow, h / oh) / z, W = ow * k, H = oh * k, x = clamp((at.x ?? .5) * w - W / 2, 0, w - W), y = clamp((at.y ?? .5) * h - H / 2, 0, h - H); return [x, y, W, H]; }
/* src: { w, h, px: RGBA }. The average in light, as an eye far away would mix it. flip: mirrored */
export function shrink(src, [x0, y0, W, H], ow, oh, flip) {
  const out = new Float32Array(ow * oh * 3), sx = W / ow, sy = H / oh, S = src.px, sw = src.w;
  for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
    const a = x0 + x * sx, b = y0 + y * sy, c = a + sx, d = b + sy; let r = 0, g = 0, q = 0, n = 0;
    for (let j = floor(b); j < min(src.h, ceil(d)); j++) { const wy = min(d, j + 1) - max(b, j); for (let i = floor(a); i < min(sw, ceil(c)); i++) { const k = wy * (min(c, i + 1) - max(a, i)), o = (j * sw + i) * 4, al = S[o + 3] / 255, u = k * al, e = k * (1 - al) * .9; r += LIN[S[o]] * u + e; g += LIN[S[o + 1]] * u + e; q += LIN[S[o + 2]] * u + e; n += k; } }
    const o = (y * ow + (flip ? ow - 1 - x : x)) * 3; out[o] = enc(r / n); out[o + 1] = enc(g / n); out[o + 2] = enc(q / n);
  } return out;
}
/* the same for somebody whole at x8, where an eye is less than a pixel. Two things keep the face: of the 16 parts of each pixel those that differ most from their average count more, and the grid is moved by up to half
   a pixel to where the upper part of the picture, the one with the head, comes out clearest */
export function shrunk(src, [x0, y0, W, H], ow, oh, flip) {
  const w = ow * 4, h = oh * 4, Q = shrink(src, [x0, y0, W, H], w, h, flip), q = (x, y) => (min(h - 1, max(0, y)) * w + min(w - 1, max(0, x))) * 3;
  const grid = (dx, dy, rows) => { const out = new Float32Array(ow * rows * 3), k = new Int32Array(16), m = [0, 0, 0], s = [0, 0, 0]; for (let y = 0; y < rows; y++) for (let x = 0; x < ow; x++) { m.fill(0); s.fill(0); let n = 0; for (let i = 0; i < 16; i++) { const o = k[i] = q(x * 4 + (i & 3) + dx, y * 4 + (i >> 2) + dy); for (let c = 0; c < 3; c++) m[c] += Q[o + c] / 16; }
    for (const o of k) { const v = .03 + Math.hypot(Q[o] - m[0], Q[o + 1] - m[1], Q[o + 2] - m[2]) / 255; for (let c = 0; c < 3; c++) s[c] += Q[o + c] * v; n += v; } for (let c = 0; c < 3; c++) out[(y * ow + x) * 3 + c] = s[c] / n; } return out; };
  const top = ceil(oh * .6); let best = [-1, 0, 0]; for (let dy = -2; dy < 2; dy++) for (let dx = -2; dx < 2; dx++) { const P = grid(dx, dy, top), l = (x, y) => { const o = (y * ow + x) * 3; return P[o] * .3 + P[o + 1] * .59 + P[o + 2] * .11; }; let v = 0; for (let y = 1; y < top - 1; y++) for (let x = 1; x < ow - 1; x++) v += (l(x, y) * 4 - l(x - 1, y) - l(x + 1, y) - l(x, y - 1) - l(x, y + 1)) ** 2; if (v > best[0]) best = [v, dx, dy]; }
  return grid(best[1], best[2], oh);
}
/* look: how it is colored. light: -3 to 3. few: how many colors stay (0: all) */
export const LOOKS = { plain: 'As it is', bold: 'Bold', old: 'Old photo', gray: 'Gray', warm: 'Sunset', cold: 'Moonlight' };
function tint(P, look, light, pop = 0) {
  for (let i = 0; i < P.length; i += 3) { let [L, a, b] = lab([clamp(P[i], 0, 255), clamp(P[i + 1], 0, 255), clamp(P[i + 2], 0, 255)]); L = clamp(.52 + (L - .52) * (1 + pop) + light * .045); a *= 1 + pop * 1.6; b *= 1 + pop * 1.6;
    if (look === 'bold') { L = clamp(.5 + (L - .5) * 1.18); a *= 1.4; b *= 1.4; } else if (look === 'gray') a = b = 0; else if (look === 'old') { a = .012 + a * .12; b = .05 * (1 - Math.abs(L - .6)) + b * .12; L = .12 + L * .84; } else if (look === 'warm') { a = a * .7 + .05 * (1 - L * .5); b = b * .7 + .06 * L; } else if (look === 'cold') { a = a * .6 - .015; b = b * .6 - .075 * (1 - L * .4); L = clamp(L * .9); }
    P[i] = L; P[i + 1] = a; P[i + 2] = b; } return P;   // OKLab from here on
}
function crisp(P, w, h, k) { const Q = P.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, n = 0; for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; s += Q[(Y * w + X) * 3]; n++; } const o = (y * w + x) * 3; if (n) P[o] = clamp(Q[o] + clamp((Q[o] - s / n) * k, -.12, .12)); } }
/* the n colors that say most: the first ones as far apart as they come, then each moved to the middle of its own pixels */
function few(P, n) {
  const N = P.length / 3, C = [], near = new Float32Array(N).fill(9), d = (i, c) => { const l = (P[i * 3] - c[0]) * 1.1, a = (P[i * 3 + 1] - c[1]) * 2, b = (P[i * 3 + 2] - c[2]) * 2; return l * l + a * a + b * b; }; let m = [0, 0, 0]; for (let i = 0; i < P.length; i++) m[i % 3] += P[i] / N;
  let at = 0, far = -1; for (let i = 0; i < N; i++) { const v = -d(i, m); if (far < 0 && far === -1 || v > far) { far = v; at = i; } }
  while (C.length < n) { const c = [P[at * 3], P[at * 3 + 1], P[at * 3 + 2]]; C.push(c); let best = 0; for (let i = 0; i < N; i++) { const v = d(i, c); if (v < near[i]) near[i] = v; if (near[i] > best) { best = near[i]; at = i; } } if (best < 4e-4) break; }
  const own = new Uint8Array(N); for (let t = 0; t < 8; t++) { const S = C.map(() => [0, 0, 0, 0]); for (let i = 0; i < N; i++) { let b = 9, k = 0; for (let j = 0; j < C.length; j++) { const v = d(i, C[j]); if (v < b) { b = v; k = j; } } own[i] = k; const s = S[k]; s[0] += P[i * 3]; s[1] += P[i * 3 + 1]; s[2] += P[i * 3 + 2]; s[3]++; } S.forEach((s, j) => { if (s[3]) C[j] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; }); }
  for (let i = 0; i < N; i++) P.set(C[own[i]], i * 3);
}
export const COLORS_OF = { few: 'Few', some: 'Some', all: 'All' };
const count = (kind, n, R) => kind === 'all' ? 0 : round(clamp((kind === 'few' ? 5 + n ** .5 * .16 : 9 + n ** .5 * .42) * (R <= 8 ? .8 : 1), 6, 64));
/* 'me', the character as it was first made, stands in the middle of a square picture, from .29 to .85 of its height, and keeps the look it had: those paintings are in people's packs */
function first(W, H, R) { const n = min(W, H) * R, see = W < H ? R > 8 ? .94 : .76 : n <= 12 ? .24 : n <= 16 ? .27 : n <= 32 ? .36 : n <= 40 ? .46 : .66, z = max(1, H / max(W, H) / see), h = H / max(W, H) / z; return { x: .5, y: h > .5 ? .57 : .27 + h / 2, zoom: z }; }
/* the visitor's own character (page/me.js), in the middle of a square picture. BOX: how high and how wide the part is that has to be seen, and the middle of it or, for a close-up, its lower edge
   me2, with the pet, and me4, by itself: all of them on every canvas. me3, close up: the head and half the chest, on the smallest canvases mostly the face */
const BOX = { me4: [.46, .36, .565], me2: [.39, .39, .56], me3: [.43, .36, 1] };
function figure(kind, W, H, R) { let [h, w, y] = BOX[kind]; const n = min(W, H) * R; if (kind === 'me3' && n <= 16) { h = n <= 8 ? .31 : .38; w = .32; y = n <= 8 ? .93 : .97; } if (kind === 'me2' && W > H) h = .44; const most = min(1, H / W), see = min(most, max(h, w * H / W)); return { x: .5, y: kind === 'me3' ? y - see / 2 : min(y, 1 - see / 2), zoom: most / see }; }
/* where a picture is looked at when nobody has moved it: a face closer up on a small canvas and at x8, where the whole chest would leave it a few pixels */
export const focus = (kind, W, H, R) => kind === 'me' ? first(W, H, R) : BOX[kind] ? figure(kind, W, H, R) : kind === 'face' && min(W, H) * R <= 32 ? min(W, H) * R <= 12 ? { x: .5, y: .36, zoom: 1.75 } : min(W, H) * R <= 24 ? { x: .5, y: .36, zoom: 1.45 } : { x: .5, y: .4, zoom: 1.25 } : { x: .5, y: .5, zoom: 1 };
/* a whole painting. src: { w, h, px }, or nothing for a blank canvas. W, H: blocks, R: pixels to a block, p: { at, flip, look, light, colors, frame, seed, made: the frame when it is there already } -> { w, h, px: RGBA, all solid, open } */
export function painting(src, W, H, R, p) {
  const f = p.made ? { ...p.made, px: p.made.px.slice() } : frame(W, H, R, p.frame, p.seed), [x, y, w, h] = f.open, px = f.px, P = src ? (R <= 8 && /^me[234]$/.test(p.kind) ? shrunk : shrink)(src, part(src.w, src.h, w, h, p.at), w, h, p.flip) : blank(w, h, R);
  tint(P, src ? p.look : 'plain', src ? p.light || 0 : 0, src ? R <= 8 ? .2 : R <= 16 ? .1 : .04 : 0); if (src) { crisp(P, w, h, R <= 8 ? .8 : .45); const n = count(p.colors || 'some', w * h, R); if (n && n < w * h) few(P, n); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = (j * w + i) * 3, o = ((j + y) * f.w + i + x) * 4, k = 1 - px[o + 3] / 255, c = rgb([P[q], P[q + 1], P[q + 2]]); px[o] = c[0] * k; px[o + 1] = c[1] * k; px[o + 2] = c[2] * k; px[o + 3] = 255; }
  return f;
}
/* a canvas nobody has painted yet: linen, for the places where nothing is on it */
export function blank(w, h, R = 16) { const P = new Float32Array(w * h * 3); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453, v = (x + y) % 2 ? -5 : 5, e = min(x, y, w - 1 - x, h - 1 - y) < max(1, R / 16) ? -16 : 0, k = v + (n - floor(n) - .5) * 9 + e; P.set([236 + k, 226 + k, 203 + k], (y * w + x) * 3); } return P; }
