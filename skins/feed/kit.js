// Pieces that tops share: sleeves, body cloth, collars, fronts, hems, pockets. S = 1 and S = 2 are drawn separately everywhere.
import { FOLDS, applyBody, applyLimb } from './folds.js'; import { pattern } from '../experimental/heads/patterns.js'; import { PATCHES } from '../experimental/heads/prints.js'; import { hash } from '../experimental/heads/core.js';
export const both = f => { f('R'); f('L'); }, sides = 'RFLB', limbs = 'OFIB';
export const all = (a, fn) => { for (const f of 'OFIB') fn(a[f], f); };
export const mir = (p, x, y, m, t = 0, t2 = t) => p.set(x, y, m, t).set(p.w - 1 - x, y, m, t2); // the same pixel on both halves
export const rib = (p, y, h, m) => { for (let j = 0; j < h; j++) for (let x = 0; x < p.w; x++) p.set(x, y + j, m, (x % 2 ? -1 : 0) + (h > 1 && j === 0 ? 1 : 0) + (h > 1 && j === h - 1 ? -1 : 0)); };
export function bareArms(s) {
  const S = s.S; both(side => { const a = s.limb('arm', side); for (const f of 'OFIBTD') a[f].fill('skin'); a.D.fill('skin', -1); a.I.shade(0, 0, S, 12 * S, -1); if (S === 2) all(a, p => p.shade(0, 23, 8, 1, -1)); });
}
const pat = (s, o, p, m, part, y0, y1) => pattern(s, p, o.pat, { m, part, y0, y1, size: o.psize, seed: o.seed });
export const units = (o, d) => o.sleeve ? Math.max(1, Math.min(11, o.sleeve)) : d;
// sleeve down to `len` units. cuff: material, or null. Short ones get a turned hem and stand off the arm.
export function sleeves(s, o, { m = 'body', len = 10, fold = 'sleevePuffy', cuff = 'rib', cuffH, print = true, hem = true, short } = {}) {
  const S = s.S, u = units(o, len), isShort = short ?? u < 6.5, to = Math.round(isShort && S === 2 && !o.sleeve ? u * 2 + 1 : u * S); cuffH ??= S === 1 ? 1 : 3;
  both(side => {
    const a = s.limb('arm', side), M = typeof m === 'string' ? m : m[side]; all(a, p => p.rect(0, 0, 4 * S, to, M)); a.T.fill(M, 1); if (print) { pat(s, o, a.real, M, 'arm' + side, 0, to); if (o.pat === 'halves' && side === 'L') a.T.fill('p2', 1); if (o.pat === 'camo') pat(s, o, a.T, M, 'arm' + side, 0, 4 * S); if (o.pat === 'drip') a.T.fill('p2', 1); }
    if (S === 2 && !isShort) { a.T.shade(0, 0, 8, 1, -1); a.T.shade(7, 0, 1, 8, -1); }
    applyLimb(a, FOLDS[S][isShort ? 'sleeveFlat' : fold], 0, to);
    if (isShort) {
      all(a, p => { if (hem) { p.shade(0, to - 1, 4 * S, 1, -1); if (S === 2) p.shade(0, to - 2, 4 * S, 1, 1); } p.shade(0, to, 4 * S, 1, -1); });
      if (cuff && cuff !== M) all(a, p => p.rect(0, to - S, 4 * S, S, cuff, (x, y) => S === 2 && y === to - 1 ? -1 : 0));
      s.lift('arm' + side, (f, x, y) => f === 'T' || limbs.includes(f) && y < to);
    } else {
      if (cuff) { all(a, p => p.shade(0, to - cuffH - 1, 4 * S, 1, -1)); rib(a.ring, to - cuffH, cuffH, cuff); s.lift('arm' + side, (f, x, y) => limbs.includes(f) && y >= to - cuffH && y < to); }
      all(a, p => p.shade(0, to, 4 * S, 1, -1));
    }
  });
  return to;
}
export function torso(s, o, m = 'body', { print = true, map = 'torsoSoft' } = {}) {
  const S = s.S, b = s.box('body'); for (const f of 'RFLBTD') b[f].fill(m); if (print) pat(s, o, b.ring, m, 'body', 0, 12 * S); b.T.fill(m, 1); b.D.fill(m, -2);
  applyBody(b, FOLDS[S][map], 0, 12 * S); return b;
}
export const ribHem = (s, b, m, h = s.S === 1 ? 1 : 3) => { b.ring.shade(0, 12 * s.S - h - 1, b.ring.w, 1, -1); rib(b.ring, 12 * s.S - h, h, m); s.lift('body', (f, x, y, w, H) => sides.includes(f) && y >= H - h); };
export const plainHem = (s, b) => { if (s.S === 1) b.ring.shade(0, 11, b.ring.w, 1, -1); else for (let x = 0; x < 48; x++) b.ring.tone(x, 22, x % 2 ? -2 : 0).tone(x, 23, -1); };

