// Organ geometry: curved leaf sheets, flowers, fruit bodies and clusters.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, RNG, clamp, mix, noise1 } from './util.js';

// A leaf sheet: base at the origin, growing along +Y, upper face toward +Z.
// droop bends it back over its length, fold lifts the halves, cup curls the edges, wave ruffles the margin.
export function leafSheet(s, tile, o, rng) {
  const nx = s.nx ?? 2, ny = s.ny ?? 5, A = s.aspect ?? .8, g = new THREE.PlaneGeometry(1, 1, nx, ny), p = g.attributes.position, uv = g.attributes.uv;
  const cols = s.cols ?? 2, rows = s.rows ?? 2, tx = tile % cols, ty = rows - 1 - Math.floor(tile / cols), v = k => (o[k] ?? 0) * (1 + rng.n() * .35), droop = v('droop'), fold = v('fold'), cup = v('cup'), wave = v('wave'), tw = (o.twist ?? .15) * rng.n(), side = (o.side ?? .06) * rng.n(), wn = (o.waveN ?? 3) * rng.f(.8, 1.2), ph = [rng.f(0, 6.3), rng.f(0, 6.3)], nz = noise1(rng);
  const C = [[0, 0, 0]]; let th = -(o.lift ?? 0); const M = 208; for (let i = 0; i < M; i++) { th += droop / M * (.4 + 1.2 * i / M); C.push([C[i][0] + Math.cos(th) / M, C[i][1] - Math.sin(th) / M, th]); }
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i), y = uv.getY(i), x = (u - .5) * A, q = Math.abs(x) / (A / 2), k = Math.min(M, Math.round(y * M)), [cy, cz, a] = C[k], m = Math.sin(Math.PI * clamp(y * .92 + .06));
    let z = fold * Math.abs(x) + cup * q * q * A * .5 * m + wave * Math.pow(q, 1.4) * m * (Math.sin(y * wn * 6.283 + ph[x > 0 ? 1 : 0]) + .4 * nz(y * 9 + (x > 0 ? 50 : 0))) + .02 * nz(y * 3 + x * 4 + 90) + (o.crest ?? 0) * Math.pow(y, 5) * (Math.sin(x * 26 + ph[0]) + .5 * Math.sin(x * 61 + ph[1]));
    if (o.ball) { // wraps the sheet around a sphere, for hearted vegetables
      const f = .22 + y * 2.62, r = .43 * (1 + .1 * Math.pow(q, 3) * m + .07 * y * y * y + .012 * Math.sin(y * 14 + x * 9 + ph[0])), l = x / .43 * 1.35; p.setXYZ(i, r * Math.sin(f) * Math.sin(l), .43 - r * Math.cos(f), -r * Math.sin(f) * Math.cos(l)); uv.setXY(i, (tx + .004 + u * .992) / cols, (ty + y * .994) / rows); continue; }
    let xx = x * (1 - .25 * Math.min(1, Math.abs(cup)) * q) + side * y * y; const t = tw * y, ct = Math.cos(t), st = Math.sin(t); [xx, z] = [xx * ct - z * st, xx * st + z * ct];
    p.setXYZ(i, xx, cy + z * Math.sin(a), cz + z * Math.cos(a)); uv.setXY(i, (tx + .004 + u * .992) / cols, (ty + y * .994) / rows);
  }
  g.computeVertexNormals(); return g;
}

const M4 = (pos, q, s) => new THREE.Matrix4().compose(pos, q, V(s, s, s));
export function aim(dir, up) { const y = dir.clone().normalize(), z = up.clone().addScaledVector(y, -up.dot(y)); if (z.lengthSq() < 1e-6) z.set(.3, .1, 1).addScaledVector(y, -y.dot(V(.3, .1, 1))); z.normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z)); }

