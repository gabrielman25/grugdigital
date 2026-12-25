// Seeded randomness, gene variation and small math helpers.
import * as THREE from 'three';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const UP = V(0, 1, 0);

export class RNG {
  constructor(seed) { this.s = typeof seed === 'string' ? hashStr(seed) : seed >>> 0; for (let i = 0; i < 3; i++) this.r(); }
  r() { let t = (this.s = (this.s + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  f(a, b) { return a + (b - a) * this.r(); }
  i(a, b) { return Math.floor(this.f(a, b + 1)); }
  n() { return (this.r() + this.r() + this.r() + this.r() - 2) * 1.0; }      // roughly normal, bounded to ±2
  sign() { return this.r() < .5 ? -1 : 1; }
  dir() { const z = this.f(-1, 1), a = this.f(0, 6.2832), s = Math.sqrt(1 - z * z); return V(s * Math.cos(a), z, s * Math.sin(a)); }
  round(x) { const f = Math.floor(x); return f + (this.r() < x - f ? 1 : 0); }  // stochastic rounding
}
export function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }

// 1D smooth noise for outlines and wandering.
export function noise1(rng) { const o = rng.f(0, 1000); const h = i => { const x = Math.sin(i * 127.1 + o) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }; return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return h(i) * (1 - u) + h(i + 1) * u; }; }

// Every numeric gene is jittered; every hex colour drifts in hue, saturation and lightness.
// Keys in FIXED describe construction rather than biology and are left alone.
const FIXED = new Set(['cols', 'rows', 'nx', 'ny', 'u', 'v', 'sides', 'seg', 'kind', 'n1', 'keep', 'aspect', 'w', 'a', 'b', 'pet', 'top', 'bottom', 'px']);
export function vary(g, rng, mut, key = '') {
  if (Array.isArray(g)) return g.map(x => vary(x, rng, mut, key));
  if (g && typeof g === 'object') { const o = {}; for (const k in g) o[k] = vary(g[k], rng, mut, k); return o; }
  if (typeof g === 'number') return FIXED.has(key) ? g * (1 + rng.n() * (.02 + mut * .12)) || 0 : g * (1 + rng.n() * (.07 + mut * .42));
  if (typeof g === 'string' && g[0] === '#') {
    const c = new THREE.Color(g), h = {}; c.getHSL(h, THREE.SRGBColorSpace);
    c.setHSL((h.h + rng.n() * (.007 + mut * mut * .22) + 1) % 1, clamp(h.s * (1 + rng.n() * (.08 + mut * .3))), clamp(h.l * (1 + rng.n() * (.06 + mut * .2)), 0, .97), THREE.SRGBColorSpace);
    return '#' + c.getHexString();
  }
  return g;
}
export const ints = g => { for (const k of ['cols', 'rows', 'nx', 'ny', 'sides', 'seg', 'px', 'u', 'v']) if (g[k]) g[k] = Math.round(g[k]); if (g.unit) ints(g.unit); if (g.low) ints(g.low); return g; };
