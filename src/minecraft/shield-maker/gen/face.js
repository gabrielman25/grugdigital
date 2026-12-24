// One side of the shield while it is painted. Pixels hold a ramp and a tone (0 dark to 6 light, the same scale as on the tools), and become colors at the very end.
// Everything is laid on in layers. A layer knows its outline, so it lights its own upper and left rim, darkens the lower and right one, and throws a shadow on what lies under it.
import { hash, tint } from './brush.js'; import { lab, rgb } from './color.js';
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smooth = (x, y, s) => { const X = Math.floor(x), Y = Math.floor(y), k = t => t * t * (3 - 2 * t), a = k(x - X), b = k(y - Y), h = (i, j) => hash(X + i, Y + j, s); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
export class Face {
  /* w, h in units, d pixels per unit: 1 at x8, 2 at x16 */
  constructor(w, h, d) { this.W = w; this.H = h; this.d = d; this.w = w * d; this.h = h * d; const n = this.w * this.h; this.R = new Array(n).fill(null); this.t = new Float32Array(n); this.lit = new Uint8Array(n); this.halo = new Float32Array(n); this.haloOf = null; this.id = new Uint8Array(n); this.shade = 0; this.layers = ['']; this.masks = {}; this.coarse = false; }
  /* inside(x, y) in units, y downwards => a mask of whole pixels */
  mask(inside) { const { w, h, d } = this, M = new Uint8Array(w * h); for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) M[v * w + u] = inside((u + .5) / d, (v + .5) / d, u, v) ? 1 : 0; return M; }
  /* the same for parts that a model raises: there the shape goes in whole units, also at x16, so paint and model agree */
  part(inside) { return this.coarse ? this.mask((x, y) => inside(Math.floor(x) + .5, Math.floor(y) + .5)) : this.mask(inside); }
  /* how many units each pixel of a mask is from the nearest pixel outside it, up to far */
  depth(M, far = 4) { const { w, h, d } = this, r = Math.ceil(far * d), D = new Float32Array(w * h); for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { if (!M[v * w + u]) continue; let b = r + 1; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const a = u + x, c = v + y; if (a < 0 || c < 0 || a >= w || c >= h || M[c * w + a]) continue; const q = Math.hypot(x, y); if (q < b) b = q; } D[v * w + u] = (b - .5) / d; } return D; }
  /* paint: (u, v, x, y) => [ramp, tone, light] or null. rim: how strong the lit and dark rims are. drop: how dark the shadow is. sunk: a hollow instead of something raised */
  lay(name, M, paint, { rim = 1, drop = 1, sunk = false, reach = 1, near = 1 } = {}) {
    const { w, h, d } = this, id = this.layers.push(name) - 1, kept = this.masks[name] ||= new Uint8Array(w * h), on = (u, v) => u >= 0 && v >= 0 && u < w && v < h && M[v * w + u] === 1, soft = d > 1 ? .45 : 0;
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = v * w + u;
      if (M[i]) { kept[i] = 1; const c = paint(u, v, (u + .5) / d, (v + .5) / d); if (!c) continue; let e = 0;
        if (rim) { const up = !on(u, v - 1) ? 1 : soft && !on(u, v - 2) ? soft : 0, lf = !on(u - 1, v) ? 1 : soft && !on(u - 2, v) ? soft : 0, dn = !on(u, v + 1) ? 1 : soft && !on(u, v + 2) ? soft : 0, rt = !on(u + 1, v) ? 1 : soft && !on(u + 2, v) ? soft : 0; const L = Math.max(up * 1.5, lf * .9), D = Math.max(dn * 1.7, rt * 1.1); e = sunk ? L * -1.3 + D * .5 : L && D ? (L - D) * .6 + .3 : L - D; }
        this.R[i] = c[0]; this.t[i] = c[1] + e * rim; this.lit[i] = c[2] ? 1 : 0; this.id[i] = id; if (sunk && !c[2]) { let s = 0; for (let k = 1; k <= reach * d; k++) if (!on(u, v - k) || !on(u - k, v)) { s = 1 - (k - 1) / (reach * d + 1); break; } this.t[i] -= s * drop; } }
      else if (drop && !sunk && this.R[i] && !this.lit[i]) { let s = 0; for (let k = 1; k <= reach * d && !s; k++) { const f = 1 - (k - 1) / (reach * d); s = on(u, v - k) ? f : on(u - k, v) ? f * .8 : on(u - k, v - k) ? f * .8 : 0; } this.t[i] -= s * 1.7 * drop; } }
    if (near && !sunk && this.shade) this.contact(M, near); return M; }
  /* The soft dark that gathers where one thing sits on another: all the way round it, strongest where they touch. Falls only on what lies behind */
  contact(M, k = 1) { const { w, h, d } = this, far = 2.6, r = Math.ceil(far * d), K = k * this.shade * .68; for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = v * w + u; if (M[i] || !this.R[i] || this.lit[i]) continue; let b = r + 1; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const a = u + x, c = v + y; if (a >= 0 && c >= 0 && a < w && c < h && M[c * w + a]) { const q = x * x + y * y; if (q < b * b) b = Math.sqrt(q); } } const e = (b - .5) / d; if (e < far) this.t[i] -= K * 1.45 * (1 - e / far) ** 1.15; } }
  // changes tones where a layer already is
  tone(f) { for (let v = 0; v < this.h; v++) for (let u = 0; u < this.w; u++) { const i = v * this.w + u; if (this.R[i] && !this.lit[i]) this.t[i] += f(u, v, (u + .5) / this.d, (v + .5) / this.d, i) || 0; } }
  /* light from a mask on everything round it, in whole steps */
  glow(M, R, reach = 5, strength = 1) { const { w, h, d } = this, r = Math.ceil(reach * d); this.haloOf = R; for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = v * w + u; if (M[i]) continue; let b = r + 1; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const a = u + x, c = v + y; if (a >= 0 && c >= 0 && a < w && c < h && M[c * w + a]) b = Math.min(b, Math.hypot(x, y)); } if (b <= r) { const k = (1 - b / (r + 1)) * strength; this.halo[i] = Math.max(this.halo[i], k > .75 ? .5 : k > .5 ? .34 : k > .25 ? .2 : .1); } } }
  color(u, v, shift = 0) { const i = v * this.w + u, R = this.R[i]; if (!R) return [0, 0, 0]; let c = tint(R, this.lit[i] ? clamp(this.t[i], 2, 6) : clamp(this.t[i] + shift, -2, 6)); const k = this.halo[i]; if (k && !this.lit[i]) { const a = lab(c), g = lab(tint(this.haloOf, 4)); c = rgb([a[0] + (g[0] - a[0]) * k * .62 + k * .03, a[1] + (g[1] - a[1]) * k * .95, a[2] + (g[2] - a[2]) * k * .95]); } return c; }
}
