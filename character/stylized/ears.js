/* Her ears: a plain, flat half disc on the side of her head, like a toy figure's (from the front: a half circle), that can be
   pulled into a long elf ear. One smooth shape: every ring of the elf ear has its twin on the human ear, so every step between is an ear too.

   - Data: { size, tall, elf, turn, open, out, hair } in the character file as `ears`. No `ears` in a file: she has none, as before.
   - They hang on the Head mesh, drawn with the head's own picture (a spot of plain skin on it), so her skin colour, the head
     sliders and every move carry them. The place is measured on whatever head is up, beside the eyes (or where the
     head's own FitEarLeft / FitEarRight say) (gear-fit.js: HeadFit), on each side.
   - fit() tells the head's measurements where the ears and lobes are (H.ear, H.lobe, H.lobeSeat), so earrings, glasses and
     headphones (gear.js) go by them. A head that brings its own ears keeps those.
   - Hair: `hair: 'behind'` lays her hair flat round the ear and the ear stands clear of it; 'over' leaves her hair alone, and
     only what is longer than the hair is thick comes out (an elf's tips).
   - Under headphones the ear is away, but an elf's tips lie flat and come out behind the cup. Under a hat the ears go down
     and lean back until they are clear of it; hoods and helmets cover them. */
import { cl, mix, ss, add, sub, mul, dot, cross, len, norm } from './gear-kit.js';
const PI = Math.PI, TAU = PI * 2, RINGS = 22, SEG = 28, LOBE = [7, 8], HOLE = [4, 7];   // the ring and the point on it an earring goes through: on an elf ear, on the half disc's lower edge
export const EARS = { size: 100, tall: 100, elf: 0, turn: 0, open: 0, out: 0, hair: 'behind' };
export const LIMIT = { size: [50, 250], tall: [60, 260], elf: [0, 100], turn: [-45, 45], open: [-30, 45], out: [-60, 200] };