// ---- necks
export function crew(s, b, m) {
  if (s.S === 1) { b.F.rect(2, 0, 4, 1, m, 0); b.F.set(3, 0, 'skin', -1).set(4, 0, 'skin', -1); b.B.rect(2, 0, 4, 1, m, 0); }
  else { b.F.art(4, 0, ['KSSSSSSK', 'KKSSSSKK', '.KKKKKK.'], { K: m, S: ['skin', -1] }); b.F.shade(5, 3, 6, 1, -1); b.B.rect(4, 0, 8, 1, m, 0).rect(5, 1, 6, 1, m, -1); }
}
export function vee(s, b, m, inner = 'skin') {
  if (s.S === 1) { b.F.art(2, 0, ['MIIM', '.II.', '.MM.'], { M: m, I: [inner, -1] }); b.F.set(3, 1, inner, 0).tone(4, 2, -1); b.B.rect(2, 0, 4, 1, m, 0); }
  else { for (let y = 0; y < 7; y++) { const x = 4 + Math.floor(y / 2); for (let i = x; i < 16 - x; i++) b.F.set(i, y, i === x || i === 15 - x ? m : inner, i === x ? 0 : i === 15 - x ? -1 : y < 1 ? -2 : i === x + 1 ? -1 : 0); } b.F.set(7, 7, m, -1).set(8, 7, m, -1); b.B.rect(4, 0, 8, 1, m, 0).rect(5, 1, 6, 1, m, -1); }
}
// shirt collar: two flaps, skin or shirt between
export function collar(s, b, m, inner = 'skin', { big = false } = {}) {
  if (s.S === 1) { b.F.art(1, 0, ['MMIIMM', big ? 'MM..MM' : 'M....M'], { M: [m, 1], I: [inner, -1] }); b.F.tone(6, 0, -1).shade(1, big ? 2 : 1, 2, 1, big ? -1 : 0); b.B.rect(1, 0, 6, 1, m, 1).shade(1, 1, 6, 1, -1); s.lift('body', (f, x, y) => f === 'B' && y === 0 && x > 0 && x < 7 || f === 'F' && y < (big ? 2 : 1) && x > 0 && x < 7 && x !== 3 && x !== 4 || f === 'F' && y === 1 && (x === 1 || x === 6)); }
  else { const n = big ? 6 : 5; for (let y = 0; y < 4; y++) for (let x = 5 + (y >> 1); x < 11 - (y >> 1); x++) b.F.set(x, y, inner, y ? -1 : -2);
    b.F.art(2, 0, big ? ['MMMM....MMMM', 'MMMMM..MMMMM', 'MMMMM..MMMMM', 'MMMMMMMMMMMM'.slice(0, 5) + '..' + 'MMMMM', 'mMMMM..MMMMm', '.mMM....MMm.', '..m......m..'] : ['MMMM....MMMM', 'MMMM....MMMM', 'MMMMM..MMMMM', '.MMMM..MMMM.', '..mm....mm..'], { M: [m, 1], m: [m, -1] });
    for (const x of [2, 13]) for (let y = 1; y < n - 1; y++) b.F.set(x, y, m, -1); b.B.rect(2, 0, 12, 3, m, (x, y) => y === 2 ? -1 : 1).shade(2, 3, 12, 1, -1); b.R.rect(5, 0, 3, 2, m, 0); b.L.rect(0, 0, 3, 2, m, 0);
    s.lift('body', (f, x, y) => f === 'B' && y < 3 && x > 1 && x < 14 || f === 'F' && y < n && x > 1 && x < 14 && b.F.is(x, y, m) && (x < 7 || x > 8) || f === 'R' && x > 4 && y < 2 || f === 'L' && x < 3 && y < 2); }
}
// standing collar all round
export function stand(s, b, m, { gap = true, h } = {}) {
  const S = s.S; h ??= S === 1 ? 1 : 3; for (let y = 0; y < h; y++) for (let x = 0; x < b.ring.w; x++) { const X = x - 4 * S, in_ = x >= 2 * S && x < 4 * S || x >= 12 * S && x < 14 * S || X >= S && X < 7 * S || x >= 17 * S && x < 23 * S; if (in_) b.ring.set(x, y, m, y === 0 ? 1 : y === h - 1 && S === 2 ? -1 : 0); }
  if (gap) for (let y = 0; y < h; y++) for (let i = 0; i < S; i++) { b.F.set(3 * S + i + (S - 1), y, 'skin', -2); b.F.set(4 * S + i - (S - 1), y, 'skin', -2); }
  b.ring.shade(0, h, b.ring.w, 1, -1); s.lift('body', (f, x, y, w) => sides.includes(f) && y < h && (f === 'F' || f === 'B' ? x >= S && x < w - S && !(gap && f === 'F' && Math.abs(x + .5 - w / 2) < S) : f === 'R' ? x >= 2 * S : x < 2 * S));
}
export function turtle(s, b, m) { const S = s.S; for (let y = 0; y < 2 * S - (S - 1); y++) for (const [p, a, z] of [[b.F, S, 7 * S], [b.B, S, 7 * S], [b.R, 2 * S, 4 * S], [b.L, 0, 2 * S]]) for (let x = a; x < z; x++) if (S === 2 || y < 1) p.set(x, y, m, S === 1 ? (x % 2 ? 0 : 1) : (x % 2 ? -1 : 1) - (y === 2 ? 1 : 0)); b.F.shade(S, S === 1 ? 1 : 3, 6 * S, 1, -1); s.lift('body', (f, x, y, w) => y < (S === 1 ? 1 : 3) && (f === 'F' || f === 'B' ? x >= S && x < 7 * S : f === 'R' ? x >= 2 * S : f === 'L' && x < 2 * S)); }
// folded hood lying on the back
export function hoodDown(s, b, m, cords = 'cord') {
  if (s.S === 1) {
    b.F.rect(1, 0, 6, 1, m, -2); b.F.tone(1, 0, 1).tone(6, 0, 1); if (cords) b.F.set(2, 1, cords, -1).set(2, 2, cords, 0).set(2, 3, cords, -1).set(5, 1, cords, -1).set(5, 2, cords, 0);
    b.B.rect(1, 0, 6, 1, m, 1).rect(1, 1, 6, 1, m, 0).rect(2, 2, 4, 1, m, -2); b.B.set(1, 1, m, -1).set(6, 1, m, -1); s.lift('body', (f, x, y) => f === 'B' && y < 2 && x > 0 && x < 7);
  } else {
    b.F.rect(2, 0, 12, 3, m, (x, y) => y === 0 ? -2 : y === 1 ? 0 : -1); b.F.set(2, 2, m, 0).set(13, 2, m, 0).set(7, 1, m, -2).set(8, 1, m, -2).set(7, 2, m, -2).set(8, 2, m, -2);
    if (cords) for (const x of [5, 10]) { b.F.set(x, 2, 'gold', 0); for (let y = 3; y < 6; y++) b.F.set(x, y, cords, y % 2 ? 0 : -1); b.F.set(x, 6, cords, 1); }
    b.B.rect(2, 0, 12, 4, m, (x, y) => y < 2 ? 1 : 0).rect(3, 4, 10, 1, m, 0).rect(4, 5, 8, 1, m, -1).rect(4, 6, 8, 1, m, -2);
    b.B.set(2, 4, m, -2).set(13, 4, m, -2).set(3, 5, m, -2).set(12, 5, m, -2); for (let y = 0; y < 6; y++) b.B.set(7, y, m, y % 2 ? -1 : -2).set(8, y, m, y < 3 ? 2 : 0);
    s.lift('body', (f, x, y) => f === 'B' && y < 6 && x > 1 + (y > 3) + (y > 4) && x < 14 - (y > 3) - (y > 4));
  }
}
export function furCollar(s, b, m = 'fur') { const S = s.S; const h = S === 1 ? 1 : 3; for (let x = 0; x < b.ring.w; x++) for (let y = 0; y < h + (hash(x, 4) > .6 && S === 2 ? 1 : 0); y++) b.ring.set(x, y, m, Math.round(hash(x, y, 8) * 2 - .6)); b.ring.shade(0, h + 1, b.ring.w, 1, -1); s.lift('body', (f, x, y, w) => sides.includes(f) && y <= h && b[f].is(x, y, m)); b.T.fill(m, 1); }

