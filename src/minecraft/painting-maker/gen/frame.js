// Draws a frame: settings and a seed in, the pixels round the picture out. The game draws a painting as one flat, solid picture, so the frame is a part of it.
// Everything is a height first (the moulding, its carving, what sits on the corners), lit from the upper left, and painted in the shield maker's color ramps.
import { ramp, COLORS } from '../../shield-maker/gen/colors.js'; import { ICONS } from '../../shield-maker/gen/emblems.js'; import { Rng, hashStr } from '../../shield-maker/gen/rng.js';
const { abs, min, max, sqrt, sin, cos, floor, round, hypot, PI } = Math, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, k) => a + (b - a) * k, frac = v => v - floor(v);
const h2 = (x, y, s) => { let h = Math.imul(x + 101, 0x9e3779b1) ^ Math.imul(y + 211, 0x85ebca77) ^ Math.imul(s + 7, 0xc2b2ae3d); h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); h ^= h >>> 13; h = Math.imul(h, 0x297a2d39); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, y, s) => { const i = floor(x), j = floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return mix(mix(h2(i, j, s), h2(i + 1, j, s), u), mix(h2(i, j + 1, s), h2(i + 1, j + 1, s), u), v); };

/* ---- the moulding, seen from its end ----  u: 0 at the outer edge, 1 at the picture. How high it is there, and the band the carving lies in */
export const SHAPES = {
  flat: { name: 'Flat', h: u => .62, band: [.14, .86] },
  round: { name: 'Round', h: u => .25 + .75 * sqrt(max(0, 1 - (2 * u - 1) ** 2)), band: [.22, .78] },
  scoop: { name: 'Scoop', h: u => u < .16 ? .9 + .1 * sin(u / .16 * PI) : u > .88 ? .42 : .9 - .62 * sin((u - .16) / .72 * PI * .62), band: [.26, .82] },
  steps: { name: 'Steps', h: u => [1, .76, .52, .3][min(3, floor(u * 4))], band: [.04, .46] },
  ridge: { name: 'Ridge', h: u => u < .5 ? .3 + 1.3 * u : .95 - 1.3 * (u - .5), band: [.2, .8] },
  slope: { name: 'Slope', h: u => 1 - .75 * u, band: [.16, .84] },
  wave: { name: 'Wave', h: u => .56 + .4 * sin(u * PI * 2 - .3) * (1 - .25 * u), band: [.08, .5] },
  double: { name: 'Double', h: u => u < .3 ? .3 + .7 * sqrt(max(0, 1 - ((u - .15) / .15) ** 2)) : u > .74 ? .3 + .6 * sqrt(max(0, 1 - ((u - .87) / .13) ** 2)) : .34, band: [.32, .72] },
  box: { name: 'Box', h: u => u < .14 ? 1 : u > .88 ? .8 : .36, band: [.18, .84] },
  boards: { name: 'Boards', h: u => .6, band: [.12, .88], butt: true },   // four boards, laid over each other at the corners
  logs: { name: 'Logs', h: u => .2 + .8 * sqrt(max(0, 1 - (2 * u - 1) ** 2)), band: [.24, .76], butt: true }
};
/* ---- what it is made of ----  a painter gets where it is along the frame (s) and across it (t), in sixteenths of a block, and says how much lighter or darker, and how much higher */
const wood = (s, t, n) => { const w = noise(s * .22, t * 1.1, n) * 3, g = noise(s * .35 + w, t * 5.5, n + 3), l = noise(s * .9, t * 13, n + 5); return [(g - .5) * .3 + (l > .74 ? -.13 : 0), (g - .5) * .05]; };
export const SURFACES = {
  wood: { name: 'Wood', at: wood, kinds: ['wood'] },
  planks: { name: 'Planks', at: (s, t, n) => { const L = 11, k = floor(s / L), e = min(frac(s / L), 1 - frac(s / L)) * L, [a, b] = wood(s + k * 40, t, n + k); return [a + (h2(k, 1, n) - .5) * .22 - (e < .3 ? .3 : 0), b - (e < .35 ? .12 : 0)]; }, kinds: ['wood'] },
  bark: { name: 'Bark', at: (s, t, n) => { const g = abs(noise(s * .4, t * 2.6 + noise(s * .8, 1, n) * 2, n) - .5) * 2, k = step(.0, .3, g); return [(k - .75) * .5, (k - 1) * .22]; }, kinds: ['wood'], rough: .3 },
  metal: { name: 'Metal', at: (s, t, n) => [(noise(s * 1.7, t * 1.7, n) - .5) * .12, 0], shine: 1, kinds: ['metal'] },
  hammered: { name: 'Hammered', at: (s, t, n) => { const c = cell(s * .8, t * .8, n); return [(c[1] - .5) * .1, -.1 * (1 - min(1, c[0] * 1.6))]; }, shine: .8, kinds: ['metal'] },
  stone: { name: 'Stone', at: (s, t, n) => { const a = noise(s * 1.1, t * 1.1, n), b = noise(s * 4.1, t * 4.1, n + 2); return [(a - .5) * .28 + (b - .5) * .26 + (b > .82 ? -.12 : 0), (a - .5) * .12]; }, kinds: ['stone'] },
  marble: { name: 'Marble', at: (s, t, n) => { const v = abs(noise(s * .28 + noise(s * .7, t * .7, n) * 2.4, t * .5, n + 4) - .5); return [v < .045 ? -.3 * (1 - v / .045) : (noise(s * .4, t * .4, n) - .5) * .12, 0]; }, shine: .35, kinds: ['stone', 'paint'] },
  bricks: { bold: 1, name: 'Bricks', at: (s, t, n, W) => { const row = W / max(1, round(W / 1.7)), r = floor(t / row), x = s / 3.6 + (r % 2) * .5, k = floor(x), e = min(frac(x), 1 - frac(x)) * 3.6, f = min(frac(t / row), 1 - frac(t / row)) * row, j = min(e, f); return j < .16 ? [-.32, -.2] : [(h2(k, r, n) - .5) * .4 + (noise(s * 3, t * 3, n) - .5) * .14, step(.16, .5, j) * .08]; }, kinds: ['stone', 'paint'] },
  smooth: { name: 'Lacquer', at: () => [0, 0], shine: .5, kinds: ['paint', 'leather'] },
  crystal: { bold: 1, name: 'Crystal', at: (s, t, n) => { const c = cell(s * .42, t * .42, n); return [(c[1] - .5) * .55 + (c[2] < .09 ? .28 : 0), (c[1] - .5) * .1]; }, shine: .8, kinds: ['gem'] },
  glow: { bold: 1, name: 'Lava', at: (s, t, n) => { const c = cell(s * .5, t * .5, n), e = 1 - step(.02, .24, c[2]); return [-.5 + e * .95 + (noise(s, t, n) - .5) * .1, -e * .2]; }, light: 1, kinds: ['paint', 'gem'] },
  candy: { bold: 1, name: 'Candy', at: (s, t, n) => [frac((s + t) / 5) < .5 ? .3 : -.14, 0], shine: .6, kinds: ['paint'] },
  scales: { name: 'Scales', at: (s, t, n) => { let b = -9, v = 0; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const y = floor(t / .9) + j, x0 = floor(s / 1.8 + (y % 2) * .5) + i, dx = s - (x0 - (y % 2) * .5) * 1.8, dy = t - y * .9 + .9, d = hypot(dx, dy); if (d < 1.15 && y > b) { b = y; v = d / 1.15; } } return [v > .8 ? -.26 : .08 - v * .1, (1 - v) * .16]; }, shine: .4, kinds: ['gem', 'metal', 'leather'] },
  leather: { name: 'Leather', at: (s, t, n) => { const c = cell(s * 1.3, t * 1.3, n); return [(noise(s * .5, t * .5, n) - .5) * .25 - (c[2] < .12 ? .1 : 0), 0]; }, kinds: ['leather'] }
};
// the nearest of scattered points: [how far, its own number, how far to the border with the next]
function cell(x, y, n) { let a = 9, b = 9, id = 0; const i = floor(x), j = floor(y); for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const d = hypot(i + p + h2(i + p, j + q, n) - x, j + q + h2(i + p, j + q, n + 9) - y); if (d < a) { b = a; a = d; id = h2(i + p, j + q, n + 17); } else if (d < b) b = d; } return [a, id, b - a]; }