// ---------- the shape ----------
// Rings from under the lobe (q 0) to the top or the tip (q 1), each as [back, up, out] from the middle of the ear's root, in studs.
// s: { size, tall, elf, turn, open, out } in 0..1 and radians (tall: its height alone, times this); lift: how much further out it stands at the lobe and above (to clear
// her hair); flat: pressed to her head,
// under a cup of this radius, with the tip this far out
export function earShape(s, lift = [0, 0], flat = 0, cup = 0) {
  const e = s.elf, ta = s.tall || 1, far = Math.max(0, s.out - 1), big = cl(Math.max(0, s.size - 2) * 2 + far * 1.4, 0, 1), P = [], D = [], k = s.size, LS = [], RD = 0.165, TH = 0.05 * mix(1, k, 0.5) / k, EDGE = 0.32, RO = RD * (1 + 0.55 * s.out) + (s.past || 0) / k, sl = Math.sin(s.lean || 0), co2 = Math.cos(s.lean || 0);   // RD: half its height; RO: how far out it goes; TH: half its thickness; EDGE: how much of it is rounded off
  const bez = (a, b, c, t) => [0, 1].map(i => a[i] * (1 - t) * (1 - t) + 2 * b[i] * t * (1 - t) + c[i] * t * t);
  for (let i = 0; i <= RINGS; i++) {
    const f = PI * i / RINGS, q = (1 - Math.cos(f)) / 2, r = Math.sin(f);
    // human: a flat half disc standing out from her head, its face to the front
    const hs = [0, -RD * ta * Math.cos(f)], L = (0.02 + 0.13 * cl(s.out, 0, 1) + 0.05 * far) * mix(1, k, 0.5) * e * mix(0.6, 1, ss(0, 0.3, q)) + mix(lift[0], lift[1], ss(0.12, 0.55, q)); LS.push(L);
    // elf: the same root, drawn out into a long clean point, up, back and away from her head
    const leaf = q < 0.3 ? Math.sqrt(Math.max(0, 1 - (1 - q / 0.3) ** 2)) : Math.max(0, 1 - ((q - 0.3) / 0.7) ** 1.3), A = [-0.015, -0.2 * mix(1, ta, 0.4)], B = [-0.01, 0.17 * ta], T = [0.36, 0.5 * ta], c = bez(A, B, T, q), c2 = bez(A, B, T, Math.min(1, q + 0.01)), c1 = bez(A, B, T, Math.max(0, q - 0.01)), dx = c2[0] - c1[0], dy = c2[1] - c1[1], dl = Math.hypot(dx, dy) || 1;
    const ew = 0.138 * leaf, eh = 0.13 * Math.pow(leaf, 0.85), eo = (0.2 + 0.3 * far) * Math.pow(q, 1.5);
    const mid = [mix(hs[0], c[0], e), mix(hs[1], c[1], e)], nx = mix(1, dy / dl, e), ny = mix(0, -dx / dl, e), nl = Math.hypot(nx, ny), w = ew, h = eh, o = eo, root = mix(1, 1 - ss(mix(0.34, 0.12, big), mix(0.6, 0.86, big), q), ss(0, 0.35, e));
    const ring = [], dent = [];
    for (let j = 0; j < SEG; j++) {
      const a = j / SEG * TAU, ca = Math.cos(a), sa = Math.sin(a), g = sa > 0 ? Math.pow(sa, 0.8) : 0, rho = Math.min(1, Math.hypot(r * g, Math.cos(f))), t = Math.max(0, (rho - 1) / EDGE + 1), out = RO * r * g;
      const x = mix(Math.sign(ca) * Math.min(1, Math.abs(ca) * 60) * TH * Math.sqrt(1 - t * t) + out * sl, Math.sign(ca) * Math.pow(Math.abs(ca), 0.86) * w, e);   // from the back over the outside to the front, and back along the inside
      let z = sa >= 0 ? L + mix(out * co2, o + h * Math.pow(sa, 0.88), e) : mix(L + mix(0, o + h * 0.5 * sa, e), -0.1, root * ss(0, 0.45, -sa));
      // the dent: a soft leaf along the middle, a little to the front
      const dq = (q - mix(0.56, 0.5, e)) / mix(0.4, 0.5, e), dc = (ca + 0.1) / 0.8, m = sa > 0 ? 1 - ss(0.25, 1, Math.hypot(dq, dc)) : 0; z -= m * h * 0.46 * ss(0.1, 0.5, e);
      if (flat) z = (sa >= 0 ? 0.03 + z * 0.12 : mix(Math.min(z, 0.01), 0.03 + (L + o) * 0.12, ss(0.55, 0.95, q))) + (sa >= 0 ? 0.13 : 0.07) * leaf * ss(0.5, 0.7, q) + flat * ss(0.4, 0.6, q) * ss(cup - 0.03, cup + 0.17, Math.hypot(mid[0], mid[1]) * k);
      ring.push([mid[0] + nx / nl * x, mid[1] + ny / nl * x, z]); dent.push(m * ss(0.1, 0.5, e));
    }
    P.push(ring); D.push(dent);
  }
  // size, then opened out from its front edge, then turned about its middle; the root stays in her head
  const co = Math.cos((flat ? 0 : s.open)), so = Math.sin((flat ? 0 : s.open)), ct = Math.cos(s.turn), st = Math.sin(s.turn), piv = -0.135 * k;
  const at = (p, L) => { let b = p[0] * k, v = p[1] * k, z = p[2] > 0 ? (p[2] - Math.min(p[2], L) * 1) * k + Math.min(p[2], L) : p[2]; const u = b - piv; if (z > -0.09) { const nb = piv + u * co - z * so * 0.35; z = z + u * so; b = nb; } return [b * ct + v * st, v * ct - b * st, z]; };
  return { P: P.map((r, i) => r.map(p => at(p, LS[i]))), D, LS };
}
// a mesh from the rings: closed at both ends
function skinOf({ P, D }) {
  const p = [], c = [], idx = [], mid = r => r.reduce((a, q) => add(a, q, 1 / r.length), [0, 0, 0]); p.push(mid(P[0])); c.push(0); const n = P.length;
  for (let i = 1; i < n - 1; i++) for (let j = 0; j < SEG; j++) { p.push(P[i][j]); c.push(D[i][j]); } p.push(mid(P[n - 1])); c.push(0); const id = (i, j) => 1 + (i - 1) * SEG + (j % SEG), last = p.length - 1;
  for (let j = 0; j < SEG; j++) { idx.push(0, id(1, j + 1), id(1, j)); idx.push(last, id(n - 2, j), id(n - 2, j + 1)); for (let i = 1; i < n - 2; i++) idx.push(id(i, j), id(i, j + 1), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i + 1, j)); }
  return { p, c, idx, id };
}

