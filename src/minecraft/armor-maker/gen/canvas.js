// The armor while it is painted. A box is one strip that closes on itself, so rims, shadows and patterns run on round the corners and no edge shows a seam,
// plus its top and bottom. Pixels hold a ramp and a tone (0 dark to 6 light, the same scale as on the tools and shields) and become colors at the very end.
import { tint } from './brush.js'; import { lab, rgb } from './color.js'; import { BOX, places } from './layout.js';
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mod = (a, b) => ((a % b) + b) % b;
export class Face {
  /* w, h in units, d pixels to a unit. wrap: the left edge meets the right one */
  constructor(w, h, d, wrap = false) { this.W = w; this.H = h; this.d = d; this.w = w * d; this.h = h * d; this.wrap = wrap; const n = this.w * this.h; this.R = new Array(n).fill(null); this.t = new Float32Array(n); this.lit = new Uint8Array(n); this.halo = new Float32Array(n); this.haloOf = null; }
  at(u, v) { if (v < 0 || v >= this.h) return -1; if (this.wrap) u = mod(u, this.w); else if (u < 0 || u >= this.w) return -1; return v * this.w + u; }
  mask(inside) { const { w, h, d } = this, M = new Uint8Array(w * h); for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) M[v * w + u] = inside((u + .5) / d, (v + .5) / d, u, v) ? 1 : 0; return M; }
  painted() { return Uint8Array.from(this.R, r => r ? 1 : 0); }
  /* paint: (x, y, u, v) => [ramp, tone, light] or a tone when R is given. rim: how strong the lit upper and dark lower edges are. drop: the shadow it throws. sunk: a hollow */
  lay(M, paint, { R = null, rim = 1, drop = 1, sunk = false, only = false, side = 1 } = {}) {
    if (typeof M === 'function') M = this.mask(M); const { w, h, d } = this, on = (u, v) => { const i = this.at(u, v); return i >= 0 && M[i] === 1; }, soft = d > 1 ? .5 : 0, old = only ? this.painted() : null;
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = v * w + u;
      if (M[i]) { if (only && !old[i]) continue; const c = paint((u + .5) / d, (v + .5) / d, u, v); if (c === null || c === undefined) continue; const [r, t, l] = R ? [R, c] : c; let e = 0;
        if (rim) { const up = !on(u, v - 1) ? 1 : soft && !on(u, v - 2) ? soft : 0, lf = !on(u - 1, v) ? 1 : 0, dn = !on(u, v + 1) ? 1 : soft && !on(u, v + 2) ? soft : 0, rt = !on(u + 1, v) ? 1 : 0, A = Math.max(up * 1.5, lf * .7 * side), B = Math.max(dn * 1.5, rt * .9 * side); e = sunk ? A * -1.3 + B * .5 : A && B ? (A - B) * .6 + .2 : A - B; }
        this.R[i] = r; this.t[i] = t + e * rim; this.lit[i] = l ? 1 : 0; }
      else if (drop && !sunk && this.R[i] && !this.lit[i]) { let s = 0; for (let k = 1; k <= d && !s; k++) { const f = 1 - (k - 1) / d * .6; s = on(u, v - k) ? f : on(u - k, v) || on(u + k, v) ? f * .4 : 0; } this.t[i] -= s * 1.7 * drop; } }
    return M; }
  tone(f) { const { w, h, d } = this; for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = v * w + u; if (this.R[i] && !this.lit[i]) this.t[i] += f((u + .5) / d, (v + .5) / d, u, v) || 0; } return this; }
  /* cut away: nothing is painted there */
  cut(inside) { const M = this.mask(inside); for (let i = 0; i < M.length; i++) if (M[i]) this.R[i] = null; }
  /* what glows throws its color on what is near, in whole steps */
  glow(M, R, reach = 2, k = 1) { const { w, h, d } = this, r = Math.ceil(reach * d); this.haloOf = R; for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = v * w + u; if (M[i] || !this.R[i]) continue; let b = r + 1; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const j = this.at(u + x, v + y); if (j >= 0 && M[j]) b = Math.min(b, Math.hypot(x, y)); } if (b <= r) { const q = (1 - b / (r + 1)) * k; this.halo[i] = Math.max(this.halo[i], q > .6 ? .42 : q > .3 ? .26 : .12); } } }
  color(i) { const R = this.R[i]; if (!R) return null; let c = tint(R, this.lit[i] ? clamp(this.t[i], 2, 6) : clamp(this.t[i], -2, 6)); const k = this.halo[i]; if (k && !this.lit[i]) { const a = lab(c), g = lab(tint(this.haloOf, 4)); c = rgb([a[0] + (g[0] - a[0]) * k * .6 + k * .03, a[1] + (g[1] - a[1]) * k * .95, a[2] + (g[2] - a[2]) * k * .95]); } return c; }
}
/* a box: ring, top and bottom */
export class Part { constructor(box, d) { const { w, h, d: q } = BOX[box]; this.box = box; this.d = d; this.ring = new Face(2 * (w + q), h, d, true); this.top = new Face(w, q, d); this.bottom = new Face(w, q, d); } }
/* one of the two pictures the game reads */
export class Sheet {
  constructor(d) { this.d = d; this.w = 64 * d; this.h = 32 * d; this.px = new Uint8Array(this.w * this.h * 4); }
  put(part) { const P = places(part.box), { d, w } = this; for (const k of ['ring', 'top', 'bottom']) { const f = part[k], [x, y] = P[k]; for (let v = 0; v < f.h; v++) for (let u = 0; u < f.w; u++) { const c = f.color(v * f.w + u); if (c) this.px.set([...c, 255], ((y * d + v) * w + x * d + u) * 4); } } return this; }
}
