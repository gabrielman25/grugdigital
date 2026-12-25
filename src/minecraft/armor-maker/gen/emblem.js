// The emblem: icons of the Grug Digital brand kit as whole pixels, always one flat color. A kit icon is drawn on a 16 x 16 grid, so at its own size it lands on the pixels of an x8 shield.
import { ICONS as KIT } from './emblems.js'; import { SIGNS } from './signs.js';
export const ICONS = { ...KIT, ...SIGNS };
export const EMBLEMS = Object.keys(ICONS);
// those that still read at half size
export const SMALL = ['star', 'moon', 'heart', 'diamond', 'droplet', 'chess_queen', 'chess_rook', 'spade', 'club', 'sprout', 'tree_evergreen', 'eye', 'bell', 'fish', 'trophy', 'hourglass', 'tower', 'sun', 'apple', 'bird', 'potion', 'spikes', 'triangle', 'cloud', 'egg', 'lightning_bolt', 'octagon', 'circle', 'diamond_shape', 'chess_pawn'];
// those with fine parts, which need more room to read
export const FINE = ['skull_and_crossbones', 'castle', 'swords', 'wheel', 'atom', 'gem_emerald', 'stars', 'compass', 'cauldron', 'jellyfish', 'bullseye', 'butterfly', 'cog', 'dragon', 'forest', 'wind', 'ring_with_gem', 'snail', 'mountains', 'planet', 'dinosaur', 'cutlass', 'bow_and_arrow', 'thunderstorm', 'gears', 'buoy', 'eight_ball', 'steering_wheel', 'flag_checkered', 'magic_wand'];
// an icon by its id. 'own:' and 64 hex digits is a drawing: 16 rows of 16 squares. '@1' to '@7' behind either turns it by that many eighths
export const BLANK = '0'.repeat(64);
const bank = new Map(), get = id => { if (ICONS[id]) return ICONS[id]; let I = bank.get(id); if (I) return I; const [name, turn] = id.split('@'); if (turn) { const J = get(name), a = turn * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); I = { ...J, p: J.p.map(L => L.map((_, i) => i % 2 ? 8 + (L[i - 1] - 8) * s + (L[i] - 8) * c : 8 + (L[i] - 8) * c - (L[i + 1] - 8) * s)) }; } else { const h = name.slice(4), p = []; for (let y = 0; y < 16; y++) { const r = parseInt(h.slice(y * 4, y * 4 + 4), 16); for (let x = 0; x < 16; x++) { if (!(r >> 15 - x & 1)) continue; const a = x; while (x < 15 && r >> 14 - x & 1) x++; p.push([a, y, x + 1, y, x + 1, y + 1, a, y + 1]); } } I = { e: 0, p, own: true }; } if (bank.size > 300) bank.clear(); bank.set(id, I); return I; };
/* the id of the first or second icon of these settings */
export const iconOf = (P, k = 0) => { const v = k ? P.emblem2 : P.emblem; return (v === 'own' ? 'own:' + P.drawing : v) + (!k && P.turn ? '@' + P.turn : ''); };
/* an icon as a drawing: 16 x 16 squares in 64 hex digits */
export const trace = id => { const { m } = raster(id, 1, 1); return Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => m[y * 16 + x]).join('')).map(r => parseInt(r, 2).toString(16).padStart(4, '0')).join(''); };
const inside = (I, x, y) => { let w = 0, c = 0; for (const L of I.p) for (let i = 0, j = L.length - 2; i < L.length; j = i, i += 2) { const a = L[j + 1], b = L[i + 1]; if (b > y !== a > y && x < (L[j] - L[i]) * (y - b) / (a - b) + L[i]) { c++; w += b > a ? 1 : -1; } } return I.e ? c & 1 : w !== 0; };
const boxes = new Map(), bounds = id => { let b = boxes.get(id); if (b) return b; b = [99, 99, -99, -99]; for (const L of get(id).p) for (let i = 0; i < L.length; i += 2) { b[0] = Math.min(b[0], L[i]); b[1] = Math.min(b[1], L[i + 1]); b[2] = Math.max(b[2], L[i]); b[3] = Math.max(b[3], L[i + 1]); } boxes.set(id, b); return b; };
const memo = new Map();
/* pixels of an icon at k times its size (steps of 1/8, so its middle stays on the grid): { w, h, m, cx, cy }, cut to a square of 16k units */
function raster(id, k, d) { const key = id + k + '|' + d; let r = memo.get(key); if (r) return r; const n = Math.ceil(16 * k * d), m = new Uint8Array(n * n), I = get(id), q = 1 / k / d; for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) { let c = 0; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (inside(I, (u + (a + .5) / 4) * q, (v + (b + .5) / 4) * q)) c++; m[v * n + u] = c >= 8 ? 1 : 0; } if (memo.size > 400) memo.clear(); memo.set(key, r = { n, m }); return r; }
/* puts an icon on mask M of a face, its middle at (x, y) units, its longer side about `size` units. Shrinks until it fits inside `room`. back: how large it came out, in units */
export function stamp(face, M, id, x, y, size, { room, flip = false, min = 3 } = {}) {
  const { p, own } = get(id); if (!p.length) return { size: 99, w: 0, h: 0, fits: true }; const b = bounds(id), bw = b[2] - b[0], bh = b[3] - b[1], long = own ? 16 : Math.max(bw, bh), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, { w, h, d } = face;
  for (let e = Math.max(min, Math.min(12, Math.round(size / long * 8))); e >= min; e--) { const k = e / 8, r = raster(id, k, d), near8 = own || Math.abs(cx - 8) < .75, X = near8 ? 8 : cx, ox = Math.round((x - X * k) * d), oy = Math.round((y - (own ? 8 : cy) * k) * d), P = []; let ok = true;
    for (let v = 0; v < r.n && ok; v++) for (let u = 0; u < r.n; u++) { if (!r.m[v * r.n + (flip ? r.n - 1 - u : u)]) continue; const a = ox + u, c = oy + v; if (a < 0 || c < 0 || a >= w || c >= h || (room && !room[c * w + a])) { ok = false; break; } P.push(c * w + a); }
    if (ok || e === min) { for (const i of P) M[i] = 1; return { size: own ? 99 : Math.max(bw, bh) * k, w: bw * k, h: bh * k, fits: ok }; } }
}
/* how one or two icons stand together: (size) => [[icon 0 or 1, dx, dy, size]] from the emblem's middle, in units */
export const LAYOUTS = {
  one: { name: 'One', at: s => [[0, 0, 0, s]] }, over: { name: 'Small one above', two: true, tall: 1.7, at: s => [[1, 0, -s * .72, s * .66], [0, 0, s * .38, s * .94]] }, under: { name: 'Small one below', two: true, tall: 1.7, at: s => [[0, 0, -s * .38, s * .94], [1, 0, s * .72, s * .66]] }, pair: { name: 'One over the other', two: true, tall: 1.9, at: s => [[0, 0, -s * .5, s * .86], [1, 0, s * .5, s * .86]] },
  beside: { name: 'Side by side', two: true, at: s => [[0, -4.3, 0, 4 + s * .25], [1, 4.3, 0, 4 + s * .25]] },
  three: { name: 'Three', at: s => [[0, -s * .34, -s * .42, s * .58], [0, s * .34, -s * .42, s * .58], [0, 0, s * .36, s * .58]] }, column: { name: 'Three in a column', two: true, tall: 2.1, at: s => [[0, 0, -s * .8, s * .66], [1, 0, 0, s * .66], [0, 0, s * .8, s * .66]] }, four: { name: 'Quarters', two: true, tall: 1.6, at: s => [[0, -4.5, -s * .5, 8], [1, 4.5, -s * .5, 8], [1, -4.5, s * .5, 8], [0, 4.5, s * .5, 8]] }
};
