/* Necklaces and chokers. A chain is let fall round her neck (gear-body.js: drape), a choker is pulled round it (collar); beads,
   links and charms are then set along it, lying on her. What hangs in front leans out as far as her chest makes it.
   buildNeck(d, S) → { kit, at } where `at` is, for every group of the kit, the spot whose bones carry it. */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, lerp, circle, superE, rrect, poly, star, heart, flower, ccw, soften, scale2, loft, frames, sweep, tube, plate, slab, box, ball, cyl, ringOf, cone, gem, xf, place, lie, flip, move, mirror, aim, curve, lay, Kit } from './gear-kit.js';
import { drape, collar } from './gear-body.js';
import { links } from './gear-links.js';
import { charm, puff } from './gear-charms.js';

const PEND = ['heart', 'star', 'moon', 'cherry', 'bolt', 'drop', 'gem', 'flower', 'berry', 'mushroom', 'butterfly', 'dice', 'key', 'lock', 'leaf', 'planet', 'potion', 'note', 'cone', 'donut', 'paw', 'coin', 'disco', 'bow', 'cloud', 'candy'];
export const NECK_MODELS = {
  pendant: ['pendant', 'pendant', { L: 2.75, chain: 'cable', s: 0.4, charms: PEND }],
  cuban:   ['chunky chain', 'chain', { L: 2.5 }],
  pearls:  ['pearl necklace', 'beads', { L: 2.3 }],
  choker:  ['choker', 'choker', { charms: ['heart', 'star', 'moon', 'gem', 'drop', 'pearl', 'flower', 'butterfly'] }],
  beads:   ['bead necklace', 'beads', { L: 2.45 }],
  lock:    ['padlock chain', 'pendant', { L: 2.4, chain: 'oval', s: 0.4, one: 'lock' }],
  spikes:  ['spiked choker', 'choker', {}],
  medal:   ['medal', 'pendant', { L: 3.3 }],
  gems:    ['gem necklace', 'chain', { L: 2.3 }],
  tags:    ['dog tags', 'pendant', { L: 3.0 }],
  flowers: ['flower necklace', 'beads', { L: 2.6 }],
  bell:    ['bell collar', 'choker', {}],
  oval:    ['big link chain', 'chain', { L: 2.7 }],
  charms:  ['charm necklace', 'chain', { L: 2.6, chain: 'cable' }],
  candy:   ['candy necklace', 'beads', { L: 2.35 }],
  hearts:  ['heart chain', 'chain', { L: 2.4 }],
  bow:     ['bow choker', 'choker', {}],
  fangs:   ['fang necklace', 'beads', { L: 2.55 }],
  layers:  ['layered chains', 'chain', { L: 2.2, chain: 'curb', s: 0.34, charms: ['heart', 'star', 'moon', 'cherry', 'bolt', 'drop', 'gem', 'butterfly', 'key', 'coin', 'planet'] }],
  cubes:   ['cube necklace', 'beads', { L: 2.4 }],
  queen:   ['queen collar', 'chain', { L: 2.1 }],
  tassel:  ['tassel beads', 'beads', { L: 3.1 }],
  stars:   ['star chain', 'chain', { L: 2.4 }],
  pass:    ['lanyard', 'pendant', { L: 3.4 }],
};

