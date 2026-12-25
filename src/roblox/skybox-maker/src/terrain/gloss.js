// How glossy and how metallic each spot is, and the slight curve that lets a highlight slide. No three.js here: the threads use it too.
export const METAL = .5; // the most metal a PlayStation 1 file gets. A bare metal has no colour of its own and goes dark wherever an engine has no sky to mirror
// amount 0 to 1, .5 is each mineral's own finish
export const polish = (o, k = .5) => { if (k < .5) { o.rough = 1 - (1 - o.rough) * k * 2; o.metal = (o.metal || 0) * k * 2; } else o.rough *= 1.3 - k * .6; };
// slight curve over every flat face of a crystal, so a highlight slides across it instead of switching on and off. N: one normal per corner
export function bow(q, N, amount = .2) {
  const n = q.p.length / 3, root = new Int32Array(n).map((_, i) => i), top = i => { while (root[i] !== i) i = root[i] = root[root[i]]; return i; }, seen = new Map(); for (let i = 0; i < n; i++) { const k = [0, 1, 2].map(j => Math.round(q.p[i * 3 + j] * 2e4)).join(); seen.has(k) ? root[top(i)] = top(seen.get(k)) : seen.set(k, i); } for (let t = 0; t < q.i.length; t += 3) { const a = top(q.i[t]); root[top(q.i[t + 1])] = a; root[top(q.i[t + 2])] = top(a); }
  const lo = new Float32Array(n * 3).fill(1e9), hi = new Float32Array(n * 3).fill(-1e9); for (const i of q.i) { const r = top(i); for (let j = 0; j < 3; j++) { const v = q.p[i * 3 + j]; if (v < lo[r * 3 + j]) lo[r * 3 + j] = v; if (v > hi[r * 3 + j]) hi[r * 3 + j] = v; } }
  for (let k = 0; k < q.i.length; k++) { const i = q.i[k], r = top(i), d = [0, 1, 2].map(j => q.p[i * 3 + j] - (lo[r * 3 + j] + hi[r * 3 + j]) / 2), s = Math.hypot(...[0, 1, 2].map(j => hi[r * 3 + j] - lo[r * 3 + j])) / 2 || 1, m = [0, 1, 2].map(j => N[k * 3 + j] + d[j] / s * amount), l = Math.hypot(...m) || 1; for (let j = 0; j < 3; j++) N[k * 3 + j] = m[j] / l; } return N;
}
