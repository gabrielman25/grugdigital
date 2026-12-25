// Seeded randomness. Every random choice in a prop comes from here, so a seed always gives the same prop.
export function hashStr(s) {
  let h = 2166136261 >>> 0; s = String(s);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
  return h >>> 0;
}
export class Rng {
  constructor(seed) {
    let h = typeof seed === 'number' ? seed >>> 0 : hashStr(seed);
    this.seed = h;
    const next = () => { h = (h + 0x9e3779b9) | 0; let t = h ^ (h >>> 16); t = Math.imul(t, 0x21f0aaad); t ^= t >>> 15; t = Math.imul(t, 0x735a2d97); return (t ^ (t >>> 15)) >>> 0; };
    this.a = next(); this.b = next(); this.c = next(); this.d = next();
    for (let i = 0; i < 8; i++) this.u32();
  }
  u32() {
    this.a |= 0; this.b |= 0; this.c |= 0; this.d |= 0;
    const t = (this.a + this.b | 0) + this.d | 0;
    this.d = this.d + 1 | 0; this.a = this.b ^ this.b >>> 9; this.b = this.c + (this.c << 3) | 0;
    this.c = (this.c << 21 | this.c >>> 11); this.c = this.c + t | 0;
    return t >>> 0;
  }
  f() { return this.u32() / 4294967296; }
  range(a, b) { return a + (b - a) * this.f(); }
  int(a, b) { return a + Math.floor(this.f() * (b - a + 1)); }
  chance(p) { return this.f() < p; }
  sign() { return this.f() < .5 ? -1 : 1; }
  pick(a) { return a[Math.floor(this.f() * a.length)]; }
  weighted(pairs) { let s = 0; for (const p of pairs) s += p[1]; let r = this.f() * s; for (const p of pairs) if ((r -= p[1]) < 0) return p[0]; return pairs[0][0]; }
  gauss() { return Math.sqrt(-2 * Math.log(1 - this.f())) * Math.cos(6.283185307179586 * this.f()); }
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // Independent stream: adding a random call in one part of a prop never changes another part.
  fork(name) { return new Rng(hashStr(this.seed + ':' + name)); }
}
