import { toLch, fromLch } from './core.js';
export const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * k)); };
export const light = h => toLch(h)[0];
export const shift = (h, dL, kC = 1, dH = 0) => { const [L, C, H] = toLch(h); return hex(fromLch([Math.max(.02, Math.min(.99, L + dL)), C * kC, H + dH])); };
export const lab = h => { const [L, C, H] = toLch(h); return [L, C * Math.cos(H), C * Math.sin(H)]; };
export const far = (a, b) => { const x = lab(a), y = lab(b); return Math.hypot((x[0] - y[0]) * 1, (x[1] - y[1]) * 1.6, (x[2] - y[2]) * 1.6); };
export const chroma = h => toLch(h)[1], hue = h => toLch(h)[2];
export const hueGap = (a, b) => { const d = Math.abs(hue(a) - hue(b)) % (2 * Math.PI); return Math.min(d, 2 * Math.PI - d); };
// small seeded chooser
export function rng(seed) {
  let h = 1779033703 ^ String(seed).length; for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; }
  let a = (Math.imul(h ^ (h >>> 16), 2246822507) ^ 0) >>> 0; const next = () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  next(); return { next, chance: p => next() < p, int: n => Math.floor(next() * n), pick: l => l[Math.floor(next() * l.length)], weigh: o => { const k = Object.keys(o); let s = k.reduce((q, i) => q + o[i], 0) * next(); for (const i of k) if ((s -= o[i]) < 0) return i; return k[k.length - 1]; }, fork: n => rng(seed + '/' + n) };
}
