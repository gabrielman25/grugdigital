// The last pass over a piece: where the light falls on the whole body, loose edges, and what time or magic did to it.
import { hash } from './brush.js'; import { smooth } from './stuff.js'; import { ramp } from './colors.js'; import { mod } from './canvas.js';
/* cracks: lines that wander downhill, with a branch here and there. 1 is a line, 2 its thin end */
function cracks(f, seed, d, ok) { const M = new Uint8Array(f.w * f.h), h = (a, b) => hash(a, b, seed), n = Math.max(2, Math.round(f.W * f.H / 44)); let k = 0;
  const run = (u, v, a, left, depth) => { const all = left; for (; left > 0; left--) { k++; a += (h(k, 1) - .5) * 1.5; if (h(k, 2) < .16) a += h(k, 3) < .5 ? 1.2 : -1.2; a += (Math.PI / 2 - a) * .12; const e = Math.abs(Math.cos(a)) > Math.abs(Math.sin(a)); /* one pixel sideways or down, never both, so a line stays whole */ if (e) u += Math.sign(Math.cos(a)); else v += Math.sign(Math.sin(a)); const i = f.at(u, v); if (i < 0 || !ok(i)) return; M[i] = left <= Math.max(1, all * .25) ? 2 : 1; if (depth && h(k, 4) < .2) run(u, v, a + (h(k, 5) < .5 ? 1.3 : -1.3), Math.round(all * .45), 0); } };
  for (let q = 0; q < n; q++) run(Math.floor((q + h(q, 7)) / n * f.w), Math.floor(h(q, 8) * f.h * .75), (h(q, 9) - .5) * 2.4 + Math.PI / 2, Math.round((3 + h(q, 10) * 5) * d), 1);
  return M; }
export function finish(K, id, P) {
  const { d, p, s } = K, k = p.shade / 2;
  for (const [box, part] of Object.entries(P)) { const f = part.ring, has = f.painted(), W = f.W, on = (u, v) => { const i = f.at(u, v); return i >= 0 && has[i]; };
    // inner sides of arms and legs, the sides of the body, and whatever is lower down get less light
    f.tone((x, y, u, v) => { let t = .25 - y / f.H * .55; if (box === 'arm' || box === 'leg') t -= x >= 8 && x < 12 ? .8 : x >= 12 ? .3 : 0; if (box === 'body') t -= x < 4 || x >= 12 && x < 16 ? .45 : 0; if (box === 'head') t -= x < 8 || x >= 16 && x < 24 ? .15 : x >= 24 ? .3 : 0;
      if (v + 1 < f.h && !on(u, v + 1)) t -= 1.1; else if (d > 1 && v + 2 < f.h && !on(u, v + 2)) t -= .4; return t * k; });
    if (part.bottom) part.bottom.tone(() => -.8 * k);
    const main = [K.R.main, K.R.main2]; if (p.weather === 'worn') f.tone((x, y, u, v) => { const n = hash(mod(u, f.w), v, s + 60); return n > .975 ? -1.2 : n < .02 ? 1 : 0; });
    if (p.weather === 'cracked') { const c = K.light('accent'), M = cracks(f, s + box.length * 7 + id.length, d, i => main.includes(f.R[i])); for (let i = 0; i < M.length; i++) if (M[i]) { f.R[i] = c; f.t[i] = M[i] === 1 ? 4.6 : 3; f.lit[i] = 1; } f.glow(M.map(v => v === 1 ? 1 : 0), c, 1.1, .7); }
    if (p.weather === 'frosted' && part.top) { const f = part.top, R = ramp('white'); for (let i = 0; i < f.R.length; i++) if (f.R[i] && hash(i, 8, s) > .22) { f.R[i] = R; f.t[i] = 3.6 + hash(i, 3, s) * 1.6; } }
    if (p.weather === 'frosted') { const R = ramp('white'); for (let v = 0; v < f.h; v++) for (let u = 0; u < f.w; u++) { const i = v * f.w + u; if (!f.R[i] || f.lit[i]) continue; const top = !on(u, v - 1); if (top && hash(u, v, s + 21) > .3 || v < d * 3 && hash(u >> d - 1, 1, s) > .3 && v < d * (.6 + hash(u >> d - 1, 2, s) * 2.2)) { f.R[i] = R; f.t[i] = 3 + hash(u, v, s) * 1.4; } } }
    if (p.weather === 'mossy') { const R = ramp('forest'); for (let v = 0; v < f.h; v++) for (let u = 0; u < f.w; u++) { const i = v * f.w + u, x = (u + .5) / d, y = (v + .5) / d; if (f.R[i] && !f.lit[i] && smooth(x * .5, y * .45, s + 31, W / 2) > .68) { f.R[i] = R; f.t[i] = 2.4 + hash(u, v, s) * 2.2; } } }
    if (p.weather === 'starry') { const R = K.light('accent'); for (let v = 0; v < f.h; v++) for (let u = 0; u < f.w; u++) { const i = v * f.w + u; if (main.includes(f.R[i]) && hash(u, v, s + 41) > (d > 1 ? .975 : .955)) { f.R[i] = R; f.t[i] = 5; f.lit[i] = 1; } } } }
}