// Flower: rings of petals around +Y. `open` 0 = bud, 1 = flat.
export function flower(s, rng) {
  const out = [], tiles = (s.cols ?? 2) * (s.rows ?? 2);
  s.rings.forEach((r, ri) => { const n = Math.round(r.n); for (let i = 0; i < n; i++) {
    const a = (i + (ri % 2) * .5 + rng.n() * .07 * (r.jit ?? 1)) / n * 6.283 + ri * .3, open = (r.open ?? .8) + rng.n() * .06, tilt = open * Math.PI / 2, out3 = V(Math.cos(a), 0, Math.sin(a));
    const dir = out3.clone().multiplyScalar(Math.sin(tilt)).add(V(0, Math.cos(tilt), 0)), up = V(0, Math.sin(tilt), 0).addScaledVector(out3, -Math.cos(tilt));
    const g = leafSheet(s, rng.i(0, tiles - 1), { ...s.bend, ...r }, rng); g.applyMatrix4(M4(out3.clone().multiplyScalar(r.r ?? .02).add(V(0, r.y ?? 0, 0)), aim(dir, up), (r.len ?? 1) * (1 + rng.n() * .06))); out.push(g); } });
  const g = mergeGeometries(out); return g;
}

// Fruit body: stem at the origin, growing along +Y, unit length.
export function fruitBody(s, rng, U = 28, W = 20) {
  const pos = [], uv = [], idx = [], rad = (s.rad ?? .5) * (1 + rng.n() * .04), lobes = Math.round(s.lobes ?? 0), lp = rng.f(0, 6.3), sq = rng.n() * .04, lean = (s.lean ?? .04) * rng.n(), off = rng.dir().multiplyScalar(50);
  const lump = d => { const p = d.clone().multiplyScalar(1.7).add(off); return Math.sin(p.x * 1.3 + Math.sin(p.y * 1.7)) * Math.cos(p.z * 1.1 + p.y) };
  for (let j = 0; j <= W; j++) for (let i = 0; i <= U; i++) {
    const v = j / W, ph = v * Math.PI, th = i / U * 6.28318, c = Math.cos(ph), sn = Math.sin(ph); let R = Math.pow(sn, s.pow ?? 1), y = .5 - .5 * Math.sign(c) * Math.pow(Math.abs(c), s.flat ?? 1);
    const e = s.pear ?? 0; R *= 1 - e * Math.pow(1 - y, 1.6) * (1 - .1 * e); R *= 1 - (s.taper ?? 0) * Math.pow(y, s.taperP ?? 1.2);
    if (s.nip) y += s.nip * Math.exp(-Math.pow(sn / .3, 2)) * (v > .5 ? 1 : -.45);
    const dt = (s.dimple ?? 0) * Math.exp(-Math.pow(sn / .42, 2)), db = (s.dimple2 ?? 0) * Math.exp(-Math.pow(sn / .4, 2)); y += v < .5 ? dt : -db;
    if (lobes) { const cs = .5 + .5 * Math.cos(th * lobes + lp + .5 * Math.sin(th + lp)); R *= 1 - (s.lobe ?? .08) * Math.pow(1 - cs, s.lobeP ?? 2) * (s.lobeEnd ? Math.pow(y, .7) : 1); if (s.lobeB) y += v > .5 ? s.lobeB * cs * Math.exp(-Math.pow(sn / .6 - .7, 2) * 3) : 0; }
    if (s.waist) R *= 1 - s.waist * Math.exp(-Math.pow((y - .5) / .17, 2)); // a peanut has two bellies
    if (s.suture) R *= 1 - s.suture * Math.exp(-Math.pow(Math.sin(th / 2) / .13, 2));
    const d = V(Math.cos(th) * sn, c, Math.sin(th) * sn); R *= 1 + (s.lump ?? .025) * lump(d);
    let x = Math.cos(th) * R * rad * (1 + sq), z = Math.sin(th) * R * rad * (1 - sq); x += lean * y; if (s.squash) x *= s.squash;
    if (s.bend) { const a = s.bend * (y - .15), ra = 1 / s.bend; const r0 = ra - x; x = ra - r0 * Math.cos(a); y = r0 * Math.sin(a) + .15; }
    pos.push(x, y, z); uv.push(i / U, v);
  }
  for (let j = 0; j < W; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i, b = a + 1, c = a + U + 1, d = c + 1; if (j) idx.push(a, c, b); if (j < W - 1) idx.push(b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal, T = V(); // weld the seam and the poles so shading stays continuous
  for (let j = 0; j <= W; j++) { const a = j * (U + 1), b = a + U; T.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, T.x, T.y, T.z); n.setXYZ(b, T.x, T.y, T.z); }
  for (const j of [0, W]) { T.set(0, 0, 0); for (let i = 0; i <= U; i++) T.add(V(n.getX(j * (U + 1) + i), n.getY(j * (U + 1) + i), n.getZ(j * (U + 1) + i))); T.normalize(); for (let i = 0; i <= U; i++) n.setXYZ(j * (U + 1) + i, T.x, T.y, T.z); }
  return g;
}

// Many small bodies as one organ: grape bunches, raspberries, cereal ears.
export function cluster(s, rng) {
  const out = [], n = Math.round(s.n * rng.f(.85, 1.15)), base = [0, 1, 2].map(() => fruitBody(s.unit, rng, s.unit.u ?? 12, s.unit.v ?? 8));
  const add = (p, d, sc, up = V(.2, .1, 1)) => out.push(base[rng.i(0, 2)].clone().applyMatrix4(M4(p, aim(d, up), sc)));
  if (s.form === 'bunch') { const pts = []; for (let i = 0; i < n * 14 && pts.length < n; i++) { const y = Math.pow(rng.r(), .8), R = (s.r ?? .24) * Math.sin(Math.PI * Math.pow(clamp(y * .9 + .08), .55)) * (1 - y * .35), a = rng.f(0, 6.283), p = V(Math.cos(a) * R, y, Math.sin(a) * R); if (pts.every(q => q.distanceTo(p) > s.size * .74)) { pts.push(p); add(p.clone().add(V(0, -s.size / 2, 0)), rng.dir().multiplyScalar(.5).add(V(p.x * 3, .8, p.z * 3)), s.size * rng.f(.88, 1.1)); } } }
  else if (s.form === 'ear') { // cereal head: alternating spikelets on an arching axis, with awns
    const c = s.curve ?? .3, at = t => V(c * t * t * .5, t * (1 - c * c * .12 * t), 0), ranks = Math.round(s.ranks ?? 4);
    for (let i = 0; i < n; i++) { const t = i / n, a = (i % ranks) / ranks * 6.283 + (s.spin ?? 0) * i, p = at(t), tan = at(t + .02).sub(p).normalize(), o = V(Math.cos(a), 0, Math.sin(a)), d = tan.clone().addScaledVector(o, s.splay ?? .45), k = s.size * (.65 + .5 * Math.sin(Math.PI * clamp(t * .85 + .12))) * rng.f(.92, 1.08); p.addScaledVector(o, s.size * .22 + (s.r ?? 0) * Math.sin(Math.PI * clamp(t * .8 + .1))); add(p, d, k, o);
      if (s.awn) { const e = d.clone().normalize().multiplyScalar(s.awn * rng.f(.7, 1.1)).addScaledVector(tan, s.awn * .5), b = p.clone().addScaledVector(d.normalize(), k * .85), w = V().crossVectors(e, o).normalize().multiplyScalar(.006), tip = b.clone().add(e), g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([...b.clone().add(w).toArray(), ...b.clone().sub(w).toArray(), ...tip.toArray(), ...b.clone().add(w).toArray(), ...tip.toArray(), ...b.clone().sub(w).toArray()], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([.5, .4, .52, .4, .51, .9, .5, .4, .51, .9, .52, .4], 2)); g.setIndex([0, 1, 2, 3, 4, 5]); g.computeVertexNormals(); out.push(g); } } }
  else if (s.form === 'panicle') { const c = s.curve ?? .8; for (let b = 0; b < (s.branches ?? 10); b++) { const t0 = b / (s.branches ?? 10) * .7, a = b * 2.4, L = (1 - t0) * rng.f(.5, .75), o = V(Math.cos(a), 0, Math.sin(a)); let p = V(c * t0 * t0 * .5, t0, 0), d = V(o.x * .35 + c * t0, 1, o.z * .35).normalize(); const m = Math.round(n / (s.branches ?? 10)); for (let i = 0; i < m; i++) { d.y -= c * 2.1 / m; d.x += c * .35 / m; d.normalize(); p = p.clone().addScaledVector(d, L / m); const q = rng.dir().multiplyScalar(.35).add(d); add(p.clone(), q, s.size * rng.f(.85, 1.1)); } } }
  else { for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = V(Math.cos(a) * r, -y, Math.sin(a) * r), k = s.taper ? 1 - s.taper * (d.y * .5 + .5) : 1; add(V(d.x * (s.r ?? .3) * k, .5 + d.y * .42, d.z * (s.r ?? .3) * k), d, s.size * rng.f(.88, 1.1)); } } // 'ball'
  return mergeGeometries(out);
}
