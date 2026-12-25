// Where the weight of the paper is, so that the feet get the right place on the base, and a figure that would fall over without one is known.
import { fold, place, stand, move } from './fold.js';
const poly = P => { let a = 0, x = 0, y = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], k = p[0] * q[1] - q[0] * p[1]; a += k; x += (p[0] + q[0]) * k; y += (p[1] + q[1]) * k; }); return [Math.abs(a) / 2, [x / 3 / a, y / 3 / a]]; }, GROUND = /^(stand|step|wall.)$/;
// the middle of all the weight of the figure and what it holds, in mm: the feet are at y = 0 and in the middle of x and z
export function middle(pieces, pose) {
  const T = stand(pieces, pose), sum = [0, 0, 0]; let all = 0;
  for (const p of pieces) { if (GROUND.test(p.id)) continue; const F = fold(p), add = (f, [a, c]) => { all += a; move(T[p.id], place(f, c)).forEach((v, i) => { sum[i] += v * a; }); };
    for (const q of p.panels) if (q.cut) { const [a, c] = poly(q.cut); add(F.panels[q.id], [a, [c[0] + q.x, c[1] + q.y]]); } else { let a = 0, x = 0, y = 0; for (let i = 0; i < q.cols; i++) { const h = q.to[i] - q.from[i]; a += h; x += h * (i + .5); y += h * (q.from[i] + q.to[i]) / 2; } add(F.panels[q.id], [a * q.cw * q.ch, [q.x + x / a * q.cw, q.y + y / a * q.ch]]); }
    p.tabs.forEach((t, i) => add(F.tabs[i], poly(t.poly))); }
  return sum.map(v => v / all);
}
// by how many degrees it can lean on its own feet before it falls. Below 0 it doesn't stand at all
export const steady = ([x, y, z], u) => Math.atan2(Math.min(4 * u - Math.abs(x), 2 * u - Math.abs(z)), -y) * 180 / Math.PI;