export function makeEars(ctx) {
  const { THREE, soft, ramp, el, OUTLINE, outlineMat } = ctx, outlineOn = ctx.outlineOn || (() => true), gear = () => ctx.gear && ctx.gear(), hats = () => ctx.hats && ctx.hats();
  let cur = null, head = null, H = null, hs = 1, on = null, key = '', uvAt = null, roots = null, rev = 0;
  const clean = o => { if (!o) return null; const out = { ...EARS }; for (const [k, [a, b]] of Object.entries(LIMIT)) if (Number.isFinite(+o[k])) out[k] = cl(Math.round(+o[k]), a, b); out.hair = o.hair === 'over' ? 'over' : 'behind'; return out; };

  // ---------- where they go: measured on both sides of this head ----------
  function measure() {
    roots = {};
    for (const [k, sg] of [['L', 1], ['R', -1]]) {
      const B = H.side(sg, false), A = H.side(sg, true), F = (H.points || {})[sg > 0 ? 'FitEarLeft' : 'FitEarRight'], y = F ? F[1] : H.eye.y - 0.045, z = F ? F[2] : (H.mid || 0) - 0.03, X = (dz, dy) => { const q = B.around(-sg * (z + dz), y + dy, 0.05); return q.length ? q[q.length >> 1] : H.half; }, x = X(0, 0);
      const n = norm([sg, -sg * -cl((X(0, -0.14) - X(0, 0.14)) / 0.28, -0.3, 0.3) * 1, sg * 0]), up = norm(sub([0, 1, 0], mul(n, n[1]))), back = mul(cross(up, n), sg);
      const T = dy => { const a = A.around(-sg * z, y + dy, 0.09), t = a.length ? a[Math.floor(a.length * 0.6)] - X(0, dy) : 0; return t > 0.03 ? t : 0; };
      const tail = Math.max(...[-0.12, -0.24, -0.36].flatMap(dz => [-0.25, -0.1, 0.05].map(dy => { const a = A.around(-sg * (z + dz), y + dy, 0.09); return a.length ? Math.max(...a) - X(dz, dy) : 0; }))) > 0.64;   // bunches hang here: they aren't pressed
      roots[k] = { tail, sg, o: [sg * x, y, z], n, up, back: back[2] > 0 ? mul(back, -1) : back, thick: [T(-0.15), T(0.1)], beside: Math.min(Math.max(T(0.1), T(0.03), T(-0.04)), T(0.3) + 0.06) };
    }
  }
  const place = (R, p) => add(add(add(R.o, R.back, p[0]), R.up, p[1]), R.n, p[2]);

  // ---------- what else is on her head ----------
  const mode = () => { const g = gear(), h = hats(), S = g && g.on.sound, hat = h && h.design ? h.info : null; return { cup: S && S.mesh.visible ? (S.b.low !== undefined && H ? cl((own || H).ear.L[1] - S.b.low, 0.2, 0.6) : 0.33) : 0, hat, hood: !!(hat && hat.cover.hood), hatKey: hat ? h.design.name + h.design.seed + hat.tris + Math.round(hat.rim[18] * 20) + Math.round(hat.rim[0] * 20) : '' }; };
  // a point of the ear inside the hat, or where the hat is
  function touches(M, pts) { const F = M.hat.cover.first; let n = 0; for (const p of pts) { const x = p[0] * 15, y = p[1] * 15 - 10, z = p[2] * 15, L = Math.hypot(x, y, z), e = cl(Math.round(Math.asin(y / L) * 90 / PI) + 45, 0, 90), a = ((Math.round(Math.atan2(x, z) * 90 / PI) % 180) + 180) % 180; if (L > F[e * 180 + a] - 0.35) n++; } return n; }

  function build(M) {
    const rad = PI / 180, s = { size: cur.size / 100, tall: 1 + (cur.tall / 100 - 1) / Math.max(1, cur.size / 100) ** 0.7, elf: cur.elf / 100, turn: cur.turn * rad, open: (18 + cur.open) * ss(0, 0.6, cur.elf / 100) * rad, out: cur.out / 100, lean: (24 - cur.open * 0.6) * rad }, out = {}; let flat = 0;
    if (M.hood) return null; if (M.cup) { if (s.elf < 0.3 || (0.2 + 0.42 * s.elf * mix(1, s.tall, 0.8)) * s.size < M.cup + 0.22) return null; flat = 0.1 + Math.min(0.19, Math.max(...roots.L.thick)); s.turn = cl(s.turn + 0.3, 0.2, 0.9); }
    for (const [k, R] of Object.entries(roots)) {
      // a half disc stands clear of her hair: past hair that goes on below it, and as far out where the hair ends beside it
      const behind = cur.hair === 'behind' && !flat, soft = 1 - ss(0, 0.5, s.elf), lo = R.thick[0] > 0.38 ? 0 : R.thick[0], low = lo ? Math.max(0, lo - 0.03) : 0, grown = ss(1, 1.4, s.tall), top = lo ? mix(low, Math.max(low, Math.min(R.thick[1], 0.5) - 0.03), grown) : 0; s.past = behind && lo < 0.06 ? (lo ? grown : 1) * cl(R.beside + (R.beside ? 0.01 : 0), 0, 0.33) * soft * (M.hat ? 0.35 : 1) : 0;
      const lift = R.thick.map((t, i) => behind ? mix(Math.min(t, 0.09), i ? top : low, soft) : 0), lie = Math.max(...R.thick.map(t => mix(Math.min(t, 0.09), lo ? t : Math.min(t, 0.04), soft)));
      let r = { ...R, o: add(R.o, [0, (-0.035 + 0.165 * ((M.hat ? 0 : 0.45) * Math.max(0, s.tall - 1) * s.size + 0.5 * Math.max(0, s.size - 2))) * soft, 0]) };   // what is taller goes up more than down
      const R0 = r; let sh = earShape(s, lift, flat, M.cup);
      if (M.hat) for (let i = 1; i <= 12 && touches(M, sh.P.flat().filter(p => p[2] > 0).map(p => place(r, p))); i++) { r = { ...R0, o: add(R0.o, [0, -0.02 * Math.min(i, 7), 0]) }; sh = earShape({ ...s, turn: s.turn + i * 7 * rad * (0.3 + 0.7 * s.elf), size: s.size * (1 - 0.025 * i), tall: mix(s.tall, Math.min(s.tall, 1), i / 12) }, lift, flat); }
      // the root goes into her head wherever it curves away under a big ear
      const B = H.side(R.sg, false); sh.P.forEach((ring, i) => { for (const q of ring) if (q[2] < -0.02) { const w = place(r, q), d = B.at(-R.sg * w[2], w[1], -1), gap = d > 0 ? Math.max(0, Math.abs(w[0]) - d + 0.05) : 1; q[2] = mix(q[2] - Math.min(gap, 0.42), sh.LS[i] - (low ? 0.02 : 0.05) - (i > RINGS / 2 ? 0.13 * s.size * (1 + 0.5 * s.out) * Math.sin(PI * i / RINGS) * soft : 0), low ? ss(0.03, 0.1, gap) : ss(0.12, 0.34, gap)); } });   // but past her jaw or the top of her head the ear ends beside her, and nothing goes round under them
      // hair over her ears: what barely comes through stays under it
      if (cur.hair === 'over' && !flat && R.thick.some(t => t)) { const A = H.side(R.sg, true); let past = 0; for (const q of sh.P.flat()) { const w = place(r, q); past = Math.max(past, Math.abs(w[0]) - A.at(-R.sg * w[2], w[1], 0)); } if (past < 0.09) return null; }
      const m = skinOf(sh); out[k] = { R: r, m, sh, lie, s };
    }
    return out;
  }
  const sideName = { L: 'Her left ear', R: 'Her right ear' };
  function clear() { const g = gear(); if (g) delete g.on.ears; if (!on) return; for (const q of Object.values(on)) { head && head.remove(q.mesh); q.mesh.geometry.dispose(); q.mesh.material.dispose(); q.mesh.children.forEach(c => c.material.dispose()); } on = null; }

  // puts them on (again) for the head, the sliders and whatever is on her head now
  function draw(M, cup) {
    clear(); if (!H || !head) return; const B = cur && roots ? build(M) : null; tell(B, M, cup); if (!B) return;
    on = {}; const press = [];
    for (const [k, { R, m, lie, s }] of Object.entries(B)) {
      const n = m.p.length, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3), idx = m.idx.slice();
      for (let i = 0; i < n; i++) { const q = place(R, m.p[i]); pos[i * 3] = -q[0] * hs; pos[i * 3 + 1] = q[1] * hs; pos[i * 3 + 2] = -q[2] * hs; uv.set(uvAt, i * 2); const c = 1 - 0.17 * ss(0.12, 0.6, m.c[i]); col.set([c, c * 0.985, c * 0.97].map(v => c === 1 ? 1 : v), i * 3); }
      if (R.sg > 0) for (let t = 0; t < idx.length; t += 3) [idx[t], idx[t + 1]] = [idx[t + 1], idx[t]];
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      // the dent is told by its colour: the light on it stays that of the whole ear, or the toon steps would break it up
      { const N = g.attributes.normal, o = norm(add(add(R.n, R.back, -Math.sin(s.open)), [0, 0, 0])), f = [-o[0], o[1], -o[2]]; for (let i = 0; i < n; i++) if (m.c[i] > 0) { const t = Math.min(1, m.c[i] * 2.2), q = norm([mix(N.getX(i), f[0], t), mix(N.getY(i), f[1], t), mix(N.getZ(i), f[2], t)]); N.setXYZ(i, ...q); } }
      const mat = soft(new THREE.MeshToonMaterial({ map: head.material.map, color: head.material.color, gradientMap: ramp, vertexColors: true })), mesh = new THREE.Mesh(g, mat); mesh.name = sideName[k]; mesh.castShadow = true;
      head.add(mesh); const sc = new THREE.Vector3(); head.updateWorldMatrix(true, false); head.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), sc);
      const w = OUTLINE / Math.max(1e-4, sc.x), lm = outlineMat(w), lk = 'ear-line' + w.toFixed(4); lm.customProgramCacheKey = () => lk; const ol = new THREE.Mesh(g, lm); ol.userData.isOutline = true; ol.visible = outlineOn(); mesh.add(ol); on[k] = { mesh, R };
      if (cur.hair === 'behind' && !R.tail && R.thick[0] <= 0.38 && (s.elf > 0.02 || !R.thick[0]) && (R.beside || R.thick.some(t => t))) press.push({ kind: 'disc', o: add(R.o, R.n, lie), n: R.n, r: Math.min(0.2, mix(0.17, 0.13, ss(0, 0.5, s.elf)) * s.size) });
    }
    const g = gear(); if (g && press.length) g.on.ears = { mesh: on.L.mesh, b: { press } };   // gear.js presses her hair for everything on its list
  }
  // the head's measurements learn where the ears are
  function tell(B, M, cup) {
    const g = gear(); if (!own) { return; } const was = JSON.stringify([H.lobe, H.hasEars]);
    if (!B) { if (!cur) { Object.assign(H, { ear: own.ear, lobe: own.lobe, hasEars: own.hasEars, lobeSeat: null, lobeFree: false }); } }
    else if (!M.cup) { const E = {}, L = {}, seat = {}; for (const [k, { R, sh, lie }] of Object.entries(B)) { E[k] = [R.o[0], R.o[1], R.o[2]]; const w = ss(0, 0.5, cur.elf / 100), a = sh.P[HOLE[0]][HOLE[1]], b = sh.P[LOBE[0]][LOBE[1]], p = L[k] = place(R, a.map((v, i) => mix(v, b[i], w))).map(v => +v.toFixed(4)); seat[k] = seatOn(R, sh, p, lie); }
      Object.assign(H, { ear: E, lobe: L, lobeSeat: seat, hasEars: true, lobeFree: cur.hair === 'behind' }); }
    if (g && g.lobes && (cup || was !== JSON.stringify([H.lobe, H.hasEars]))) g.lobes();
  }
  // how a stud lies on the lobe: which way it faces (the skin round that spot), how far off the spot it has to stand so a stud
  // this wide touches the ear and never sinks into it, and how much room a hanging earring has beside her face and hair
  function seatOn(R, sh, p, lie) {
    const W = 0.12, near = [], P = sh.P; let n = [0, 0, 0]; for (let i = 1; i < P.length - 1; i++) for (let j = 1; j < SEG / 2; j++) { const q = place(R, P[i][j]), d = len(sub(q, p)); if (d > W * 1.6) continue; near.push(q); if (d < W) { const u = sub(place(R, P[i + 1][j]), place(R, P[i - 1][j])), v = sub(place(R, P[i][j + 1]), place(R, P[i][j - 1])); let c = norm(cross(u, v)); if (c[0] * R.sg < 0) c = mul(c, -1); n = add(n, c); } }
    n = norm(add(norm(n), norm([R.sg * 0.88, 0, 0.47]), 0.5)); { const q = 1 - ss(0, 0.5, cur.elf / 100); n = norm(add(add(n, R.n, 1.4 * q), R.back, -2.2 * q)); }   // a stud lies on the half disc's face
    n = norm([n[0], cl(n[1], -0.28, 0.3), n[2]]); let h = 0; for (const q of near) { const d = sub(q, p), a = dot(d, n); if (len(sub(d, mul(n, a))) < W) h = Math.max(h, a); }
    const side = Math.max(...[0, 0.1, 0.2, 0.3].map(y => { const Y = p[1] - y, z = -R.sg * p[2], sk = H.side(R.sg, false).at(z, Y, 0), hr = H.side(R.sg, true).at(z, Y, 0); return cur.hair === 'behind' ? Math.max(sk, Math.min(hr, sk + lie + Math.max(0, Math.abs(Y - R.o[1]) - 0.15) * 1.1)) : hr; })),   // her hair comes back to its own thickness below the ear
      f = v => +v.toFixed(3); return { n: n.map(f), h: f(h), room: f(cl(Math.abs(p[0]) - side, -0.05, 1)) };
  }

  // ---------- a new head ----------
  let own = null, cupWas = 0;
  // called by gear.js as soon as a head is measured, before anything is hung on it
  function fit(m, h, scale) {
    on = null; head = m; H = h; hs = scale; own = null; roots = null; rev++; if (!head || !H || head.userData.toon || head.children.some(k => k.isMesh && /^Ear(Left|Right)$/.test(k.name))) return;   // it has its own
    own = { ear: H.ear, lobe: H.lobe, hasEars: H.hasEars }; measure();
    // a spot of plain skin on the head's picture: beside the ear, where nothing is painted
    const P = head.geometry.attributes.position, U = head.geometry.attributes.uv; if (U) { let best = 1e9, at = 0; const r = roots.L.o; for (const i of new Set(H.skin.idx)) { const d = Math.hypot(-P.getX(i) / hs - r[0], P.getY(i) / hs - r[1] + 0.1, -P.getZ(i) / hs - r[2] + 0.1); if (d < best) { best = d; at = i; } } uvAt = [U.getX(at), U.getY(at)]; } else uvAt = [0, 0];
    key = ''; settle();
  }
  // whatever changed (sliders, hat, headphones): right before the next picture
  function settle() { if (!head || !own) return false; const M = mode(), k = JSON.stringify([rev, cur, M.cup, M.hatKey, M.hood]); if (k === key) return false; const cup = M.cup !== cupWas; cupWas = M.cup; key = k; draw(M, cup); return true; }
  function tick() { if (settle()) { const g = gear(); if (g) g.press(); } }
  // headphones step aside for a moment while her ears are being changed, or there would be nothing to see
  let peek = 0; const look = () => { const S = gear() && gear().on.sound; if (!S || !(S.mesh.visible || peek)) return; S.mesh.visible = false; clearTimeout(peek); peek = setTimeout(() => { peek = 0; const T = gear().on.sound; if (T && !(hats() && hats().covers && hats().covers('sound'))) T.mesh.visible = true; }, 2500); };
  const set = o => { cur = o ? clean({ ...(cur || EARS), ...o }) : null; syncUI(); };

  // ---------- sliders ----------
  let UI = null;
  function buildUI(host, slider, pills) {
    UI = { r: {} }; const top = el('div', { class: 'wb-pills' }); host.append(top); UI.b = pills(top, [['none', 'None'], ['human', 'Human'], ['elf', 'Elf']], 'none', v => { if (v === 'none') return set(null); set({ elf: v === 'elf' ? 100 : 0 }); look(); });
    const box = UI.box = el('div', { style: 'margin-top:.6rem' }); host.append(box); const f = v => v > 0 ? '+' + v : v;
    for (const [k, label, fmt] of [['size', 'Size', v => (v / 100).toFixed(2) + '×'], ['tall', 'Tall', v => (v / 100).toFixed(2) + '×'], ['elf', 'Elf', v => v], ['turn', 'Turn', f], ['open', 'Open', f], ['out', 'Stick out', v => v]]) UI.r[k] = slider(box, label, LIMIT[k][0], LIMIT[k][1], EARS[k], fmt, v => { if (cur && cur[k] !== v) { cur = { ...cur, [k]: v }; mark(); look(); } });
    const h = el('div', { class: 'wb-pills', style: 'margin-top:.5rem' }); box.append(h); UI.h = pills(h, [['behind', 'Hair behind ears'], ['over', 'Hair over ears']], 'behind', v => { if (cur) set({ hair: v }); look(); }); syncUI();
  }
  const mark = () => { const v = !cur ? 0 : cur.elf >= 50 ? 2 : 1; UI.b.forEach((b, i) => b.classList.toggle('is-on', i === v)); };
  function syncUI() { if (!UI) return; UI.box.hidden = !cur; mark(); if (!cur) return; for (const [k, r] of Object.entries(UI.r)) if (+r.value !== cur[k]) { r.value = cur[k]; r.dispatchEvent(new Event('input')); } UI.h.forEach(b => b.classList.toggle('is-on', b.dataset.id === cur.hair)); }

  return { fit, settle, tick, set, buildUI, get worn() { return cur; }, get on() { return on; }, get roots() { return roots; },
    random: () => { const r = (a, b) => Math.round(a + Math.random() * (b - a)); set({ size: r(75, 145), tall: r(80, 150), elf: Math.random() < 0.5 ? 0 : r(45, 100), turn: r(-15, 25), open: r(-10, 20), out: r(0, 50) }); },
    exportEars: () => cur ? { ...cur } : null, importEars: o => set(clean(o)) };
}