export function buildNeck(d, S0) {
  let S = S0;
  const K = new Kit(), at = [[0, 4.2, 0.4]], M = NECK_MODELS[d.model][2], f = d.fit || {}, kL = 1 + (f.long || 0) / 100, kS = (d.size || 1) * (1 + (f.size || 0) / 100), G = p => (at.push(p), at.length - 1);
  // points along a loop with a way out of her: t along, a out, b across
  const along = (P, n) => { const Q = curve(P, n, true); return Q.map((o, i) => { const t = norm(sub(Q[(i + 1) % n], Q[(i + n - 1) % n])), s = S.sdf(o); let a = [s[1], s[2], s[3]]; a = norm(sub(a, mul(t, dot(a, t)))); return { o, t, a, b: cross(t, a), i, under: S.jacket(o, a, 0.05) }; }); };
  const { even, sit, cable, curb, oval, skin, strand } = links(K, G, along);
  // hanging free from a spot at the front: leaning out as much as she makes it. w: half its width, h: how far it drops, back: how thick it is behind
  const hang = (o, w, h, back) => { let t = 0; for (; t < 1.3; t += 0.04) { let ok = true; for (let s = 0.12; s <= 1.001 && ok; s += 0.11) for (const x of [-w, -w * 0.5, 0, w * 0.5, w]) if (o[2] + s * h * Math.sin(t) - back * Math.cos(t) < S.outer(o[0] + x, o[1] - s * h * Math.cos(t), -9)) { ok = false; break; } if (ok) break; }
    const y = [0, Math.cos(t), -Math.sin(t)], z = [0, Math.sin(t), Math.cos(t)]; return s => place(s, o, [1, 0, 0], y, z); };
  const kB = 1 + (d.bs || 0) / 100, chainOf = (kind, P, thin = 0.1) => kind === 'curb' ? curb(P, 0.11) : kind === 'oval' ? oval(P, 0.115, 'metal', 'metal') : cable(P, thin);
  const clasp = P => { const q = along(P, 24)[12]; if (!q.under) K.add(sit(ball(0.04, 0.06, 0.04, 10, 6), q), 'metal', { g: 2, group: G(q.o) }); };
  // the chain, a little longer when a collar holds it up; over her jacket when that is closed where the front would hang
  const loopOf = (L, r) => { L *= 1 + Math.max(0, (S.neckW || 0) - 0.36) * 2.2; let l = L * kL, P, a = 0; for (let k = 0; k < 9; k++) { P = drape(S, l, r); if (!a && k < 8 && S !== S.over()) { a = 1; if ([0, 1, 2, 3, 4, 5, 67, 68, 69, 70, 71].filter(i => { const n = S.sdf(P[i]); return S.jacket(P[i], [n[1], n[2], n[3]], 0); }).length > 5) { S = S.over(); continue; } } a = 1; if (Math.max(...P.map(p => p[1])) - P[0][1] > 0.17 + Math.max(0, L - 2.2) * 0.32 || l > L * kL * 1.45) break; l *= 1.1; } P.len = l; return P; };
  const band = (up, h, th, cell, o = {}) => { const C = collar(S.skin(), up, 0.018 + th / 2), n = C.P.length, F = C.P.map((p, i) => { const t = norm(sub(C.P[(i + 1) % n], C.P[(i + n - 1) % n])); return { o: p, t, b: C.n, a: cross(C.n, t), i }; }); const sec = rrect(h, th, Math.min(0.018, th * 0.45), 2);
    skin(F.map(q => ({ ...q, a: dot(q.a, sub(q.o, C.c)) < 0 ? mul(q.a, -1) : q.a })), sec, cell, { l: 0.9, c: 50, ...o });
    return { F, C }; };
  // a spot on a band, facing out: x along it, y up
  const pin = (B, a, s, up = 0, lift = 0) => { const n = B.F.length, q = B.F[((Math.round(a / TAU * n) % n) + n) % n], z = q.out; return place(s, add(add(q.o, B.C.n, up), z, lift), norm(cross(B.C.n, z)), B.C.n, z); };
  const fixOut = B => { for (const q of B.F) { const o = sub(q.o, B.C.c); q.out = dot(q.a, o) < 0 ? mul(q.a, -1) : q.a; } return B; };

  const m = d.model;
  if (m === 'pendant' || m === 'lock') { const P = loopOf(M.L, 0.045); chainOf(d.chain || M.chain, P); clasp(P); const s = M.s * kS, o = add(P[0], [0, -0.03, 0.02]), g = G(o), T = hang(o, s * 0.42, s * 1.15, s * 0.22); charm(K, d.charm || M.one, T, s, { group: g }); }
  else if (m === 'cuban') { const w = 0.17 * (d.fat || 1) * kB, P = loopOf(M.L, w * 0.36); curb(P, w, 'metal', d.two ? 'second' : 'metal'); const q = along(P, 24)[12]; if (!q.under) K.add(sit(box(w * 0.75, w * 0.95, w * 0.5, 0.02), q), 'metal', { g: 2, group: G(q.o) }); if (d.gems) for (const q of along(P, even(P.len, w * 0.62))) if (q.i % 4 === 0 && !q.under) K.add(sit(gem(circle(w * 0.24, 8), w * 0.3), q, w * 0.22), 'gemA', { g: 3, c: 5, l: 0.5, group: G(q.o) }); }
  else if (m === 'pearls' || m === 'beads' || m === 'tassel') {
    const r0 = (m === 'pearls' ? 0.062 : m === 'beads' ? 0.075 : 0.066) * kB, P = loopOf(M.L, r0 * 1.02), n = even(P.len, r0 * 1.98); strand(P, 0.016, 'metal'); const F = along(P, n);
    for (const q of F) { if (q.under) continue; const e = Math.min(q.i, n - q.i) / (n / 2), k = d.grow ? mix(1.4, 0.8, ss(0, 0.6, e)) : 1; if (d.grow && k > 1.05 && 0) continue; const g = G(q.o), j = Math.min(q.i, n - q.i);
      if (m === 'pearls') { K.add(sit(ball(r0 * 1.0, r0 * 1.0, r0, 14, 9), q), d.two && j % 4 === 2 ? 'main' : 'pearl', { g: 1, l: 0.85, group: g }); if (d.rings && j % 4 === 0) K.add(sit(lie(ringOf(r0 * 0.75, r0 * 0.3, 12, 5)), { ...q, o: add(q.o, q.t, r0) }), 'metal', { g: 2, l: 0.6, group: g }); }
      else { const c = d.seq[j % d.seq.length]; if (d.spacer && j % 3 === 1) K.add(sit(lie(ringOf(r0 * 0.62, r0 * 0.36, 14, 6)), q), 'metal', { g: 2, l: 0.8, group: g }); else K.add(sit(d.facet ? xf(ball(r0, r0 * 0.98, r0, 6, 4), p => p) : ball(r0, r0 * 0.96, r0, 14, 9), q), c, { g: d.wood ? 0 : 1, c: d.facet ? 10 : 38, l: 0.9, group: g }); } }
    if (m === 'pearls' && d.charm) { const s = 0.3 * kS, o = add(P[0], [0, -r0 * 0.7, 0.03]), g = G(o); charm(K, d.charm, hang(o, s * 0.42, s * 1.15, s * 0.2), s, { group: g }); }
    if (m === 'tassel') { const s = kS, o = add(P[0], [0, -r0 * 0.6, 0.02]), g = G(o), T = hang(o, 0.09 * s, 0.6 * s, 0.09 * s), add1 = (q, c, e) => K.add(T(xf(q, p => mul(p, s))), c, { ...e, group: g }); add1(move(ball(0.1, 0.095, 0.1, 14, 9), [0, -0.09, 0]), d.seq[1], { g: d.wood ? 0 : 1 }); add1(move(lie(ringOf(0.05, 0.026, 12, 5)), [0, -0.2, 0]), 'metal', { g: 2 }); tasselOf(add1, 0.075, 0.34, -0.2, 'main', 'metal'); }
  }
  else if (m === 'candy') { const r = 0.078 * kB, P = loopOf(M.L, r), n = even(P.len, 0.07 * kB); strand(P, 0.05 * kB, 'white'); for (const q of along(P, n)) { if (q.under) continue; const j = Math.min(q.i, n - q.i); K.add(sit(lie(cyl(r * (j % 5 === 0 ? 1.12 : 1), 0.066 * kB, 14, 0.014)), q), d.seq[j % d.seq.length], { g: 0, l: 0.55, c: 45, group: G(q.o) }); } }
  else if (m === 'cubes') { const r = 0.12 * kB, P = loopOf(M.L, r * 0.56), n = even(P.len, r * 1.22); strand(P, 0.018, 'dark'); for (const q of along(P, n)) { if (q.under) continue; const j = Math.min(q.i, n - q.i), g = G(q.o); K.add(sit(box(r, r, r, 0.022), q, 0, 0), d.seq[j % d.seq.length], { g: 1, l: 0.85, group: g }); if (d.dots && j % 2 === 0) K.add(sit(ball(r * 0.22, r * 0.22, 0.012, 10, 4), q, r * 0.5), 'white', { l: 0, group: g }); } }
  else if (m === 'oval') { const w = 0.19 * kB, P = loopOf(M.L, w * 0.34); oval(P, w, 'metal', d.two ? 'main' : 'metal'); if (d.charm) { const s = 0.32 * kS, o = add(P[0], [0, -w * 0.4, 0.03]), g = G(o); charm(K, d.charm, hang(o, s * 0.42, s * 1.15, s * 0.2), s, { group: g }); } }
  else if (m === 'gems') { const P = loopOf(M.L, 0.045), n = even(P.len, 0.19); chainOf(d.chain, P, 0.07); for (const q of along(P, n)) { if (q.under) continue; const e = Math.min(q.i, n - q.i) / (n / 2); if (e > 0.72) continue; const r = mix(0.115, 0.06, ss(0, 0.6, e)) * kS, j = Math.min(q.i, n - q.i), g = G(q.o), o = d.cut === 'round' ? circle(r, 10) : d.cut === 'square' ? rrect(r * 1.75, r * 1.75, r * 0.3, 2) : superE(r * 0.85, r * 1.05, 1.7, 14);
      K.add(sit(plate(o, [[0.92, -0.035], [1.2, -0.02], [1.22, 0.018], [1.02, 0.045]]), q, 0.01), 'metal', { g: 2, l: 0.8, group: g }); K.add(sit(move(gem(o, r * 1.0), [0, 0, 0.025]), q, 0.01), j % 2 ? 'gemB' : 'gemA', { g: 3, c: 6, l: 0.5, group: g }); } }
  else if (m === 'hearts' || m === 'stars' || m === 'flowers') { const r = (m === 'flowers' ? 0.125 : 0.1) * kB, P = loopOf(M.L, 0.05), n = even(P.len, r * (m === 'flowers' ? 1.75 : 2.5)); if (m === 'flowers') strand(P, 0.02, 'leaf'); else chainOf(d.chain, P, 0.085); for (const q of along(P, n)) { if (q.under) continue; const g = G(q.o), j = Math.min(q.i, n - q.i), c = d.seq[j % d.seq.length], k = r * (d.grow ? mix(1.35, 0.85, ss(0, 0.7, j / (n / 2))) : 1);
      // upright: the point of a heart looks down whichever way the chain runs
      const z = q.a; let y = sub([0, 1, 0], mul(z, z[1])); y = len(y) < 0.4 ? norm(sub([0, 0, -1], mul(z, -z[2]))) : norm(y); const set = (s, u) => place(s, add(q.o, z, u), cross(y, z), y, z);
      if (m === 'hearts') K.add(set(puff(heart(k, 26), k * 0.45), 0.03), c, { g: d.shine ? 2 : 1, l: 0.85, group: g }); else if (m === 'stars') K.add(set(plate(soften(star(k * 1.15, k * 0.6, 5), 1, 0.05), [[0.05, -k * 0.35], [1, 0], [0.05, k * 0.45]]), 0.03), c, { g: d.shine ? 2 : 1, c: 18, l: 0.85, group: g });
      else { K.add(set(puff(flower(k, 5, 0.3, 30), k * 0.24, 0.72), 0.03), c, { g: 0, l: 0.85, group: g }); K.add(set(ball(k * 0.34, k * 0.34, k * 0.22, 10, 5), 0.03 + k * 0.18), 'eye', { g: 0, l: 0.6, group: g }); } } }
  else if (m === 'charms') { const P = loopOf(M.L, 0.045); chainOf(d.chain, P); clasp(P); const ids = d.charms, n = ids.length, Q = along(P, 144); ids.forEach((id, i) => { const k = i - (n - 1) / 2, q = Q[((Math.round(k * 0.29 / P.len * 144) % 144) + 144) % 144]; if (q.under) return; const s = (Math.abs(k) < 0.6 ? 0.3 : 0.25) * kS, o = add(q.o, [0, -0.03, 0.02]), g = G(o), kk = swap(K, i); charm(kk, id, hang(o, s * 0.42, s * 1.1, s * 0.2), s, { group: g, l: 0.85 }); }); }
  else if (m === 'layers') { const P1 = loopOf(M.L, 0.05), P2 = loopOf(M.L * 1.42, 0.045); curb(P1, 0.12); cable(P2, 0.09, d.two ? 'metal2' : 'metal'); const s = M.s * kS, o = add(P2[0], [0, -0.03, 0.02]), g = G(o); charm(K, d.charm, hang(o, s * 0.42, s * 1.15, s * 0.22), s, { group: g }); }
  else if (m === 'queen') { let P = loopOf(M.L, 0.042), was = 0;   // rows side by side, each a step further from her neck
    [['metal', 0.042], ['main', 0.055], ['metal', 0.042], ['second', 0.066]].forEach(([c, r], i) => { if (i) { const st = (was + r) * 0.94, F = along(P, P.length); const way = F[0].b[1] > 0 ? -1 : 1; P = F.map(q => { let o = q.o; const b = mul(q.b, way); for (let k = 0; k < 3; k++) { o = add(o, b, st / 3); const e = S.sdf(o); o = add(o, [e[1], e[2], e[3]], r * 0.95 - e[0]); } return o; }); } was = r;
      let len0 = 0; P.forEach((p, k) => { len0 += len(sub(P[(k + 1) % P.length], p)); }); const n = even(len0, r * 2.05); for (const q of along(P, n)) { if (q.under) continue; const g = G(q.o); if (c === 'metal') K.add(sit(ball(r, r * 0.98, r * 0.9, 10, 6), q), c, { g: 2, l: 0.7, group: g }); else K.add(sit(box(r * 2.0, r * 1.75, r * 1.3, 0.018), q), c, { g: 1, l: 0.7, group: g }); } }); }
  else if (m === 'fangs') { const P = loopOf(M.L, 0.035); strand(P, 0.03, 'cord'); const Q = along(P, 144), N = 7; for (let i = 0; i < N; i++) { const k = i - 3, q = Q[((Math.round(k * 0.15 / P.len * 144) % 144) + 144) % 144]; if (q.under) continue; const s = mix(0.36, 0.19, Math.abs(k) / 3) * kS, o = add(q.o, q.a, 0.02), g = G(o); if (d.mix && i % 2) K.add(sit(ball(0.055, 0.06, 0.055, 12, 7), q), 'main', { g: 1, group: g }); else { charm(K, 'fang', (T => z => T(k > 0 ? mirror(z) : z))(hang(o, s * 0.15, s, 0.04)), s, { group: g, ring: false }); K.add(sit(lie(ringOf(0.045, 0.022, 10, 5)), q), 'metal', { g: 2, l: 0.7, group: g }); } } }
  else if (m === 'tags') { const P = loopOf(M.L, 0.034), n = even(P.len, 0.066); strand(P, 0.012, 'metal'); for (const q of along(P, n)) if (!q.under) K.add(sit(ball(0.027, 0.027, 0.027, 8, 5), q), 'metal', { g: 2, l: 0.6, group: G(q.o) }); const s = 0.4 * kS, o = add(P[0], [0, -0.02, 0.02]), g = G(o), T = hang(o, s * 0.45, s * 1.1, 0.06); [[-0.05, -0.22, 0, 'metal'], [0.06, 0.16, 0.05, d.two ? 'main' : 'metal']].forEach(([x, a, z, c]) => { const W = q => T(xf(q, p => { const X = p[0] * s, Y = p[1] * s; return [x * s + X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a), p[2] * s + z]; })), o1 = superE(0.29, 0.46, 3.4, 26).map(q => [q[0], q[1] - 0.56]);
      K.add(W(slab(o1, 0.09, 0.02)), c, { g: 2, group: g }); K.add(W(move(tube(superE(0.25, 0.42, 3.4, 26).map(q => [q[0], q[1] - 0.56, 0]), 0.026, 6, { loop: true, up: [0, 0, 1] }), [0, 0, 0.09])), c === 'metal' ? 'metal' : 'second', { g: 2, l: 0.4, group: g }); K.add(W(move(ball(0.05, 0.05, 0.02, 9, 4), [0, -0.22, 0.09])), 'dark', { l: 0, group: g }); if (z) for (const [y, w] of [[-0.46, 0.3], [-0.58, 0.36], [-0.7, 0.24]]) K.add(W(move(box(w, 0.05, 0.03, 0.01), [0, y, 0.09])), 'dark', { l: 0, group: g }); }); K.add(T(ringOf(0.05, 0.017, 12, 5)), 'metal', { g: 2, group: g }); }
  else if (m === 'medal' || m === 'pass') { const w = m === 'medal' ? 0.13 : 0.085, P = loopOf(M.L, 0.028), n = 72, Q = along(P, n); skin(Q, rrect(w, 0.024, 0.008, 1), { at: 'ribbon' }, { l: 0.85, c: 50 });
    const s = kS, o = add(P[0], [0, 0.0, 0.03]), g = G(o); if (m === 'medal') { const T = hang(o, 0.2 * s, 0.56 * s, 0.05), A = (q, c, e) => K.add(T(xf(q, p => mul(p, s))), c, { ...e, group: g }); A(move(tube(rrect(0.2, 0.07, 0.03, 2).map(p => [p[0], p[1], 0]), 0.02, 6, { loop: true, up: [0, 0, 1] }), [0, -0.01, 0.0]), 'metal', { g: 2 }); A(move(ringOf(0.045, 0.018, 12, 5), [0, -0.09, 0]), 'metal', { g: 2 }); const c = [0, -0.34, 0], e = d.rim ? flower(0.235, 12, 0.12, 72) : circle(0.225, 32); A(move(plate(e, [[0.93, -0.03], [1, -0.015], [1, 0.02], [0.93, 0.035], [0.83, 0.035], [0.79, 0.018]]), c), 'metal', { g: 2 }); A(move(plate(circle(0.178, 28), [[1, 0], [0.98, 0.026]]), c), 'main', { g: 1, l: 0 }); const q = d.sign === 'heart' ? heart(0.105, 30) : d.sign === 'crown' ? [[-0.11, -0.07], [0.11, -0.07], [0.13, 0.08], [0.055, 0.015], [0, 0.1], [-0.055, 0.015], [-0.13, 0.08]] : star(0.125, 0.06, 5); A(move(slab(q, 0.03, 0.01), add(c, [0, 0, 0.02])), 'metal', { g: 2, l: 0.4 }); }
    else { const T = hang(o, 0.2 * s, 0.72 * s, 0.04), A = (q, c, e) => K.add(T(xf(q, p => mul(p, s))), c, { ...e, group: g }); A(move(box(0.13, 0.07, 0.05, 0.015), [0, -0.02, 0]), 'metal', { g: 2 }); A(move(ringOf(0.04, 0.016, 12, 5), [0, -0.09, 0]), 'metal', { g: 2 }); const c = [0, -0.4, 0]; A(move(box(0.4, 0.54, 0.035, 0.012), c), 'main', { g: 1 }); A(move(box(0.33, 0.3, 0.012, 0.004), add(c, [0, -0.04, 0.02])), 'white', { l: 0 }); A(lay(move(box(0.25, 0.25, 0.012, 0.003), add(c, [0, -0.04, 0.026])), p => [0.5 + (p[0] - c[0]) / 0.25, 0.5 - (p[1] - c[1] + 0.04) / 0.25]), { at: 'badge' }, { l: 0 }); A(move(box(0.12, 0.035, 0.012, 0.004), add(c, [0, 0.2, 0.018])), 'dark', { l: 0 }); A(move(box(0.24, 0.035, 0.012, 0.004), add(c, [0, -0.23, 0.02])), 'second', { l: 0 }); } }
  // ---- chokers ----
  else { const h = (m === 'choker' ? 0.085 : m === 'bow' ? 0.075 : 0.11) * kB, up = 0.165 + (f.up || 0) / 200, B = fixOut(band(up, h, 0.036, m === 'choker' && d.pat ? { at: 'band' } : 'main', { g: d.shine ? 1 : 0 }));
    const front = (s, c, o, y = 0, z = 0.018) => { const g = G(B.F[0].o); K.add(pin(B, 0, s, y, z), c, { ...o, group: g }); };
    if (m === 'choker') { if (d.edge) for (const s of [1, -1]) band(up + s * h * 0.5, 0.022, 0.046, 'second', { l: 0.6 }); if (d.charm) { front(move(ringOf(0.042, 0.018, 12, 5), [0, -h * 0.5, 0]), 'metal', { g: 2 }, 0, 0.03); const s = 0.29 * kS, o = add(add(B.F[0].o, B.F[0].out, 0.045), B.C.n, -h * 0.62), g = G(o); charm(K, d.charm, hang(o, s * 0.42, s * 1.1, s * 0.2), s, { group: g }); } else front(plate(circle(0.075, 20), [[0.9, 0], [1, 0.012], [1, 0.03], [0.82, 0.045]]), 'metal', { g: 2 }); }
    else if (m === 'spikes') { const N = 14; for (let i = 0; i < N; i++) { const a = (i + 0.0) / N * TAU, k = Math.round(a / TAU * B.F.length) % B.F.length, g = G(B.F[k].o); K.add(pin(B, a, cyl(0.038, 0.026, 12, 0.008), 0, 0.022), 'metal', { g: 2, l: 0.7, group: g }); K.add(pin(B, a, cone(0.032, 0.002, d.long ? 0.13 : 0.085, 10), 0, 0.03), 'metal', { g: 2, l: 0.8, group: g }); } if (d.ring) { front(ringOf(0.085, 0.022, 20, 7), 'metal', { g: 2 }, -0.085, 0.075); } }
    else if (m === 'bell') { front(tube(rrect(0.15, h + 0.04, 0.02, 2).map(p => [p[0], p[1], 0]), 0.016, 6, { loop: true, up: [0, 0, 1] }), 'metal', { g: 2 }); const s = kS, o = add(add(B.F[0].o, B.F[0].out, 0.05), B.C.n, -h * 0.45), g = G(o), T = hang(o, 0.13 * s, 0.32 * s, 0.13 * s), A = (q, c, e) => K.add(T(xf(q, p => mul(p, s))), c, { ...e, group: g }); A(move(ringOf(0.035, 0.016, 10, 5), [0, -0.02, 0]), 'metal', { g: 2 }); A(move(ball(0.135, 0.13, 0.135, 18, 11), [0, -0.17, 0]), 'metal', { g: 2 }); A(move(lie(ringOf(0.137, 0.017, 24, 5)), [0, -0.165, 0]), 'metal', { g: 2, l: 0.6 }); A(move(box(0.03, 0.09, 0.03, 0.008), [0, -0.24, 0.108]), 'dark', { l: 0 }); A(move(ball(0.032, 0.032, 0.02, 9, 5), [0, -0.21, 0.13]), 'dark', { l: 0 }); for (const a of [0.8, 1.6, 2.4, -0.8, -1.6, -2.4]) if (d.studs) { const k = ((Math.round(a / TAU * B.F.length)) + B.F.length) % B.F.length; K.add(pin(B, a, ball(0.03, 0.03, 0.022, 10, 5), 0, 0.02), 'metal', { g: 2, l: 0.6, group: G(B.F[k].o) }); } }
    else if (m === 'bow') { const s = 0.42 * kS, g = G(B.F[0].o), z = B.F[0].out, o = add(add(B.F[0].o, z, 0.035), B.C.n, -0.035); let t = 0.0; const T = q => place(q, o, [1, 0, 0], norm([0, 1, -0.45]), norm([0, 0.45, 1])); void t; charm(K, 'bow', q => T(q), s, { group: g, ring: false, mid: true }); }
  }
  return { kit: K, at };
}
// charms side by side in their own colours: a and b become the i-th pair
function swap(K, i) { return { add: (s, c, o) => K.add(s, c === 'a' ? 'c' + i % 5 : c === 'b' ? 'c' + (i + 2) % 5 : c === 'gemA' ? (i % 2 ? 'gemB' : 'gemA') : c, o) }; }
// a tassel hanging from y0: a cap and a skirt of cord
export function tasselOf(A, r, h, y0, cell, cap) { A(loft([[r * 0.55, 0], [r * 0.95, -0.05], [r * 0.9, -0.09]].map(([q, y]) => circle(q, 14).map(([a, b]) => [a, y0 + y, b]))), cap, { g: 2 }); const n = 24; A(loft([[0.8, -0.07], [1, -0.16], [1.05, -h * 0.75], [1.12, -h]].map(([k, y]) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, q = r * k * (i % 2 ? 1.06 : 0.84); return [Math.cos(a) * q, y0 + y, Math.sin(a) * q]; }))), cell, { c: 20 }); }