/* ---- the carving ----  x along, y across, in lengths of the band's half (y from -1 to 1), P: half the length of one repeat. How high it is, 0 to 1 */
const bump = (d, r) => d >= r ? 0 : sqrt(1 - (d / r) ** 2), edge = (d, w = .22) => clamp(-d / w);   // edge: from a distance to an outline, less than 0 inside
const heart = (x, y) => { x = abs(x); y = -y + .28; if (y + x > 1) return hypot(x - .25, y - .75) - sqrt(2) / 4; const a = hypot(x, y - 1), m = .5 * max(x + y, 0); return min(a, hypot(x - m, y - m)) * Math.sign(x - y); };
const star = (x, y, n = 5, k = .45) => { const a = PI / n, t = (((Math.atan2(x, -y) % (2 * a)) + 2 * a) % (2 * a)) - a, r = hypot(x, y), px = r * cos(t), py = abs(r * sin(t)); const A = [1 * cos(a), 0], q = [k, 0]; /* from the inner corner (at angle 0) to the outer point (at angle a) */ const ox = cos(a), oy = sin(a), dx = ox - q[0], dy = oy, l = hypot(dx, dy); return ((px - q[0]) * dy - py * dx) / l; };
const poly = (x, y, pts) => pts.reduce((m, [a, b, c]) => max(m, a * x + b * y - c), -9);
export const CARVINGS = {
  none: { name: 'None' },
  beads: { name: 'Beads', len: 1.9, at: (x, y, P) => bump(hypot(x, y), min(P, 1) * .96) },
  ovals: { name: 'Eggs', len: 2.6, at: (x, y, P) => max(bump(hypot(x / (P * .66), y / .95), 1), .55 * bump(abs(abs(x) - P), P * .2) * (abs(y) < .9 ? 1 : 0)) },
  rope: { name: 'Rope', len: 1.7, at: (x, y, P) => { const s = frac((x + y * P * .9) / (2 * P)); return sqrt(max(0, 1 - y * y)) * (.45 + .55 * sin(s * PI)); } },
  braid: { name: 'Braid', len: 3.2, at: (x, y, P) => { let h = 0; for (const k of [0, 1]) { const a = x / P * PI + k * PI, c = sin(a) * .5, z = .5 + .5 * cos(a), d = abs(y - c); h = max(h, bump(d, .46) * (.55 + .45 * z)); } return h; } },
  blocks: { name: 'Teeth', len: 1.7, at: (x, y, P) => edge(max(abs(x) - P * .62, abs(y) - .92), .16) },
  key: { name: 'Greek key', len: 3.4, at: (x, y, P) => { const q = x / P * 4 + 4, r = y * 3.5 + 3.5, i = min(7, floor(q)), j = min(6, floor(r)); return ['########', '#.......', '#.#####.', '#.#...#.', '#.###.#.', '#.....#.', '#######.'][j]?.[i] === '#' ? 1 : 0; } },
  zigzag: { name: 'Zigzag', len: 2, at: (x, y, P) => { const z = (abs(x) / P) * 1.5 - .75; return edge(abs(y - z) - .34, .2); } },
  ribs: { name: 'Ribs', len: 1.1, at: (x, y, P) => bump(abs(x), P * .8) * (abs(y) < .94 ? 1 : 0) },
  waves: { name: 'Waves', len: 2.8, at: (x, y, P) => { const u = x / P; let h = 0; for (const o of [-2, 0, 2]) { const d = hypot((u + o - .15) * 1.15, y - .1); const a = Math.atan2(y - .1, (u + o - .15) * 1.15), r = .78 - (a + PI) / (2 * PI) * .5; h = max(h, bump(abs(d - r), .2), d < .16 ? .7 : 0); } return max(h, y > .72 ? .6 : 0); } },
  leaves: { name: 'Leaves', len: 2.4, at: (x, y, P, side) => { const u = x / P; let h = 0; for (const o of [-1.6, 0, 1.6]) { const a = (u + o) / 1.25, w = .95 * (1 - a * a) * (.75 + .25 * a); if (abs(a) < 1) { const e = abs(y) / max(.01, w); if (e < 1) h = max(h, (1 - e * e) * .55 + .45 * (1 - (a + 1) / 2) - (abs(y) < .09 ? .22 : 0) - (frac((a * 2 - abs(y) * 1.4) * 1.6) < .22 ? .14 : 0)); } } return clamp(h); } },
  vine: { name: 'Vine', len: 4.2, at: (x, y, P) => { const u = x / P, c = sin(u * PI) * .42; let h = bump(abs(y - c), .15) * .7; for (const [a, b, s] of [[-.5, .38, -1], [.5, -.38, 1]]) { const px = (u - a) * P, py = y - b, r = .9; const q = hypot(px * .62 + py * .3 * s, py * 1.05 - px * .3 * s); h = max(h, bump(q, .5 * r) * .95); } return h; } },
  flowers: { name: 'Flowers', len: 2.5, at: (x, y, P) => { const r = hypot(x, y) / min(1, P), a = Math.atan2(y, x); if (r < .26) return 1; return .8 * edge(r - (.7 + .26 * cos(a * 5 + PI / 2)), .25); } },
  hearts: { name: 'Hearts', len: 2.3, at: (x, y, P) => edge(heart(x / min(P, 1.05) * .66, y * .66) , .16) },
  stars: { name: 'Stars', len: 2.4, at: (x, y, P) => edge(star(x / min(P, 1), y + .06), .3) },
  diamonds: { name: 'Diamonds', len: 2.2, at: (x, y, P) => { const d = abs(x) / (P * .9) + abs(y) / .95; return d < 1 ? .35 + .65 * (1 - d) : 0; } },
  studs: { name: 'Nails', len: 4.4, at: (x, y, P) => bump(hypot(x, y), .52), own: true },
  runes: { name: 'Runes', len: 2.6, at: (x, y, P, n) => { const R = [[[0, -.9, 0, .9], [0, -.9, .5, -.4], [0, -.1, .5, .3]], [[-.4, -.9, -.4, .9], [.4, -.9, .4, .9], [-.4, -.4, .4, .4]], [[0, -.9, 0, .9], [0, -.9, -.5, -.3], [0, -.9, .5, -.3]], [[-.4, -.9, .4, -.9], [.4, -.9, -.4, 0], [-.4, 0, .4, .9]], [[-.4, .9, 0, -.9], [0, -.9, .4, .9], [-.3, .1, .3, .1]], [[-.4, -.9, .4, .9], [.4, -.9, -.4, .9]]][n % 6]; let d = 9; for (const [a, b, c, e] of R) { const vx = c - a, vy = e - b, t = clamp(((x - a) * vx + (y - b) * vy) / (vx * vx + vy * vy)); d = min(d, hypot(x - a - vx * t, y - b - vy * t)); } return edge(d - .17, .12); }, cut: true }
};
/* ---- corners and middles ----  x, y from -1 to 1, y up to down. How high, or null where the frame shows */
const plate = d => d > 0 ? null : clamp(-d / .18) * .22 + 1;
export const PIECES = {
  none: { name: 'None' },
  block: { name: 'Square', at: (x, y) => plate(max(abs(x), abs(y)) - .98) },
  round: { name: 'Round', at: (x, y) => plate(hypot(x, y) - .98) },
  knob: { name: 'Knob', at: (x, y) => { const d = hypot(x, y); return d > .92 ? null : 1 + .5 * sqrt(1 - (d / .92) ** 2); } },
  diamond: { name: 'Diamond', at: (x, y) => plate((abs(x) + abs(y)) * .8 - .98) },
  petals: { name: 'Petals', at: (x, y) => { const r = hypot(x, y), a = Math.atan2(y, x), e = .78 + .2 * cos(a * 8); return r > e ? null : r < .3 ? 1.35 : 1 + .3 * (1 - abs(r / e - .62) / .62) - (abs(sin(a * 4 + 0)) < .18 ? .12 : 0); } },
  shell: { name: 'Shell', at: (x, y) => { const r = hypot(x, y - .7), a = Math.atan2(x, .7 - y); if (r > 1.6 || abs(a) > 1.1 || y > .8) return r < .3 ? 1.3 : null; return 1 + .3 * abs(cos(a * 7)) * clamp(r) + .1; } },
  strap: { name: 'Strap', corner: true, at: (x, y) => { const d = max(abs(x), abs(y)) - .98; if (d > 0) return null; return 1.02 + clamp(-d / .1) * .06 + .3 * max(bump(hypot(x - .5, y - .5), .2), bump(hypot(x + .5, y + .5), .2), bump(hypot(x - .5, y + .5), .2), bump(hypot(x + .5, y - .5), .2)); } }
};
const masks = new Map();   // a brand kit icon as a soft 48 x 48 picture, to raise it out of a piece
function icon(id) {
  let m = masks.get(id); if (m) return m; const N = 48, I = ICONS[id], a = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = (x + .5) / N * 16, Y = (y + .5) / N * 16; let w = 0, c = 0; for (const L of I.p) for (let i = 0, j = L.length - 2; i < L.length; j = i, i += 2) { const [ax, ay, bx, by] = [L[j], L[j + 1], L[i], L[i + 1]]; if ((ay > Y) !== (by > Y) && X < (bx - ax) * (Y - ay) / (by - ay) + ax) { c ^= 1; w += by > ay ? 1 : -1; } } a[y * N + x] = (I.e ? c : w !== 0) ? 1 : 0; }
  for (let k = 0; k < 2; k++) { const b = a.slice(); for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; a[i] = (b[i] * 2 + b[i - 1] + b[i + 1] + b[i - N] + b[i + N]) / 6; } }
  m = (x, y) => { const X = floor((x + 1) / 2 * N), Y = floor((y + 1) / 2 * N); return X < 0 || Y < 0 || X >= N || Y >= N ? 0 : a[Y * N + X]; }; masks.set(id, m); return m;
}

