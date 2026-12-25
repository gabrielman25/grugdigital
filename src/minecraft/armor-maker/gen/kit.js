// What every piece is painted with: the colors by role, what each role is made of, trims, belts, gems and lights.
import { STUFF, SPLITS } from './stuff.js'; import { ramp, lightRamp } from './colors.js'; import { mod } from './canvas.js';
const one = () => 1;
export class Kit {
  /* p: settings, s: seed, d: pixels to a unit */
  constructor(p, s, d) {
    this.p = p; this.s = s % 997; this.d = d; this.px = 1 / d; this.R = { main: ramp(p.color), main2: ramp(p.color2), second: ramp(p.second), third: ramp(p.third), metal: ramp(p.metal), accent: ramp(p.accent), under: ramp(p.under), emblem: ramp(p.emblemColor) };
    this.fn = {}; this.trimmed = p.edge !== 'none';
  }
  stuff(id) { return this.fn[id] ||= STUFF[id].make(this.s, this.d); }
  /* a role in a material (0: the material of the armor itself), with its tone moved by k */
  of(role, id, k = null) { const f = this.stuff(id || (role === 'main' ? this.p.stuff : role === 'under' ? 'cloth' : 'leather')), R = this.R[role]; return (x, y, u, v) => [role === 'main' && this.p.split !== 'none' ? [R, this.R.main2, this.R.third][+this.split(x, y)] : R, f(x, y, u, v) + (k ? k(x, y, u, v) : 0)]; }
  plain(role, t) { const R = this.R[role]; return () => [R, t]; }
  under(k) { return this.of('under', this.p.lining, k); }
  cloth(x, y, u, v, role, k = 0) { return [this.R[role], this.stuff('cloth')(x, y, u, v) + k]; }
  // which of the two colors. mid: the middle of the front on this strip
  split(x, y, m = this.mid) { let a = Math.abs(x - m); a = Math.min(a, this.round - a); return SPLITS[this.p.split].at(x, y + this.down, m, a); }
  on(box) { [this.mid, this.round, this.down] = { head: [12, 32, 0], body: [8, 24, 0], arm: [2, 16, 0], leg: [6, 16, 12], hips: [8, 24, 0] }[box]; return this; }
  /* a metal rim. Left out when the armor has none */
  edge(f, inside, t = 3.7) { if (this.trimmed) f.lay(inside, (x, y, u, v) => [this.R.metal, t + (this.p.edge === 'studs' ? mod(u, 2 * this.d) < this.d ? 1.6 : -1.6 : this.p.edge === 'rope' ? mod(u + v, 2 * this.d) < this.d ? 1 : -1 : 0)], { rim: this.p.edge === 'plain' ? 1 : .5 }); }
  gem(role, k) { const R = this.R[role]; return (x, y, u, v) => [R, 3.4 + (k ? k(x, y, u, v) : 0)]; }
  light(role) { return lightRamp(this.p[role]); }
  glow(role) { const R = this.light(role); return () => [R, 4.6, 1]; }
  belt(f, y0, y1) { f.lay((x, y) => y >= y0 && y < y1, this.of('second', 'leather', () => .1)); f.lay((x, y) => Math.abs(x - 8) < 1.5 && y >= y0 - .1 && y < y1 + .1, this.plain('metal', 4)); if (this.d > 1) f.lay((x, y) => Math.abs(x - 8) < .6 && y > y0 + .3 && y < y1 - .3, this.plain('second', 1.6), { rim: 0, drop: 0 }); }
}
