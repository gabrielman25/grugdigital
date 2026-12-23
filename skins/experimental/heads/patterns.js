// Cloth patterns. They only repaint pixels of the cloth itself (material m) with p2 and p3, on one strip that closes round the body, arm or leg.
import { hash, noise } from './core.js';
export const PATTERNS = { plain: 'Plain', stripes: 'Stripes', wide: 'Wide stripes', pin: 'Pinstripes', plaid: 'Plaid', check: 'Checks', dots: 'Dots', diamonds: 'Diamonds', zigzag: 'Zigzag', band: 'Chest band', halves: 'Halves', sunset: 'Sunset', tiedye: 'Tie-dye', drip: 'Drip', flames: 'Flames', galaxy: 'Galaxy', flowers: 'Flowers', stars: 'Stars', spots: 'Leopard', tiger: 'Tiger', camo: 'Camo', brocade: 'Brocade', pixels: 'Pixel fade', waves: 'Waves', knit: 'Knit' };
// part: 'body' | 'armR' | 'armL' | 'legR' | 'legL'. Rows line up between body and arms; legs start 12 units lower.
const mod = (a, n) => ((a % n) + n) % n;
export function pattern(s, p, kind, { m = 'body', part = 'body', y0 = 0, y1 = p.h, size = 1, seed = 1 } = {}) {
  if (!kind || kind === 'plain') return; const S = s.S, W = p.w, leg = part.startsWith('leg'), Y0 = leg ? 12 * S : 0, z = Math.max(1, size), k = S * z;
  const put = (x, y, c, t = 0) => p.is(x, y, m) && p.set(x, y, c, t), each = f => { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) if (p.is(x, y, m)) f(x, y, y + Y0); };
  // whole repeats round the strip, so it has no seam
  const per = want => W / Math.max(1, Math.round(W / want));
  switch (kind) {
    case 'stripes': { const n = S === 1 ? 2 + z : 4 * z + 2, w = S === 1 ? (z > 2 ? 2 : 1) : 2 * z; each((x, y, Y) => { if (mod(Y - 1, n) < w) put(x, y, 'p2'); }); break; }
    case 'wide': { const n = S === 1 ? 4 + 2 * (z - 1) : 8 + 4 * (z - 1); each((x, y, Y) => { const q = mod(Y, n); if (q >= n / 2) put(x, y, 'p2'); else if (S === 2 && q === 0) put(x, y, 'p3'); }); break; }
    case 'pin': { const n = S === 1 ? 2 : 2 + 2 * z; each((x, y) => { if (mod(x, n) === (S === 1 ? 1 : n >> 1)) put(x, y, S === 1 ? m : 'p2', S === 1 ? 1 : 0); }); if (S === 1) each((x, y) => { if (mod(x, 4) === 1) put(x, y, 'p2'); }); break; }
    case 'plaid': { const n = S === 1 ? 4 : 8 * (z > 2 ? 2 : 1), a = S === 1 ? 2 : n * .5; each((x, y, Y) => { const u = mod(x, n), v = mod(Y, n), A = S === 1 ? u < 1 : u < a - 2, B = S === 1 ? v < 1 : v < a - 2, l = S === 2 && (u === n - 2 || v === n - 2); if (l) put(x, y, 'p3', A || B ? -1 : 0); else if (A && B) put(x, y, 'p2', -2); else if (A || B) put(x, y, 'p2', 0); }); break; }
    case 'check': { const n = Math.min(4, (S === 1 ? 1 : 2) * (z > 1 ? 2 : 1) * (S === 1 && z < 2 ? 1 : 1)); each((x, y, Y) => { if ((Math.floor(x / n) + Math.floor(Y / n)) % 2) put(x, y, 'p2'); }); break; }
    case 'dots': { const n = S === 1 ? 4 : 4 + 4 * (z > 1); each((x, y, Y) => { const r = Math.floor(Y / (n / 2)), u = mod(x + (r % 2) * n / 2, n), v = mod(Y, n / 2), w = S === 1 ? 1 : z > 1 ? 2 : 1; if (u >= 1 && u < 1 + w && v >= (S === 1 ? 1 : 0) && v < (S === 1 ? 1 : 0) + w) put(x, y, r % 4 < 2 || S === 1 ? 'p2' : 'p3'); }); break; }
    case 'diamonds': { const n = S === 1 ? 4 : 8; each((x, y, Y) => { const u = mod(x, n), v = mod(Y, n), c = n / 2 - .5, d = Math.abs(u - c) + Math.abs(v - c); if (S === 1) { if (d < 1.5) put(x, y, 'p2'); else if (u === 0 && v === 0) put(x, y, 'p3'); } else if (d <= 3) put(x, y, 'p2'); else if (mod(u - v, n) === 4 || mod(u + v + 1, n) === 4) put(x, y, 'p3'); }); break; }
    case 'zigzag': { const n = S === 1 ? 4 : 8, r = S === 1 ? 4 : 10; each((x, y, Y) => { const u = mod(x, n), a = S === 1 ? (u < 2 ? u : 3 - u) : (u < 4 ? u : 7 - u), v = mod(Y + a, r); if (S === 1 ? v === 0 : v < 2) put(x, y, 'p2'); else if (S === 1 ? v === 2 && z > 1 : v === 5 || v === 6 && z > 1) put(x, y, 'p3'); }); break; }
    case 'band': { const a = S === 1 ? 3 : 6, h = S === 1 ? 2 + (z > 1) : 4 + 2 * (z > 1); each((x, y, Y) => { const v = Y - a - (leg ? 12 * S + S : 0); if (v >= 0 && v < h) put(x, y, 'p2'); else if (S === 2 ? v === -2 || v === h + 1 : v === h) put(x, y, S === 1 ? 'p3' : 'p3'); }); break; }
    case 'halves': each((x, y) => { const right = part === 'body' ? x < 8 * S || x >= 20 * S : part.endsWith('R'); if (!right) put(x, y, 'p2'); }); break;
    case 'sunset': { const a = S === 1 ? [5, 8] : [10, 16], top = leg ? 12 * S : 0; each((x, y, Y) => { const v = Y - top + (hash(x >> 0, 3, seed) > .6 && S === 2 ? 1 : 0) * (x % 2); if (v >= a[1]) put(x, y, 'p3'); else if (v >= a[0]) put(x, y, 'p2'); }); break; }
    case 'tiedye': { const cx = part === 'body' ? 8 * S : W * .37, cy = (leg ? 16 : 5) * S; each((x, y, Y) => { let dx = Math.abs(x + .5 - cx); dx = Math.min(dx, W - dx); const a = Math.atan2(Y - cy, dx), d = Math.hypot(dx, Y + .5 - cy) / S + Math.sin(a * 5 + dx / S) * (S === 1 ? .35 : .5), q = mod(Math.floor(d / (1.1 + .35 * z)), 3); if (q) put(x, y, q === 1 ? 'p2' : 'p3'); }); break; }
    case 'drip': { each((x, y, Y) => { const h = hash(S === 1 ? x : x >> 1, 5, seed), l = (leg ? 12 : 0) * S + (S === 1 ? 2 + Math.floor(h * 4) : 3 + Math.floor(h * 9)) + (z - 1) * S; if (Y < l) put(x, y, 'p2', S === 2 && Y === l - 1 ? -1 : 0); }); break; }
    case 'flames': { const b = y1; each((x, y) => { const n = S === 1 ? 4 : 8, u = mod(x, n), T = S === 1 ? [2, 4, 3, 1] : [4, 6, 9, 11, 8, 6, 3, 3], I = S === 1 ? [0, 2, 1, 0] : [0, 2, 4, 6, 4, 2, 0, 0], q = b - 1 - y, g = Math.floor((z - 1) * S); if (q < I[u] + (I[u] ? g : 0)) put(x, y, 'p3'); else if (q < T[u] + g) put(x, y, 'p2'); }); break; }
    case 'galaxy': { const w = per(S === 1 ? 2.4 : 5), n = Math.round(W / w); each((x, y, Y) => { const a = noise((x + .5) / w, Y / (w * .9), seed, n), h = hash(x, Y, seed + 4); if (h > (S === 1 ? .94 : .965)) put(x, y, 'white', 1); else if (a > .62) put(x, y, 'p3'); else if (a > .46) put(x, y, 'p2'); }); break; }
    case 'flowers': { const n = S === 1 ? 4 : 8; each((x, y, Y) => { const i = Math.floor(x / n), j = Math.floor(Y / n), ox = hash(i, j, seed) > .5 ? 1 : 0, oy = hash(i, j, seed + 1) > .5 ? 1 : 0; if (S === 1) { const u = mod(x, n) - ox - ((j % 2) ? 1 : 0), v = mod(Y, n) - oy; if (u === 0 && v === 1 || u === 1 && v === 0 || u === 2 && v === 1 || u === 1 && v === 2) put(x, y, 'p2'); else if (u === 1 && v === 1) put(x, y, 'p3'); } else { const u = mod(x, n) - ox * 2, v = mod(Y + (i % 2) * 4, n) - oy, F = ['.XX..', 'XXXXX', 'XXoXX', '.XXXX', '..XX.'], c = F[v]?.[u]; if (c === 'X') put(x, y, 'p2'); else if (c === 'o') put(x, y, 'p3', 1); else if (v === 0 && u === 4 || v === 4 && u === 0) p.tone(x, y, -2); } }); break; }
    case 'stars': { const n = S === 1 ? 4 : 8; each((x, y, Y) => { const i = Math.floor(x / n), j = Math.floor(Y / n), h = hash(i, j, seed), ox = Math.floor(h * (S === 1 ? 3 : 4)), oy = Math.floor(hash(j, i, seed) * (S === 1 ? 3 : 4)), u = mod(x, n) - ox, v = mod(Y, n) - oy; if (S === 1) { if (!u && !v) put(x, y, h > .4 ? 'p2' : 'p3'); } else { const f = h > .72 ? ['.XX.', 'XX..', 'XX..', '.XX.'] : h > .3 ? ['..X..', '.XXX.', '..X..'].map(r => r.slice(1, 4)) : ['X']; if (f[v]?.[u] === 'X') put(x, y, h > .72 ? 'p3' : 'p2'); } }); break; }
    case 'spots': { const n = S === 1 ? 3 : 6; each((x, y, Y) => { const j = Math.floor(Y / (S === 1 ? 2 : 4)), X = x + (j % 2) * (n >> 1), i = Math.floor(X / n), u = mod(X, n), v = mod(Y, S === 1 ? 2 : 4), h = hash(mod(i, Math.floor(W / n)), j, seed); if (S === 1) { if (v === 0 && u < 2 && h > .25) put(x, y, u === 1 ? 'p2' : 'p3'); } else { const f = h > .6 ? ['.XX.', 'XooX', 'X.o.', '.X..'] : h > .3 ? ['XX..', 'XoX.', '.oX.', '....'] : ['.XX.', '.oX.', '....', 'X...'], c = f[v][u]; if (c === 'X') put(x, y, 'p3'); else if (c === 'o') put(x, y, 'p2'); } }); break; }
    case 'tiger': { each((x, y, Y) => { const n = S === 1 ? 4 : 8, u = mod(x, n), side = Math.min(u, n - 1 - u), j = Math.floor((Y + (S === 1 ? (x >> 2) % 2 : ((x >> 3) % 2) * 2)) / (S === 1 ? 2 : 4)), v = mod(Y + (S === 1 ? (x >> 2) % 2 : ((x >> 3) % 2) * 2), S === 1 ? 2 : 4); if (S === 1) { if (v === 0 && side < 1 + (hash(x >> 2, j, seed) > .5)) put(x, y, 'p2'); } else if (v === (side < 2 ? 1 : 2) && side < 3 + (hash(x >> 3, j, seed) > .5) || v === 1 && side < 2 || v === 2 && side < 1) put(x, y, 'p2'); }); break; }
    case 'pixels': { const top = leg ? 12 * S : 0; each((x, y, Y) => { const v = (Y - top) / (12 * S), h = hash(x >> (z > 2 && S === 2 ? 1 : 0), Y >> (z > 2 && S === 2 ? 1 : 0), seed); if (h < (v - .25) * 1.35) put(x, y, h < (v - .62) * 1.6 ? 'p3' : 'p2'); }); break; }
    case 'waves': { const n = 8 * S / 2, r = S === 1 ? 3 : 6; each((x, y, Y) => { const u = x / n * Math.PI * 2, v = mod(Math.round(Y + Math.sin(u) * (S === 1 ? .6 : 1.4)), r); if (v < (S === 1 ? 1 : 2)) put(x, y, 'p2'); else if (S === 2 && v === 3) put(x, y, 'p3'); }); break; }
    case 'knit': each((x, y, Y) => { if (S === 1) { if ((x + Y) % 2 === 0) p.tone(x, y, -1); } else { const u = mod(x, 4), v = mod(Y + (u === 1 || u === 2 ? 0 : 1), 3); if (v === 0) p.tone(x, y, -1); else if (u === 3 && v === 1) p.tone(x, y, -1); } }); break;
    case 'camo': camo(p, S, seed + (part.charCodeAt(part.length - 1)), y0, y1, m, z); break;
    case 'brocade': damask(p, S, y0, y1, 0, m, m, 'p2'); break;
  }
}
// Woodland camouflage in whole blobs; the strip closes on itself so sides and back meet.
export function camo(p, S, seed, y0, y1, only, z = 1) {
  const step = (S === 1 ? 2.2 : 4.2) * (1 + (z - 1) * .35), n = Math.max(2, Math.round(p.w / step)), w = p.w / n;
  for (let y = y0; y < Math.min(y1, p.h); y++) for (let x = 0; x < p.w; x++) {
    if (only && !p.is(x, y, only)) continue;
    const X = (x + 0.5) / w, Y = (y + 0.5) / step * 1.35, a = noise(X, Y, seed, n), b = noise(X + 9.3, Y + 4.1, seed + 50, n), c = noise(X + 3.7, Y + 8.6, seed + 90, n);
    p.set(x, y, c > 0.68 ? 'camoD' : b > 0.62 ? 'camoC' : a > 0.5 ? 'camoB' : 'camoA', 0);
  }
}
// Lattice with a flower in every field.
const D2 = ['...GG...', '..G..G..', '.G....G.', 'G..GG..G', 'G..GG..G', '.G....G.', '..G..G..', '...GG...'];
export function damask(p, S, y0, y1, off = 0, only, ground = 'robe', gold = 'gold') {
  for (let y = y0; y < y1; y++) for (let x = 0; x < p.w; x++) {
    if (only && !p.is(x, y, only)) continue;
    if (S === 2) { const c = D2[(y + off) % 8][x % 8]; if (c === 'G') p.set(x, y, gold, -1); }
    else { const a = (y + off) % 4, b = x % 4; if (a === 1 && b === 1 || a === 3 && b === 3) p.set(x, y, gold, -1); else if (a === 1 && b === 3 || a === 3 && b === 1) p.set(x, y, ground, 1); }
  }
}