/* how wide a frame is, in sixteenths of a block. A big painting gets a wider one, and at least half of a small one stays picture */
export const wide = (w, h, width) => min([1, 1.5, 2, 2.75, 3.5][width - 1] * (1 + .3 * (min(w, h) - 1)), min(w, h) * 16 * .24);

/* W, H: blocks. R: pixels to a block. p: the settings (spec.js). seed: any text
   -> { w, h, px: RGBA (the frame is solid, the opening has only the frame's shadow on it), open: [x, y, w, h] } */
export function frame(W, H, R, p, seed = '') {
  const w = W * R, h = H * R, out = new Uint8ClampedArray(w * h * 4); if (!p || p.shape === 'none') return { w, h, px: out, open: [0, 0, w, h] };
  const n = hashStr(seed + '|frame') % 1e6, r = new Rng(n), K = R <= 8 ? 8 : R <= 16 ? 4 : R <= 32 ? 3 : R <= 64 ? 2 : 1, U = R * K / 16 /* fine pixels to a sixteenth */, S = SHAPES[p.shape] || SHAPES.flat, M = SURFACES[p.surface] || SURFACES.wood, C = CARVINGS[p.carving] || CARVINGS.none;
  const fw = max(1, round(wide(W, H, p.width) * R / 16)), lip = p.lip && fw > 1 ? max(1, round(p.lip * fw * .13)) : 0, mat = p.mat ? max(1, round(p.mat * R / 16 * (.55 + .25 * min(W, H)))) : 0, body = max(1, fw - lip);
  const wf = w * K, hf = h * K, F = fw * K, B = body * K, ring = (fw + mat) * K, hi = new Float32Array(wf * hf), id = new Uint8Array(wf * hf), tone = new Float32Array(wf * hf), DEEP = B * .34 * (p.deep ?? 1), calm = M.bold ? 1 : R <= 8 ? .35 : R <= 16 ? .55 : R <= 32 ? .85 : 1;   // few pixels: only the big shapes, no speckle
  // the carving's repeat is a whole number of the picture's pixels, so that every bead is made of the same ones
  const [b0, b1] = S.band, half = max((b1 - b0) / 2 * B, B >= 2 * K ? min(B / 2, K * 1.05) : 0), mid = (b0 + b1) / 2 * B, P = C.len ? max(3, 2 * round(C.len * half / K / 2) + (R <= 16 ? 0 : 0)) * K / 2 : 1, fine = half / K >= 1;
  const cs = p.corners !== 'none' ? min(F * 1.22, min(wf, hf) * .3) : 0, ms = p.middles !== 'none' ? min(F * 1.3, min(wf, hf) * .3) : 0, CI = p.cornerIcon !== 'none' && icon(p.cornerIcon), MI = p.middleIcon !== 'none' && icon(p.middleIcon), corner = PIECES[p.corners], middle = PIECES[p.middles];
  // which of the four sides has a middle piece: top and bottom always, the sides where there is room
  const tall = hf >= wf * .74;
  for (let y = 0; y < hf; y++) for (let x = 0; x < wf; x++) {
    const X = x + .5, Y = y + .5, l = X, q = wf - X, t = Y, b = hf - Y, dx = min(l, q), dy = min(t, b), d = min(dx, dy); if (d >= ring) { x = wf - ring - 1; continue; }
    const i = y * wf + x; if (d >= F) { id[i] = 2; hi[i] = 0; tone[i] = (noise(X / U * 2.2, Y / U * 2.2, n + 60) - .5) * .06 + (mat && d > ring - K ? .22 : 0); continue; }
    const across = S.butt ? (dy < F ? 0 : 1) : dx < dy ? 1 : 0, e = across ? dx : dy, s = across ? Y - hf / 2 : X - wf / 2, L = (across ? hf : wf) / 2, flip = across ? l < q : t > b, sd = across ? (l < q ? 0 : 1) : (t < b ? 2 : 3);   // e: how far in. s: along, from the middle
    let z, a = 0, k = 0;
    if (e >= B) { const v = (e - B) / max(1, F - B); id[i] = 1; z = .34 + .3 * sin(clamp(v) * PI); }
    else {
      const u = e / B; z = S.h(u); const [m, g] = M.at((s + sd * 977) / U, e / U, n + sd * 13, B / U); a = m * calm; z += g * .7 * calm;
      if (C.at && fine && abs(e - mid) < half) { const c = round(s / (2 * P)), sx = s - c * 2 * P, cy = (e - mid) / half * (flip ? -1 : 1) * (across ? -1 : 1), room = L - abs(c) * 2 * P - P; if (room > (S.butt ? 0 : e * .9) - 1) { const v = C.at(sx / half * (across && !flip || !across && flip ? 1 : 1), cy, P / half, floor(h2(c + 50, sd, n) * 60)); if (v > 0) { z += (C.cut ? -.5 : .5) * v; if (v > .12) k = C.cut ? 4 : 3; } } }
      if (S.butt && (across ? Y : X) !== 0) { const g2 = across ? dy - F : 9; if (g2 >= 0 && g2 < K) a -= .25; }
    }
    const put = (v, ic, im) => { z = v; k = 5; a = 0; if (ic) { const o = ic(...im); z += o * .4; if (o > .5) k = 6; } };
    if (cs && dx < cs && dy < cs) { const c = cs / 2 , px = (dx - c) / c * (l < q ? 1 : -1), py = (dy - c) / c * (t < b ? 1 : -1), v = corner.at(corner.corner ? px : px, p.corners === 'shell' ? -abs(py) * 0 + py * (t < b ? 1 : -1) * -1 : py); if (v !== null) put(v, CI, [px * 1.45, py * 1.45]); }
    if (ms) { for (const [on, u1, v1] of [[true, X - wf / 2, (dy - ms / 2) * (t < b ? 1 : -1)], [tall && hf > ms * 5, (dx - ms / 2) * (l < q ? 1 : -1), Y - hf / 2]]) { const px = u1 / (ms / 2), py = v1 / (ms / 2); if (on && abs(px) < 1.1 && abs(py) < 1.1) { const v = middle.at(px, py); if (v !== null) put(v, MI, [px * 1.45, py * 1.45]); } } }
    if (k) { id[i] = k; if (k !== 5 && k !== 6) a *= .5; } hi[i] = z; tone[i] = a;
  }
  /* ---- light ---- */
  const lx = -.42, ly = -.62, lz = .663, ramps = [p.color, p.lipColor, p.matColor, p.carveColor === 'same' ? p.color : p.carveColor, p.carveColor === 'same' ? p.color : p.carveColor, p.pieceColor, p.iconColor].map(c => ramp(COLORS[c] ? c : 'oak').C), shine = [M.shine || 0, .8, 0, 0, 0, .5, .7].map((s, j) => j && j !== 2 ? (COLORS[[p.color, p.lipColor, 0, p.carveColor === 'same' ? p.color : p.carveColor, p.carveColor === 'same' ? p.color : p.carveColor, p.pieceColor, p.iconColor][j]]?.kind === 'metal' ? 1 : j < 5 ? (M.shine || 0) * .7 : .4) : s);
  const at = (x, y) => { x = x < 0 ? 0 : x >= wf ? wf - 1 : x; y = y < 0 ? 0 : y >= hf ? hf - 1 : y; const dx = min(x, wf - 1 - x), dy = min(y, hf - 1 - y); return min(dx, dy) >= F ? -.1 : hi[y * wf + x]; }, wear = [0, .5, 1, 1.7][p.wear || 0] * (R <= 16 ? .6 : 1);
  const lift = R <= 16 ? .57 : R <= 32 ? .54 : .5, T = new Float32Array(w * h), I = new Uint8Array(w * h), g = max(1, round(K / 2)), votes = new Uint16Array(8), far = max(2, round(B * .22));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = min(x, y, w - 1 - x, h - 1 - y); if (d >= fw + mat) { x = w - fw - mat - 1; continue; } votes.fill(0); let sum = 0;
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
      const X = x * K + i, Y = y * K + j, q = Y * wf + X, k = id[q]; votes[k]++; let v;
      if (k === 2) v = .62 + tone[q] - .3 * (1 - step(0, fw * .5, (d - fw) + 1)) * (X < wf / 2 && X < (fw + mat) * K || Y < hf / 2 && Y < (fw + mat) * K ? 1 : .25);
      else {
        const gx = (at(X + g, Y) - at(X - g, Y)) * DEEP / (2 * g), gy = (at(X, Y + g) - at(X, Y - g)) * DEEP / (2 * g), m = 1 / sqrt(gx * gx + gy * gy + 1), dot = (-gx * lx - gy * ly + lz) * m, cave = (hi[q] - (at(X - far, Y) + at(X + far, Y) + at(X, Y - far) + at(X, Y + far)) / 4);
        v = lift + (dot - lz) * .78 + clamp(cave, -.6, .5) * .34 + tone[q] + (hi[q] - .6) * .12; const s = shine[k]; if (s) { const f = clamp((dot - .8) / .2); v += s * f * f * .34 + s * (noise(X / wf * 5 + Y / hf * 5, 2, n) - .5) * .14; }
        if (M.light && !k) v = mix(v, .62 + tone[q], .8);
        if (wear) { const c = noise(X / U * .9, Y / U * .9, n + 30), high = clamp((hi[q] - .55) * 2); if (c * (.6 + high * .6) > 1 - wear * .19) v += k === 3 || k === 5 || shine[k] ? -.3 : .16; if (noise(X / U * .35, Y / U * .35, n + 31) > .92 - wear * .06) v -= .1 * wear; }
      }
      sum += v;
    }
    let k = 0; for (let j = 1; j < 7; j++) if (votes[j] > votes[k]) k = j; I[y * w + x] = k; T[y * w + x] = sum / (K * K);
  }
  /* ---- what grew, fell or dripped on it ---- */
  const W2 = p.weather && p.weather !== 'none' ? WEATHER[p.weather] : null, extra = W2 && ramp(W2.color).C;
  const fineT = R <= 32 ? 1 : R <= 64 ? 2 : 4, put = (o, C9, v) => { const c = clamp(v) * 8, q = round(c * fineT) / fineT, a = floor(q), f = q - a, A = C9[a], Z = C9[min(8, a + 1)]; out[o] = mix(A[0], Z[0], f); out[o + 1] = mix(A[1], Z[1], f); out[o + 2] = mix(A[2], Z[2], f); out[o + 3] = 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = min(x, y, w - 1 - x, h - 1 - y); if (d >= fw + mat) { x = w - fw - mat - 1; continue; } let v = T[y * w + x]; const o = (y * w + x) * 4, k = I[y * w + x]; if (d === 0) v -= R >= 32 ? .1 : .06;
    const e = W2 && k !== 2 ? W2.at(x * 16 / R, y * 16 / R, w * 16 / R, h * 16 / R, fw * 16 / R, n, v) : null; if (e !== null && e !== undefined) put(o, extra, e); else put(o, ramps[k], v);
  }
  // the frame's shadow, soft, on the picture: from above and from the left, a little all round
  const [ox, oy, ow, oh] = [fw + mat, fw + mat, w - 2 * (fw + mat), h - 2 * (fw + mat)], sh = max(1, (mat ? .5 : 1.1) * R / 16 * (.8 + .2 * min(W, H)) * (.6 + .2 * p.width));
  for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) { const a = max(clamp(1 - (y + .5) / sh) * .5, clamp(1 - (x + .5) / sh) * .4, clamp(1 - (oh - y - .5) / (sh * .5)) * .16, clamp(1 - (ow - x - .5) / (sh * .5)) * .16); if (a > 0) out[((y + oy) * w + x + ox) * 4 + 3] = round(a * a * 2 * (R <= 32 ? 200 : 230)); }
  return { w, h, px: out, open: [ox, oy, ow, oh] };
}
export const WEATHER = {
  none: { name: 'None' },
  moss: { name: 'Moss', color: 'forest', at: (x, y, w, h, f, n, v) => noise(x * .3, y * .3, n + 70) * .8 + noise(x * 1.7, y * 1.7, n + 71) * .45 + (y > h / 2 ? .12 : 0) > .87 ? .42 + noise(x * 2.4, y * 2.4, n + 72) * .4 : null },
  snow: { name: 'Snow', color: 'white', at: (x, y, w, h, f, n) => { const deep = f * (.35 + .4 * noise(x * .32, 3, n + 73)); return y < deep ? .92 - .2 * (y / deep) : y > h - f && y < h - f + deep * .8 && x > f * .6 && x < w - f * .6 ? .9 - .22 * ((y - h + f) / deep) : null; } },
  ivy: { name: 'Ivy', color: 'green', at: (x, y, w, h, f, n) => { const c = [0, 0, 0]; let b = null; const q = 1.5, i = floor(x / q), j = floor(y / q); for (let a = -1; a < 2; a++) for (let e = -1; e < 2; e++) { const X = i + a, Y = j + e, cx = (X + .2 + .6 * h2(X, Y, n)) * q, cy = (Y + .2 + .6 * h2(X, Y, n + 1)) * q, near = hypot(cx / w - (n % 2 ? 1 : 0), cy / h) * 1.25 + noise(cx * .3, cy * .3, n + 74) * .5; if (near > .95) continue; const d = hypot(x - cx, (y - cy) * (y < cy ? 1.3 : .9)), r = .95; if (d < r) { const v = .74 - d / r * .4 + (h2(X, Y, n + 2) - .5) * .25; if (b === null || v > b) b = v; } } return b; } },
  drips: { name: 'Paint drips', color: 'white', at: (x, y, w, h, f, n) => { const k = floor(x / 1.4), l = h2(k, 5, n + 75); return l > .45 && y < f * (.25 + l * .8) && abs(frac(x / 1.4) - .5) < .4 || y < f * .22 ? .8 - .16 * frac(x / 1.4) : null; } }
};