// ---- fronts
export function zip(s, b, y0 = 0, m = 'zip', y1 = 12 * s.S) { if (s.S === 1) for (let y = y0; y < y1; y++) { b.F.set(4, y, m, y % 2 ? 0 : -1).tone(3, y, y > y0 ? 1 : 0); } else { for (let y = y0; y < y1; y++) b.F.set(7, y, m, y % 2 ? 1 : -2).set(8, y, m, y % 2 ? -2 : 1).tone(6, y, 1).tone(9, y, -1); b.F.set(7, y0, m, 2).set(8, y0, m, 0).set(8, y0 + 1, m, 0); } }
export function buttons(s, b, m, { y0, y1, n, line = 'body' } = {}) {
  if (s.S === 1) { for (let y = y0 ?? 1; y < (y1 ?? 11); y++) b.F.tone(4, y, -2); for (let y = (y0 ?? 1) + 1; y < (y1 ?? 11); y += 2) b.F.set(3, y, m, 0); }
  else { for (let y = y0 ?? 4; y < (y1 ?? 22); y++) b.F.tone(7, y, 1).tone(8, y, -2).tone(9, y, y % 2 ? -1 : 0); for (let y = (y0 ?? 4) + 2; y < (y1 ?? 22) - 1; y += n || 4) b.F.set(7, y, m, 1).set(7, y + 1, m, -2); }
}
// jacket worn open over a shirt: the two halves go to the outer layer, the shirt is drawn below them. Call last.
export function openFront(s, b, { edge = 'rib', tee = 'tee', w = s.S === 1 ? 2 : 6 } = {}) {
  const S = s.S;
  if (S === 1) {
    if (edge) for (let y = 1; y < 12; y++) b.F.set(2, y, edge, y % 2 ? 0 : -1).set(5, y, edge, y % 2 ? -1 : -2);
    s.lift('body', (f, x, y) => 'RLB'.includes(f) || f === 'F' && (x < 3 || x > 4)); const F = b.F; F.rect(3, 0, 2, 12, tee, 0); F.set(3, 0, tee, -1).set(4, 0, tee, -1); F.rect(2, 1, 1, 10, tee, -1).rect(5, 1, 1, 10, tee, -1); F.set(3, 11, tee, -1).set(4, 11, tee, -1).tone(4, 6, -1).tone(3, 9, -1);
  } else {
    for (let y = 2; y < 24; y++) { if (edge) b.F.set(4, y, edge, y % 2 ? 0 : -2).set(11, y, edge, y % 2 ? 0 : -2); if (edge && y < 21) b.F.tone(3, y, 1).tone(12, y, -1); }
    s.lift('body', (f, x, y) => 'RLB'.includes(f) || f === 'F' && (x < 5 || x > 10));
    for (let y = 0; y < 24; y++) for (let x = 3; x < 13; x++) b.F.set(x, y, tee, x < 6 || x > 11 ? -1 : 0);
    b.F.rect(5, 0, 6, 1, tee, -2).rect(6, 1, 4, 1, tee, -1); b.F.fold([[9, 8], [7, 9]]).fold([[6, 14], [9, 16]]).fold([[9, 19], [7, 20]]); b.F.shade(3, 22, 10, 2, -1);
  }
}
// ---- pockets
export function slantPockets(s, b, m, tone = 0) { if (s.S === 1) b.F.set(1, 8, m, tone).set(6, 8, m, tone).set(1, 7, m, tone); else b.F.art(2, 14, ['..R', '..R', '.R.', '.R.', 'R..'], { R: [m, tone] }).art(11, 14, ['R..', 'R..', '.R.', '.R.', '..R'], { R: [m, tone] }).shade(5, 14, 1, 3, -1).shade(10, 14, 1, 3, -1); }
export function chestPockets(s, b, m = 'body', { y, flap = 1, one = false, stitch } = {}) {
  const S = s.S; y ??= S === 1 ? 4 : 7;
  for (const q of one ? [1] : [0, 1]) if (S === 1) { const x = q ? 5 : 1; b.F.rect(x, y, 2, 1, m, flap); b.F.rect(x, y + 1, 2, 1, m, -2); if (stitch) b.F.set(x + (q ? 0 : 1), y, stitch, 0); }
  else { const x = q ? 10 : 2; b.F.rect(x, y, 4, 2, m, flap).rect(x, y + 2, 4, 1, m, -2).rect(x, y + 3, 4, 3, m, 0).rect(x, y + 6, 4, 1, m, -2); b.F.set(x, y + 3, m, -1).set(x, y + 4, m, -1).set(x + 3, y + 3, m, -1).set(x + 3, y + 4, m, -1); if (stitch) b.F.set(x + 1, y + 1, stitch, 1).set(x + 2, y + 1, stitch, 0); }
}
// ---- badges and arm marks, after everything else of the garment
export const DINO_S = ['..XX.', '..XXX', '...XX', 'X.XXX', 'XXXXX', 'X..XX'];
export function chestMark(s, b, kind, S = s.S) { if (!kind || kind === 'none') return; s.with('stick', () => { if (kind === 'dino') { if (S === 1) b.F.set(6, 3, 'ink', 1).set(6, 4, 'ink', 0); else b.F.art(10, 6, DINO_S, { X: 'ink' }); } else { const q = PATCHES[kind]; if (!q) return; if (S === 1) b.F.rect(5, 2, 2, 2, 'k' + q.bg, (x, y) => y === 2 ? 1 : 0); else b.F.rect(9, 5, 6, 6, 'k' + q.bg, 0).art(10, 6, q[2].map(r => r.slice(0, 5)).slice(0, 5), { X: 'k' + q.fg }).tone(9, 5, 0); } }); }
export const ARM_MARKS = { none: 'None', rainbow: 'Rainbow band', stripes: 'Two stripes', side: 'Side stripes', star: 'Star patch', ghost: 'Ghost patch', heart: 'Heart patch', bolt: 'Bolt patch', cog: 'Cog patch', pad: 'Game patch', gem: 'Gem patch' };
export function armMark(s, kind, end) {
  if (!kind || kind === 'none') return; const S = s.S; s.with('stick', () => {
    if (kind === 'side') return both(q => { const a = s.limb('arm', q); if (S === 1) a.O.rect(1, 0, 1, end, 'ink', 0).rect(2, 0, 1, end, 'ink', -1); else a.O.rect(2, 0, 1, end, 'ink', 0).rect(5, 0, 1, end, 'ink', 0); });
    if (kind === 'stripes') return both(q => { const a = s.limb('arm', q); if (end < 7 * S) return; for (const y of S === 1 ? [4, 6] : [9, 12]) a.ring.rect(0, y, a.ring.w, S === 1 ? 1 : 2, 'ink', 0); });
    const a = s.limb('arm', 'L');
    if (kind === 'rainbow') { if (end < 7 * S) return; if (S === 1) ['kY', 'kO', 'kP'].forEach((m, j) => a.ring.rect(0, 4 + j, a.ring.w, 1, m, 0)); else ['kY', 'kO', 'kR', 'kP'].forEach((m, j) => a.ring.rect(0, 9 + j * 2, a.ring.w, 2, m, 0)); return; }
    const q = PATCHES[kind]; if (!q || end < (S === 1 ? 4 : 9)) return; const y = end < 6 * S ? 1 : 5;
    if (S === 1) a.O.rect(1, end < 6 ? 1 : 3, 2, 2, 'k' + q.bg, (x, Y) => Y === (end < 6 ? 1 : 3) ? 1 : 0); else a.O.rect(0, y, 7, 7, 'k' + q.bg, (x, Y) => Y === y ? 1 : Y === y + 6 ? -1 : 0).art(1, y + (q[2].length > 4 ? 1 : 2), q[2], { X: 'k' + q.fg });
  });
}
// ---- cloth that hangs from the waist over the legs: robes, tunics, coats, dresses, tabards
// len in units, open: how far the front parts, faces: which sides it covers
export function hang(s, o, { m = 'body', len = 6, open = 0, print = true, trim, trimH, faces = 'OFIB', folds = true, inner, side = 0 } = {}) {
  const S = s.S, H = Math.round(len * S); trimH ??= S === 1 ? 1 : 2;
  s.with(0, () => both(q => {
    const a = s.limb('leg', q), cut = (f, x, y) => { if (!faces.includes(f)) return true; if (f === 'F' && open) { const g = (open > 1 ? open : .5 + open * 3.2 * (y / H)) * S; return x >= 4 * S - g; } if (f === 'O' && side && y > H - side * S) return Math.abs(x + .5 - 2 * S) < (y - (H - side * S)) / 2 + .6; return false; };
    const t = o.pat, tmp = {}; // paint the whole hang on the outer layer only
    const L = s.limb('leg', q, 1), base = s.limb('leg', q, 0);
    all(L, (p, f) => p.rect(0, 0, 4 * S, H, m)); if (print) pattern(s, L.real, t, { m, part: 'leg' + q, y0: 0, y1: H, size: o.psize, seed: o.seed });
    if (folds) all(L, (p, f) => { for (let y = 0; y < H; y++) for (let x = 0; x < 4 * S; x++) { const c = S === 1 ? '.-.+' : '..-.++.-', k = c[x % c.length]; p.tone(x, y, y < S ? 0 : k === '+' ? 1 : k === '-' ? -1 : 0); } }); L.I.shade(0, 0, 4 * S, H, -1);
    if (trim) all(L, p => { p.rect(0, H - trimH, 4 * S, trimH, trim, (x, y) => S === 2 && y === H - 1 ? -1 : S === 2 ? 1 : 0); }); else all(L, p => p.shade(0, H - 1, 4 * S, 1, -1));
    all(L, (p, f) => { for (let y = 0; y < H; y++) for (let x = 0; x < 4 * S; x++) if (cut(f, x, y)) p.clear(x, y); });
    if (open && trim && faces.includes('F')) for (let y = 0; y < H; y++) for (let x = 4 * S - 1; x >= 0; x--) if (L.F.get(x, y)) { L.F.set(x, y, trim, 0); if (S === 2) L.F.set(x - 1, y, trim, 1); break; }
    // below it: its own lining at the front gap, soft shadow under the hem
    if (inner) { if (open) base.F.rect(0, 0, 4 * S, H, inner, -1); base.I.rect(0, 0, 4 * S, H, m, -2); } all(base, (p, f) => { if (faces.includes(f)) p.shade(0, H, 4 * S, 1, -1); });
  }));
}
export function belt(s, m, { y, h, buckle = 'gold' } = {}) {
  const S = s.S, b = s.box('body'); h ??= S === 1 ? 1 : 3; y ??= 12 * S - h - (S === 1 ? 0 : 1);
  s.with('over', () => { b.ring.rect(0, y, b.ring.w, h, m, (x, Y) => h > 1 ? Y === y ? 1 : Y === y + h - 1 ? -2 : 0 : 0); if (buckle) { if (S === 1) b.F.set(3, y, buckle, 1).set(4, y, buckle, 0); else b.F.art(6, y - (h > 2 ? 1 : 0), ['GGGG', 'GbbG', 'GbbG', 'GbbG', 'GGGG'].slice(0, h + 2 > 5 ? 5 : h + 2), { G: [buckle, 1], b: [m, -2] }); } });
  s.with('stick', () => b.ring.shade(0, y + h, b.ring.w, 1, -1));
}
// plain hands in gloves, no fingers
export function glove2(s, m, from = 9) { const S = s.S; both(q => { const a = s.limb('arm', q); all(a, p => p.rect(0, from * S + (S - 1), 4 * S, (12 - from) * S - (S - 1), m, (x, y) => S === 2 && y === 23 ? -1 : 0)); a.D.fill(m, -1); a.I.shade(0, from * S, S, (12 - from) * S, -1); }); }
