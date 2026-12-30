// Hair. A style is a length for every place round the head, on the base and on the raised layer, plus a way of painting strands.
// Places count from the middle of the face (0) over the temples (4), the ears (8) and behind them (12) to the middle of the back (16), in units.
import { hash } from '../core.js'; import { MORE_HAIR, HAIR_INFO } from './hair2.js'; import { wearHat } from './hatkit.js';
export const dist = (x, S) => { const u = (x + .5) / S - 12, a = Math.abs(u); return [Math.min(a, 32 - a), u < 0 && a < 16 ? -1 : 1]; }; // side -1 = left as you look at it
const at = (pts, d) => { let a = pts[0]; for (const b of pts) { if (d <= b[0]) { const k = b[0] === a[0] ? 0 : (d - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * k; } a = b; } return a[1]; };
// pts: [[place, rows]...], or { l, r } when the two sides differ. jag: how uneven the ends are
export function lens(S, pts, { jag = .5, seed = 3, add = 0, max = 8, lock = false } = {}) {
  const out = []; for (let x = 0; x < 32 * S; x++) { const [d, q] = dist(x, S), P = Array.isArray(pts) ? pts : q < 0 ? pts.l : pts.r, v = at(P, d); if (v <= 0) { out.push(0); continue; }
    if (S === 2 && lock && v < 7.9) { const [k, w, i] = lockAt(x), e = Math.min(k, w - 1 - k); out.push(Math.max(1, Math.min(max * S, Math.round((v + add) * S - (hash(i, seed) - .4) * jag * 4 + Math.min(e, 2) - 1 - (jag < .3 ? Math.min(e, 1) - 1 : 0))))); continue; }
    const j = S === 1 ? (hash(x, seed) > .62 ? -1 : 0) * (jag > .3 ? 1 : 0) : -Math.round(hash(x >> (jag > 1 ? 1 : 0), seed) * jag * 2.2); out.push(Math.max(0, Math.min(max * S, Math.round((v + add) * S) + (v >= 7.9 && jag < .4 ? 0 : j)))); }
  return out;
}
const pick = (rows, x, y) => { const r = rows[((y % rows.length) + rows.length) % rows.length], c = r[((x % r.length) + r.length) % r.length]; return c === '+' ? 1 : c === '#' ? 2 : c === '-' ? -1 : c === '=' ? -2 : 0; };
// 16x: hair falls in locks, 3 to 6 pixels wide, each lit along one edge and dark along the other. For every place round the head: how far into
// its lock, how wide the lock is, and which one it is
const LOCKS = seed => { const out = []; let x = 0, i = 0; while (x < 64) { let w = 3 + Math.floor(hash(i, seed, 71) * 3.6); if (64 - x - w < 3) w = 64 - x; for (let k = 0; k < w; k++) out.push([k, w, i]); x += w; i++; } return out; };
const LOCK = LOCKS(3), lockAt = x => LOCK[((x % 64) + 64) % 64];
const lockTone = (x, y, bend = 0) => { const X = x + (bend ? Math.round(Math.sin((y + lockAt(x)[2]) * .7) * bend) : 0), [k, w, i] = lockAt(X), h = hash(i, 5), s = 2 + Math.floor(h * 3); return (k === 0 ? (h > .35 ? 1 : 0) : k === w - 1 ? (h > .3 ? -2 : -1) : k === w - 2 && w > 4 ? -1 : 0) + (y >= s && y < s + 2 && k < w - 1 ? 1 : 0) + (y > 9 && k > 0 && k < w - 1 && hash(i, y >> 2, 6) > .7 ? -1 : 0); };
const CURL = { 1: ['+.-.', '-..-', '.-+.', '..--'], 2: ['.++.-...', '+..--.-.', '+.-..-.-', '.--.++.-', '....+..-', '-.--..--', '..-.---.', '-...-..-'] };
// tone of one hair pixel. x runs round the head, y down
export const TEX = {
  strand: { 1: (x, y) => pick(['.-.+.-..'], x, 0) + (y === 1 + (hash(x, 7) > .5) ? 1 : 0), 2: (x, y) => lockTone(x, y) },
  shine: { 1: (x, y) => (y === 1 && x % 4 !== 1 ? 2 : 0) + pick(['..-...-.'], x, 0), 2: (x, y) => { const [k, w, i] = lockAt(x), z = Math.abs(k - (w >> 1)), a = 2 + z + (i % 2); return (y >= a && y < a + 2 ? 2 : 0) + (k === w - 1 ? -1 : 0); } },
  curl: { 1: (x, y) => { const c = CURL[1][y & 3][(x + (y >> 2) * 2) & 3]; return c === '+' ? 2 : c === '-' ? -1 : 0; }, 2: (x, y) => { const c = CURL[2][y & 7][(x + (y >> 3) * 4) & 7]; return c === '+' ? 2 : c === '-' ? -1 : 0; } },
  coil: { 1: (x, y) => (x + y * 3) % 5 === 0 ? 1 : (x * 3 + y) % 4 === 1 ? -1 : 0, 2: (x, y) => pick(['.+-.', '+.-.', '--.+', '..+-'], x + (y >> 2) * 2, y) },
  wave: { 1: (x, y) => pick(['.+.-', '..-.'], x + (y >> 1), y >> 1), 2: (x, y) => lockTone(x, y, 1.4) },
  spike: { 1: (x, y) => pick(['+.-', '.-+'], x + y, y), 2: (x, y) => pick(['+..-.', '.+.-.', '..+.-', '-.+..'], x + (y >> 1), y) },
  braid: { 1: (x, y) => x % 2 ? -2 : y % 2 ? 1 : 0, 2: (x, y) => x % 4 === 3 ? -3 : pick(['+.-', '-+.', '.-+'].map(r => r), x % 4, y >> 0) + (y % 3 === 2 ? -1 : 0) },
  loc: { 1: (x, y) => x % 2 ? -1 - (y % 3 === 1) : 1 - (y % 3 === 0), 2: (x, y) => x % 3 === 2 ? -3 : (x % 3 === 0 ? 1 : 0) - (y % 4 === (x / 3 | 0) % 4 ? 1 : 0) },
  slick: { 1: (x, y) => y % 2 ? -1 : y === 2 ? 1 : 0, 2: (x, y) => pick(['+', '.', '-', '.'], 0, y + (x >> 3) % 2) + (y === 4 ? 1 : 0) },
  buzz: { 1: (x, y) => (x + y) % 2 ? 0 : -1, 2: (x, y) => hash(x, y, 2) > .6 ? 1 : hash(x, y, 2) < .25 ? -1 : 0 },
  row: { 1: (x, y) => x % 2 ? 1 : -2, 2: (x, y) => x % 4 === 3 ? -3 : (y % 2 ? 1 : 0) - (x % 4 === 2 ? 1 : 0) },
};
// base, out: lengths. tex: strands. mat for shaved parts. Options: part (where the parting runs), top 'strand' | 'curl' ..., back: rows that go on down the back, front: locks on the chest
const S0 = [[0, 1.6], [3, 2], [4, 3.4], [6, 3.6], [8, 3.4], [10, 4.4], [12, 6], [16, 6.4]];
export const HAIR = {
  short: { name: 'Short', base: S0, out: [[0, 1.4], [4, 1.8], [5, 2.4], [9, 2.4], [12, 4], [16, 4]], tex: 'strand' },
  crop: { name: 'Crop', base: [[0, 2.4], [4, 2.4], [4.1, 3.6], [8, 3.4], [12, 5.6], [16, 6]], out: [[0, 2], [4, 2], [5, 1.4], [16, 2]], tex: 'spike', jag: .9 },
  buzz: { name: 'Buzz cut', base: [[0, 1.5], [3.5, 1.7], [4, 3.6], [7, 3.4], [9, 4.4], [12, 6], [16, 6.2]], tex: 'buzz', stub: true },
  fade: { name: 'High fade', base: [[0, 1.4], [4, 1.6], [4.1, 2], [16, 2]], fade: [[3.9, 0], [4, 4], [8, 4], [12, 5.6], [16, 6]], out: [[0, 1.3], [16, 1.6]], tex: 'curl', jag: .2 },
  flattop: { name: 'Flat top', base: [[0, 1.6], [4, 1.8], [4.1, 2.4], [16, 2.4]], fade: [[3.9, 0], [4, 4], [8, 4], [12, 5.6], [16, 6]], out: [[0, 1.9], [16, 1.9]], tex: 'coil', jag: 0 },
  curls: { name: 'Curls', base: [[0, 2], [3, 2], [4, 4.6], [8, 4.6], [10, 5.5], [12, 7], [16, 7]], out: [[0, 1.6], [3, 2], [4, 3.4], [8, 4.4], [12, 5.8], [16, 6.4]], tex: 'curl', jag: .9 },
  afro: { name: 'Afro', base: [[0, 2.2], [3, 2.6], [4, 5.4], [9, 6], [12, 7.5], [16, 7.5]], out: [[0, 2], [3, 2.6], [4, 5], [8, 6.4], [12, 7.4], [16, 7.6]], tex: 'coil', jag: .6, puff: true },
  spikes: { name: 'Spikes', base: S0, out: [[0, 2.4], [2, 2], [4, 3], [6, 3.6], [9, 4], [12, 5.4], [16, 5.6]], tex: 'spike', teeth: true },
  wild: { name: 'Wild spikes', base: [[0, 2], [4, 4.6], [8, 5], [12, 8], [16, 8]], out: [[0, 3], [3, 3.6], [4, 5.4], [8, 6.6], [12, 8], [16, 8]], tex: 'spike', teeth: true, back: 2 },
  side: { name: 'Side part', base: S0, out: { l: [[0, 2], [3, 2.8], [4, 3.4], [8, 2.6], [12, 4], [16, 4.4]], r: [[0, 1.6], [2, 1], [4, 1.2], [8, 2.4], [12, 4], [16, 4.4]] }, tex: 'strand', part: 10 },
  slick: { name: 'Slicked back', base: [[0, 1], [3, 1.2], [4, 3], [8, 3.2], [12, 6], [16, 6.6]], out: [[0, .9], [4, 1], [8, 2.4], [12, 4.4], [16, 5]], tex: 'slick', jag: .2, combed: true },
  quiff: { name: 'Quiff', base: [[0, 1.4], [4, 1.6], [4.1, 3.4], [8, 3.4], [12, 5.8], [16, 6]], out: [[0, 1.7], [3, 1.5], [4, 1.2], [8, 1], [16, 1.4]], tex: 'shine', jag: .6, part: 0 },
  curtain: { name: 'Curtains', base: [[0, 1], [1, 1.6], [3, 3], [4, 4.6], [8, 5], [12, 6.6], [16, 6.8]], out: [[0, .8], [1, 1.8], [2.5, 3], [3.4, 4], [4, 5], [6, 5], [9, 4.6], [12, 6], [16, 6]], tex: 'strand', part: 8 },
  bowl: { name: 'Bowl cut', base: [[0, 3], [4, 3], [4.1, 4.4], [12, 4.6], [16, 4.8]], out: [[0, 2.9], [16, 3.8]], tex: 'shine', jag: .1 },
  sweep: { name: 'Long fringe', base: [[0, 2], [4, 5], [8, 5.6], [12, 7.4], [16, 7.4]], out: { l: [[0, 2.8], [1, 3.4], [2.6, 5], [3.4, 6.2], [4, 6.6], [8, 6], [12, 7], [16, 7]], r: [[0, 2.4], [2, 1.8], [4, 2.4], [5, 5], [8, 5.6], [12, 7], [16, 7]] }, tex: 'strand', part: 11 },
  mohawk: { name: 'Mohawk', base: [[0, 1.6], [1.2, 1.6], [1.4, 0], [14.6, 0], [14.8, 7], [16, 7]], fade: [[1.2, 1.5], [4, 2], [4.1, 3.8], [8, 3.6], [12, 5.6], [16, 6]], out: [[0, 1.4], [1.1, 1.2], [1.3, 0], [14.6, 0], [14.8, 6], [16, 7]], tex: 'spike', strip: true, jag: .3 },
  mullet: { name: 'Mullet', base: [[0, 2], [4, 3.4], [8, 3.6], [10, 6], [12, 8], [16, 8]], out: [[0, 1.8], [4, 2.2], [8, 2.4], [10, 5], [12, 8], [16, 8]], tex: 'wave', back: 2 },
  bob: { name: 'Bob', base: [[0, 3], [2.6, 3], [3, 5], [4, 8], [16, 8]], out: [[0, 2.7], [2.9, 2.7], [3.1, 6.4], [4, 7.4], [16, 7.6]], tex: 'strand', part: 4, jag: .6 },
  hime: { name: 'Straight fringe', base: [[0, 3], [3, 3], [3.4, 6], [4, 8], [16, 8]], out: [[0, 2.8], [3, 2.8], [3.1, 6.2], [6, 6.2], [6.1, 8], [16, 8]], tex: 'shine', jag: .1, back: 5 },
  long: { name: 'Long', base: [[0, 1.2], [2, 2], [3, 3.6], [4, 7], [5, 8], [16, 8]], out: [[0, 1], [2, 1.8], [3, 3.4], [4, 7], [5, 8], [16, 8]], tex: 'strand', part: 7, back: 5, front: 3 },
  waves: { name: 'Long waves', base: [[0, 1.6], [2, 2.2], [3, 4], [4, 8], [16, 8]], out: { l: [[0, 1.4], [2, 3], [3, 5], [4, 8], [16, 8]], r: [[0, 1.2], [2, 1.6], [3, 3.6], [4, 7], [5, 8], [16, 8]] }, tex: 'wave', part: 10, back: 4, front: 2 },
  ponytail: { name: 'Ponytail', base: [[0, 1.4], [3, 2], [4, 4.4], [8, 4], [10, 5], [16, 6]], out: { l: [[0, 1.6], [2, 2], [3.6, 3.6], [4, 2.4], [8, 1.6], [16, 2]], r: [[0, 1.2], [3, 1.2], [4, 1.8], [8, 1.6], [16, 2]] }, tex: 'strand', part: 10, tail: 'back' },
  pigtails: { name: 'Pigtails', base: [[0, 2.4], [3, 2.4], [4, 4.4], [8, 4], [12, 5.6], [16, 6]], out: [[0, 2.2], [3.4, 2.2], [4, 2], [16, 1.6]], tex: 'strand', part: 8, tail: 'sides', front: 4, frontIn: true },
  buns: { name: 'Space buns', base: [[0, 2.2], [3, 2.4], [4, 4.6], [8, 4], [12, 5.6], [16, 6]], out: [[0, 2], [3, 2.2], [4, 1.4], [16, 1.2]], tex: 'strand', part: 8, tail: 'buns', tight: true },
  bun: { name: 'Top bun', base: [[0, 1], [3, 1.4], [4, 4], [8, 3.6], [12, 5.4], [16, 5.8]], out: { l: [[0, 0], [3, 0], [3.2, 5], [4, 4], [4.4, 0], [16, 0]], r: [[0, 0], [16, 0]] }, tex: 'slick', tail: 'bun', jag: .2, tight: true },
  braids: { name: 'Box braids', base: [[0, 1.4], [3, 1.8], [4, 6], [6, 8], [16, 8]], out: [[0, 1], [2.9, 1], [3, 6], [4, 8], [16, 8]], tex: 'braid', jag: 0, back: 5, front: 4, beads: true },
  locs: { name: 'Locs', base: [[0, 2], [3, 2.6], [4, 6], [16, 7.6]], out: [[0, 2.4], [2, 2.6], [3, 4.6], [4, 6], [8, 7], [16, 7.6]], tex: 'loc', jag: .9 },
  rows: { name: 'Cornrows', base: [[0, 1.3], [3, 1.5], [4, 3.6], [8, 3.6], [12, 6], [16, 7]], tex: 'row', jag: 0, cornrow: true, back: 2 },
  bald: { name: 'None', none: true },
};
for (const k in MORE_HAIR) HAIR[k] = MORE_HAIR[k]; for (const k in HAIR_INFO) if (HAIR[k]) Object.assign(HAIR[k], { shelf: HAIR_INFO[k][0], words: HAIR_INFO[k][1] });
const LOCKED = ['strand', 'shine', 'wave'];
export const HAIR_FX = { plain: 'One color', tips: 'Tips', ombre: 'Half and half down', streaks: 'Front streaks', split: 'Split', roots: 'Roots', lights: 'Highlights' };
import { cut, stamp } from './female-hair.js';
export function drawHair(s, h, o1, H, hat) {
  if (cut(H.hair)) return stamp(s, H, false);
  const st = HAIR[H.hair] || HAIR.short; if (st.none) return st; const S = s.S, seed = H.hseed || 3, add = (H.length || 0) * .5;
  const tex = TEX[st.tex][S], fx = H.fx || 'plain', n = 32 * S;
  const mat = (x, y, len, top) => {
    if (fx === 'plain') return 'hair'; if (fx === 'split') return (top ? x < 4 * S : x < 12 * S || x >= 28 * S) ? 'hair' : 'hair2';
    if (top) return fx === 'roots' ? 'hair2' : fx === 'streaks' && y > 5 * S && (x < 2 * S || x >= 6 * S) ? 'hair2' : fx === 'lights' && (x % (4 * S)) < S ? 'hair2' : 'hair';
    const [d] = dist(x, S); if (fx === 'tips') return y >= len - (len > 5 * S ? 2 : 1) * S - (x % 2) * (S - 1) ? 'hair2' : 'hair'; if (fx === 'ombre') return y >= Math.max(1.5 * S, Math.min(len, 8 * S) * .5 + (hash(x, 9) > .5 ? 1 : 0) * (S - 1)) ? 'hair2' : 'hair'; if (fx === 'roots') return y < S + (hash(x, 9) > .5 ? 1 : 0) ? 'hair2' : 'hair'; if (fx === 'streaks') return d > 2 && d < (S === 1 ? 4 : 4.6) ? 'hair2' : 'hair'; if (fx === 'lights') return x % (4 * S) < S ? 'hair2' : 'hair'; return 'hair';
  };
  const lim = t => Math.max(-3, Math.min(2, t));
  const ring = (r, len, from = () => 0, stub) => { for (let x = 0; x < n; x++) for (let y = from(x); y < len[x]; y++) r.set(x, y, stub ? 'stub' : mat(x, y, len[x]), lim(tex(x, y) - (y === len[x] - 1 && !stub ? 1 : 0))); };
  const topTone = (x, y) => { const c = Math.min(x, y, 8 * S - 1 - x, 8 * S - 1 - y); if (['curl', 'coil', 'spike', 'buzz'].includes(st.tex)) return tex(x, y + 3); if (st.combed || st.tail === 'bun') return S === 1 ? (x % 2 ? -1 : 0) : pick(['+..-'], x, 0); if (['braid', 'loc', 'row'].includes(st.tex)) return tex(x, y); if (S === 2) { const [k, w, i] = lockAt(x + 16); return (k === 0 ? 1 : k === w - 1 ? -2 : 0) + (y > 8 + (i * 5) % 5 && y < 11 + (i * 5) % 5 && k < w - 1 ? 1 : 0) - (y < 4 && k === 1 ? 1 : 0); } return pick(['.-.+.-..'], x, 0) + (c === S ? 1 : 0); };
  const add2 = st.stub || st.cornrow ? 0 : add, base = lens(S, st.base, { jag: (st.jag ?? .5) * .8, seed, lock: LOCKED.includes(st.tex), add: add2 * (st.fade ? 0 : 1) });
  if (st.fade) { const f = lens(S, st.fade, { jag: .3, seed: seed + 5 }); for (let x = 0; x < n; x++) for (let y = 0; y < f[x]; y++) h.ring.set(x, y, 'stub', S === 1 ? (y > 2 ? 1 : 0) : (y > f[x] - 3 ? 1 : 0) + ((x + y) % 2 && y > f[x] - 4 ? 1 : 0)); for (let y = 0; y < 8 * S; y++) for (let x = 0; x < 8 * S; x++) h.T.set(x, y, 'stub', 0); }
  const loose = !st.back && !st.tail && st.base[st.base.length - 1][1] < 7.9; // under a hat, short hair lies flat and stops above the neck
  if (hat && loose) for (let x = 0; x < n; x++) if (dist(x, S)[0] > 5) base[x] = Math.min(base[x], Math.round((dist(x, S)[0] < 9.4 ? 4.6 : 6.3) * S) - (S === 2 ? x % 3 % 2 : 0));
  ring(h.ring, base, undefined, st.stub);
  const parts = (p, y) => { if (st.part === undefined || st.part === null) return; const x = Math.round(st.part * S / 2) - (S === 1 ? 0 : 1); for (let j = 2 * S; j < 8 * S; j++) p.tone(x, j, -2); };
  const paintTop = (p, keep = () => true) => { for (let y = 0; y < 8 * S; y++) for (let x = 0; x < 8 * S; x++) if (keep(x, y)) p.set(x, y, st.stub ? 'stub' : mat(x, y, 0, true), lim(topTone(x, y))); };
  const strip = st.strip ? x => Math.abs(x + .5 - 4 * S) < 1.4 * S - (S === 1 ? .4 : 0) : null; paintTop(h.T, strip ? (x => strip(x)) : undefined); if (!strip) parts(h.T);
  for (let x = 0; x < n; x++) if (base[x] < 8 * S) h.ring.tone(x, base[x], -1);
  let out = null;
  if (st.out) {
    out = lens(S, st.out, { jag: st.jag ?? .5, seed: seed + 11, add, lock: LOCKED.includes(st.tex) }); if (st.teeth) for (let x = 0; x < n; x++) { const k = S === 1 ? [0, -1, -2, -1][x % 4] : [0, -1, -3, -4, -2, -1, 0, 1][(x + seed) % 8]; out[x] = Math.max(S, Math.min(8 * S, out[x] + k)); }
    if (st.fade && !st.strip) for (let x = 0; x < n; x++) out[x] = Math.max(1, out[x]);
    if (!st.strip) { if (st.puff) for (let x = 0; x < n; x++) out[x] = Math.min(out[x], 8 * S); }
    if (hat && loose) for (let x = 0; x < n; x++) if (dist(x, S)[0] > 4) out[x] = 0;
    if (st.tight) for (let x = 0; x < n; x++) if (dist(x, S)[0] > 4.4) out[x] = 0; // pulled tight: only the fringe is raised, so what is tied up stands out
    ring(o1.ring, out); const edge = st.tight ? (x, y) => y >= 8 * S - (S + (S === 2 ? hash(x >> 1, 3) > .5 : 0)) && out[8 * S + x] > 2 * S : null; paintTop(o1.T, edge || (strip ? (x => strip(x)) : undefined)); if (!strip && !st.tight) parts(o1.T);
    // a soft shadow of the raised hair on what is below it
    for (let x = 0; x < n; x++) if (out[x] < 8 * S && out[x] >= base[x]) h.ring.tone(x, out[x], -1);
  }
  if (st.more) wearHat(s, { art: k => st.more(k, H) }, H); tails(s, o1, st, H, tex, mat); return { ...st, lens: out || base };
}
function tails(s, o, st, H, tex, mat) {
  const S = s.S, T = 'tie', put = (p, x, y, w, l, taper = true) => { for (let j = 0; j < l; j++) for (let i = 0; i < w; i++) { const e = S === 2 && taper && (j > l - 3 && (i === 0 || i === w - 1) || j === l - 1 && i < 2) || S === 1 && taper && j === l - 1 && i === 0; if (!e) p.set(x + i, y + j, H.fx === 'tips' && j > l - 1 - 2 * S || H.fx === 'ombre' && j > l / 2 ? 'hair2' : 'hair', (i === 0 || i === w - 1 ? -1 : 0) + (i === 1 && w > 2 ? 1 : 0) + (S === 2 && (j + i) % 5 === 0 ? -1 : 0)); } };
  if (st.tail === 'back') { const l = Math.min(8, 6 + (H.length || 0) * .5) * S; if (S === 1) { put(o.B, 2, 2, 4, 6); o.B.rect(2, 1, 4, 1, T, 0); } else { put(o.B, 4, 4, 8, 12); o.B.rect(5, 2, 6, 2, T, (x, y) => y === 2 ? 1 : -1); } }
  if (st.tail === 'sides') for (const [p, m] of [[o.R, 0], [o.L, 1]]) { const w = 3 * S, x = m ? 3 * S : 2 * S; put(p, x, 3 * S, w, 5 * S, false); if (S === 1) p.rect(x, 2, 3, 1, T, 0); else p.rect(x + 1, 4, 4, 2, T, (x, y) => y === 4 ? 1 : -1); }
  if (st.tail === 'buns') for (const [p, x, y, w, l] of S === 1 ? [[o.T, 0, 2, 3, 3], [o.T, 5, 2, 3, 3], [o.R, 2, 0, 3, 2], [o.L, 3, 0, 3, 2]] : [[o.T, 0, 4, 6, 7], [o.T, 10, 4, 6, 7], [o.R, 4, 0, 7, 4], [o.L, 5, 0, 7, 4]]) for (let j = 0; j < l; j++) for (let i = 0; i < w; i++) p.set(x + i, y + j, (p !== o.T && j === l - 1) ? T : (H.fx === 'split' && x > 4 * S && p === o.T || H.fx === 'split' && p === o.L || H.fx === 'tips') ? 'hair2' : 'hair', S === 1 ? (i === 1 && j === 1 ? 1 : (i + j) % 2 ? 0 : -1) : ((i - w / 2) ** 2 + (j - l / 2) ** 2 < 5 ? 1 : (i + j) % 3 === 0 ? -1 : 0));
  if (st.tail === 'bun') { if (S === 1) { o.T.rect(2, 2, 4, 4, 'hair', (x, y) => (x === 2 || x === 5) && (y === 2 || y === 5) ? -2 : (x + y) % 2 ? 1 : 0); o.B.rect(2, 0, 4, 2, 'hair', (x, y) => y ? -1 : 0).rect(2, 2, 4, 1, T, 0); } else { o.T.rect(3, 3, 10, 9, 'hair', (x, y) => { const d = Math.hypot(x - 7.5, y - 7); return d > 4.6 ? -2 : Math.round(d) % 2 ? 1 : 0; }); for (const [x, y] of [[3, 3], [12, 3], [3, 11], [12, 11]]) o.T.clear(x, y); o.B.rect(4, 0, 8, 4, 'hair', (x, y) => (x + y) % 3 === 0 ? 1 : y === 3 ? -2 : 0).rect(5, 4, 6, 1, T, 0); } }
}
// hair that goes on down the back and over the shoulders, on the raised layer of the body
export function hairOnBody(s, H, hatHides) {
  if (cut(H.hair)) { if (!hatHides) stamp(s, H, true); return; }
  const st = HAIR[H.hair]; if (!st || st.none || hatHides) return; const S = s.S, b = s.box('body', 1), n = Math.round(((st.back || 0) + (H.length || 0) * .7) * S), f = Math.round(((st.front || 0) + (H.length || 0) * .5) * S), tex = TEX[st.tex][S], two = ['tips', 'ombre'].includes(H.fx);
  const m2 = (x, y, l, right) => H.fx === 'split' ? (right ? 'hair' : 'hair2') : two && y > l - (H.fx === 'tips' ? 2 : 4) * S ? 'hair2' : 'hair';
  if (st.back && n > 0) for (let x = 0; x < 8 * S; x++) { const e = Math.min(x, 8 * S - 1 - x), l = n - (e < S ? S : 0) - (S === 1 ? (hash(x, 21) > .5 ? 1 : 0) : st.beads ? 0 : Math.round(hash(x, 21) * 2)); if (st.tex === 'braid' && (S === 1 ? x % 2 : x % 4 === 3)) continue; for (let y = 0; y < l; y++) b.B.set(x, y, m2(x, y, l, x >= 4 * S), Math.max(-3, tex(x + 20 * S, y + 8 * S) - (y >= l - S ? 1 : 0))); if (st.beads) b.B.set(x, l - 1, 'tie', 1); }
  if (st.front && f > 0) for (const q of [0, 1]) for (let i = 0; i < (S === 1 ? 2 : 3) - (st.frontIn ? 0 : 0); i++) { if (st.tex === 'braid' && i % 4 === (S === 1 ? 1 : 3)) continue; const x = q ? 8 * S - 1 - i : i, l = f - (i === (S === 1 ? 1 : 2) ? S : 0); for (let y = 0; y < l; y++) b.F.set(x, y, m2(x, y, l, !q), Math.max(-3, tex(i + 2, y + 8 * S))); if (st.beads && l > 0) b.F.set(x, l - 1, 'tie', 1); }
}
