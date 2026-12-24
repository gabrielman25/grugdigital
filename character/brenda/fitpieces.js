/* Necklaces and bags fitted to the new body (work in progress). Read src/character/wip/README.md ("Necklaces and bags").

   makeFitPieces(ctx) returns { attach(torsoFit), tick(dt), info() }. wip.js calls attach() each time the studio's torso
   pieces arrive in torsoFit (the Group riding the chest bone: one child per piece, named by the studio's file, 'Necklace',
   'Bag', 'Sword'…) and tick() every frame.

   The studio's necklace and bag were shaped by the accessory engines for its own stand-in body, so on her they float or
   cut through her. For each of the two that is worn (GrugAcc.worn() in the hidden studio says which design), the
   studio's copy is hidden and one fitted to HER is drawn instead; swords and anything else stay as they come.
   - One source: the design is read from the studio at runtime and built by the engines' own code (GrugJewelry.build,
     GrugEyewear.bakeSingle); nothing about a piece is copied here. The jewelry engine measures a body through a "body
     field" (front and back surfaces of the neck and chest, in its centimetres); this module makes that field from her
     mesh with the sliders' shapes on, and hands the engine a stand-in that carries it, so the engine lays the chain round
     her neck and over her chest and hangs the pendants on her.
   - The necklace field is draped: across her (each row's upper hull, so a cord bridges the cleavage instead of dipping
     into it) and down her (below the bust a cord hangs on, receding at most HANG per unit drop, instead of tucking under).
   - Bag: the engine's bag (body, flap, closure, handle, keychains, the two rings) is kept, its strap is not: the strap is
     a sash in the plane through her left shoulder and the bag's two rings, lying on the convex hull of her cross-section
     in that plane (cut exactly from her triangles at the strap's middle and both edges), so it goes round the bust, over
     the waist and onto the hip without entering her, whatever the sliders say. The bag hangs at her right hip, pushed
     out until its back clears the widest part of her under it. The strap is made here in the engine's kind and size
     (chain or cord: a tube; strap or wide strap: a flat band; beads or pearls: beads), read off the engine's own strap.
   - Rigging: every piece is a SkinnedMesh on her skeleton. A cord or strap takes, point by point, the bone weights of
     the nearest skin (no arm bones); pendants and the bag ride as one (the weights at their middle); the strap's ends
     blend into the bag's weights, so the two stay joined.
   - Rebuilt 150 ms after the sliders (or the bust panel) change; never per frame. */
export function makeFitPieces(ctx) {
  const { THREE, body, root, morphed, ramp, outlineMat, soft, AW, CLEAR_X } = ctx;
  const G = body.geometry, NV = G.attributes.position.count, UV1 = G.attributes.uv1 || G.attributes.uv2;
  const SI = G.attributes.skinIndex, SW = G.attributes.skinWeight, bones = body.skeleton.bones, bname = bones.map(b => b.name);
  const ARM = /arm|hand/i, LEG = /leg|foot|toes/i;
  const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  // which vertices are her skin (not the hidden outfit pieces in the clear column) and not her arms
  const dom = new Int16Array(NV), keep = new Uint8Array(NV);
  for (let i = 0; i < NV; i++) {
    let best = 0, bj = 0; for (let k = 0; k < 4; k++) { const w = SW.getComponent(i, k); if (w > best) { best = w; bj = SI.getComponent(i, k); } }
    dom[i] = bj; keep[i] = (!UV1 || UV1.getX(i) < (CLEAR_X - 2) / AW) && !ARM.test(bname[bj]) ? 1 : 0;
  }
  const man = body.userData.man, mine = i => !man || man.mine(i);
  const trisOf = IX => { const bodyTris = [];
  for (let t = 0; t < IX.length; t += 3) if (keep[IX[t]] && keep[IX[t + 1]] && keep[IX[t + 2]]) bodyTris.push(IX[t], IX[t + 1], IX[t + 2]);
    return bodyTris; }, herTris = trisOf((man ? man.herIndex : G.index).array), hisTris = man && trisOf(man.hisIndex.array);
  // the bust's shirt panel (shown with a top on): a strap or a cord lies over it
  let panel = null; root.traverse(o => { if (!panel && o.isSkinnedMesh && o !== body && o.material === body.material) panel = o; });
  const restOf = n => { const b = bones.indexOf(ctx.B(n)); if (b < 0) return null; const m = body.skeleton.boneInverses[b].clone().invert(); return new THREE.Vector3().setFromMatrixPosition(m); };

  // ---------- her shape now: the skin's triangles with the sliders' shape keys applied (rest pose, metres) ----------
  let shapeKey = '', S0 = null;
  const keyNow = () => body.morphTargetInfluences.join() + '|' + !!(panel && panel.visible);
  function shape() {
    const k = keyNow(); if (k === shapeKey && S0) return S0; shapeKey = k;
    const v = new THREE.Vector3(), P = new Float32Array(NV * 3);
    for (let i = 0; i < NV; i++) { morphed(body, i, v); P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z; }
    const soup = []; for (const i of man && man.on ? hisTris : herTris) soup.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
    if (panel && panel.visible) {
      const pg = panel.geometry, pI = pg.index ? pg.index.array : null, n = pI ? pI.length : pg.attributes.position.count;
      const M = new THREE.Matrix4().copy(body.matrixWorld).invert().multiply(panel.matrixWorld);
      for (let t = 0; t < n; t++) { morphed(panel, pI ? pI[t] : t, v).applyMatrix4(M); soup.push(v.x, v.y, v.z); }
    }
    S0 = { P, soup: new Float32Array(soup) };
    // how wide she is (cm from the midline) at every half centimetre from 60 to 172 cm: her triangles' edges, sampled
    const WY0 = 60, wid = new Float32Array(225), sp = S0.soup;
    for (let t = 0; t + 8 < sp.length; t += 9) for (let k = 0; k < 3; k++) { const a = t + k * 3, b = t + ((k + 1) % 3) * 3, ya = sp[a + 1] * 100, yb = sp[b + 1] * 100, m = Math.max(1, Math.ceil(Math.abs(yb - ya) / 0.4));
      for (let i = 0; i <= m; i++) { const f = i / m, y = ya + (yb - ya) * f, id = Math.round((y - WY0) / 0.5); if (id < 0 || id >= 225) continue; const x = Math.abs(sp[a] + (sp[b] - sp[a]) * f) * 100; if (x > wid[id]) wid[id] = x; } }
    S0.widthAt = y => wid[clamp(Math.round((y - WY0) / 0.5), 0, 224)];
    const tf = performance.now(); S0.F = field(S0.soup); dbg.tField = +(performance.now() - tf).toFixed(1); S0.nn = nnGrid(P);
    return S0;
  }

  // points all over her skin, about a centimetre apart (metres), for measuring what a bag rests against
  function samples(S, y0, y1) {
    const out = [], soup = S.soup;
    for (let t = 0; t + 8 < soup.length; t += 9) {
      if (Math.max(soup[t + 1], soup[t + 4], soup[t + 7]) < y0 || Math.min(soup[t + 1], soup[t + 4], soup[t + 7]) > y1) continue;
      const L = Math.max(Math.hypot(soup[t] - soup[t + 3], soup[t + 1] - soup[t + 4], soup[t + 2] - soup[t + 5]), Math.hypot(soup[t + 3] - soup[t + 6], soup[t + 4] - soup[t + 7], soup[t + 5] - soup[t + 8]), Math.hypot(soup[t + 6] - soup[t], soup[t + 7] - soup[t + 1], soup[t + 8] - soup[t + 2])), m = Math.min(20, Math.max(1, Math.ceil(L / 0.012)));
      for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const a = i / m, b = j / m, c = 1 - a - b; for (let k = 0; k < 3; k++) out.push(soup[t + k] * c + soup[t + 3 + k] * a + soup[t + 6 + k] * b); }
    }
    return out;
  }

  // ---------- the body field, in the jewelry engine's units (cm; y up, z forward, +x her left) ----------
  const FX0 = -24, FX1 = 24, FY0 = 102, FY1 = 172, FS = 0.5, NX = Math.round((FX1 - FX0) / FS) + 1, NY = Math.round((FY1 - FY0) / FS) + 1;
  const HANG = 0.3;   // below the bust a necklace recedes at most this much per unit it drops (it hangs, it doesn't tuck under)
  function field(soup) {
    const zF = new Float32Array(NX * NY).fill(-1e9), zB = new Float32Array(NX * NY).fill(1e9), has = a => Math.abs(a) < 1e8;
    // each triangle drawn into the grid: every cell centre inside it (its plane's depth there), and its edges sampled
    // every 2.5 mm, so faces seen edge-on (her sides) still mark the cells they pass through
    const put = (x, y, z) => { if (x < FX0 || x > FX1 || y < FY0 || y > FY1) return; const id = Math.round((y - FY0) / FS) * NX + Math.round((x - FX0) / FS); if (z > zF[id]) zF[id] = z; if (z < zB[id]) zB[id] = z; };
    for (let t = 0; t + 8 < soup.length; t += 9) {
      const ax = soup[t] * 100, ay = soup[t + 1] * 100, az = soup[t + 2] * 100, bx = soup[t + 3] * 100, by = soup[t + 4] * 100, bz = soup[t + 5] * 100, cx = soup[t + 6] * 100, cy = soup[t + 7] * 100, cz = soup[t + 8] * 100;
      if (Math.max(ay, by, cy) < FY0 || Math.min(ay, by, cy) > FY1) continue;
      for (const [px, py, pz, qx, qy, qz] of [[ax, ay, az, bx, by, bz], [bx, by, bz, cx, cy, cz], [cx, cy, cz, ax, ay, az]]) {
        const m = Math.max(1, Math.ceil(Math.hypot(qx - px, qy - py) / 0.25)); for (let i = 0; i <= m; i++) { const f = i / m; put(px + (qx - px) * f, py + (qy - py) * f, pz + (qz - pz) * f); } }
      const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(det) < 1e-6) continue;
      const ix0 = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - FX0) / FS)), ix1 = Math.min(NX - 1, Math.floor((Math.max(ax, bx, cx) - FX0) / FS));
      const iy0 = Math.max(0, Math.ceil((Math.min(ay, by, cy) - FY0) / FS)), iy1 = Math.min(NY - 1, Math.floor((Math.max(ay, by, cy) - FY0) / FS));
      for (let iy = iy0; iy <= iy1; iy++) { const y = FY0 + iy * FS;
        for (let ix = ix0; ix <= ix1; ix++) { const x = FX0 + ix * FS, l1 = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / det, l2 = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / det, l3 = 1 - l1 - l2;
          if (l1 < -1e-4 || l2 < -1e-4 || l3 < -1e-4) continue; const z = l1 * az + l2 * bz + l3 * cz, id = iy * NX + ix; if (z > zF[id]) zF[id] = z; if (z < zB[id]) zB[id] = z; } }
    }
    for (let pass = 0; pass < 2; pass++) { const f0 = zF.slice(), b0 = zB.slice();   // pinholes between samples, from a copy (in place it would run on)
      for (let iy = 1; iy < NY - 1; iy++) for (let ix = 1; ix < NX - 1; ix++) {
        const id = iy * NX + ix; if (has(f0[id])) continue; let s = 0, sb = 0, c = 0;
        for (const dd of [-1, 1, -NX, NX]) if (has(f0[id + dd])) { s += f0[id + dd]; sb += b0[id + dd]; c++; } if (c > 2) { zF[id] = s / c; zB[id] = sb / c; } } }
    const raw = { zF: zF.slice(), zB: zB.slice() };
    // over the cloth, not in its folds: the highest / lowest point within half a centimetre, then softened
    const filt = (A, hi) => { const Bo = new Float32Array(A.length); for (let iy = 0; iy < NY; iy++) for (let ix = 0; ix < NX; ix++) { let v = hi ? -1e9 : 1e9; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const x = ix + dx, y = iy + dy; if (x < 0 || y < 0 || x >= NX || y >= NY) continue; const a = A[y * NX + x]; if (!has(a)) continue; v = hi ? Math.max(v, a) : Math.min(v, a); } Bo[iy * NX + ix] = v; } return Bo; };
    const smooth = A => { const Bo = A.slice(); for (let iy = 1; iy < NY - 1; iy++) for (let ix = 1; ix < NX - 1; ix++) { const id = iy * NX + ix, c = [A[id], A[id - 1], A[id + 1], A[id - NX], A[id + NX]]; if (c.some(v => !has(v))) continue; Bo[id] = (c[0] * 2 + c[1] + c[2] + c[3] + c[4]) / 6; } return Bo; };
    const F1 = smooth(filt(zF, true)), B1 = smooth(filt(zB, false));
    // draped across: each row's upper hull over x (a cord bridges the cleavage)
    const D = F1.slice();
    for (let iy = 0; iy < NY; iy++) {
      const H = []; for (let ix = 0; ix < NX; ix++) { const z = F1[iy * NX + ix]; if (!has(z)) continue;
        while (H.length >= 2) { const [x1, z1] = H[H.length - 2], [x2, z2] = H[H.length - 1]; if ((x2 - x1) * (z - z1) - (z2 - z1) * (ix - x1) >= 0) H.pop(); else break; } H.push([ix, z]); }
      for (let k = 0; k + 1 < H.length; k++) { const [x1, z1] = H[k], [x2, z2] = H[k + 1]; for (let ix = x1; ix <= x2; ix++) { const id = iy * NX + ix; if (has(F1[id])) D[id] = Math.max(F1[id], z1 + (z2 - z1) * (ix - x1) / Math.max(1, x2 - x1)); } }
    }
    // draped down: going down her front, a cord may only recede slowly
    for (let ix = 0; ix < NX; ix++) for (let iy = NY - 2; iy >= 0; iy--) { const id = iy * NX + ix, up = id + NX; if (has(D[id]) && has(D[up])) D[id] = Math.max(D[id], D[up] - HANG * FS); }
    let top = NY - 1; while (top > 0 && !has(F1[top * NX + (NX >> 1)])) top--;
    const at = (A, x, y, def) => {
      const fx = (clamp(x, FX0, FX1 - FS) - FX0) / FS, fy = Math.min((clamp(y, FY0, FY1 - FS) - FY0) / FS, top - 0.001), ix = Math.floor(fx), iy = Math.max(0, Math.floor(fy)), tx = fx - ix, ty = fy - iy;
      const g = (a, b) => { const v = A[Math.min(NY - 1, iy + b) * NX + ix + a]; return has(v) ? v : def; };
      return (g(0, 0) * (1 - tx) + g(1, 0) * tx) * (1 - ty) + (g(0, 1) * (1 - tx) + g(1, 1) * tx) * ty;
    };
    const mid = y => (at(B1, 0, y, 0) + at(F1, 0, y, 0)) / 2;
    // how wide she is at a height (cm, from the midline), measured on the raw field
    const rawW = y => { const iy = clamp(Math.round((y - FY0) / FS), 0, NY - 1); let w = 0; for (let ix = 0; ix < NX; ix++) { const id = iy * NX + ix; if (has(raw.zF[id]) && raw.zF[id] - raw.zB[id] > 0.6) w = Math.max(w, Math.abs(FX0 + ix * FS)); } return w; };
    const F = { front: (x, y) => at(D, x, y, mid(y)), back: (x, y) => at(B1, x, y, mid(y)), surf: (x, y) => at(F1, x, y, mid(y)), topY: FY0 + top * FS, rawW, has: (x, y) => { const id = Math.round((y - FY0) / FS) * NX + Math.round((x - FX0) / FS); return id >= 0 && id < NX * NY && has(raw.zF[id]); } };
    F.halfW = y => { let w = 4; for (let x = 0; x <= FX1 - 1; x += 0.5) if (F.front(x, y) - F.back(x, y) > 3) w = x; return w; };
    // her neck: its half width just under the top of the skin, then the lowest height where a ring that size still clears her
    const yTopSkin = F.topY, nw = rawW(yTopSkin - 3), nzf = F.surf(0, yTopSkin - 3), nzb = F.back(0, yTopSkin - 3);
    F.zc = (nzf + nzb) / 2; F.hz = Math.max((nzf - nzb) / 2, nw / 1.17, 3);
    const Rx = F.hz * 1.17 + 0.5;
    let y0 = yTopSkin - 3; for (let y = y0; y > yTopSkin - 25; y -= 0.25) { if (rawW(y) > Rx - 0.3) break; y0 = y; }
    F.neckY = y0 + 0.4; F.nw = nw;
    return F;
  }

  // ---------- bone weights from the nearest skin ----------
  function nnGrid(P) {
    const C = 0.04, cells = new Map(), kk = (a, b, c) => (a + 512) + (b + 512) * 1024 + (c + 512) * 1048576;
    for (let i = 0; i < NV; i++) { if (!keep[i] || !mine(i)) continue; const k = kk(Math.floor(P[i * 3] / C), Math.floor(P[i * 3 + 1] / C), Math.floor(P[i * 3 + 2] / C)); let a = cells.get(k); if (!a) cells.set(k, a = []); a.push(i); }
    // the weights near p (metres): k nearest skin points that pass ok(boneName), inverse-distance mixed, the four biggest kept
    return function weightsAt(p, ok, K = 6) {
      const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C), found = [];
      for (let r = 1; r <= 6 && found.length < K; r++) {
        found.length = 0;
        for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) { const L = cells.get(kk(cx + a, cy + b, cz + c)); if (!L) continue;
          for (const i of L) { const d = Math.hypot(P[i * 3] - p.x, P[i * 3 + 1] - p.y, P[i * 3 + 2] - p.z); found.push([d, i]); } }
      }
      found.sort((a, b) => a[0] - b[0]);
      const acc = new Map(); let n = 0;
      for (const [d, i] of found) { if (n >= K) break; let used = false;
        for (let k = 0; k < 4; k++) { const w = SW.getComponent(i, k); if (!w) continue; const j = SI.getComponent(i, k); if (ok && !ok(bname[j])) continue; acc.set(j, (acc.get(j) || 0) + w / Math.pow(d + 0.01, 2)); used = true; }
        if (used) n++; }
      return top4(acc);
    };
  }
  function top4(acc) {
    const L = [...acc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4), s = L.reduce((t, e) => t + e[1], 0) || 1;
    if (!L.length) return [[bones.indexOf(ctx.B('chest')), 1]];
    return L.map(([j, w]) => [j, w / s]);
  }
  const mix = (A, Bw, t) => { const acc = new Map(); for (const [j, w] of A) acc.set(j, (acc.get(j) || 0) + w * (1 - t)); for (const [j, w] of Bw) acc.set(j, (acc.get(j) || 0) + w * t); return top4(acc); };
  const torsoOnly = n => !ARM.test(n) && !LEG.test(n);

  // ---------- a skinned piece of ours: toon look, outline, soft edges ----------
  const made = [];
  function addSkinned(geo, W4, mat, olW) {
    const n = geo.attributes.position.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { const w = W4[i]; for (let k = 0; k < w.length && k < 4; k++) { si[i * 4 + k] = w[k][0]; sw[i * 4 + k] = w[k][1]; } }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    const put = m => { m.bind(body.skeleton, body.bindMatrix); m.frustumCulled = false; body.parent.add(m); m.position.copy(body.position); m.quaternion.copy(body.quaternion); m.scale.copy(body.scale); return m; };
    const m = put(new THREE.SkinnedMesh(geo, mat)); m.castShadow = true; m.userData.fitPiece = true;
    const ol = put(new THREE.SkinnedMesh(geo, outlineMat(olW, mat.map && mat.alphaTest ? mat.map : null))); ol.userData.isOutline = true; ol.userData.fitPiece = true; ol.visible = ctx.outlineOn();
    m.userData.outline = ol; made.push(m, ol); return m;
  }
  function clearMade() { swing = null; for (const o of made) { o.parent && o.parent.remove(o); if (!o.geometry) continue; o.geometry.dispose(); if (o.material) { o.material.map && o.material.map.dispose(); o.material.dispose(); } } made.length = 0; }
  const toon = (o) => soft(new THREE.MeshToonMaterial(Object.assign({ gradientMap: ramp, side: THREE.DoubleSide }, o)));

  // an engine group → one geometry (metres, her rest space) and its picture, by the engine's own bake; part[i] = the
  // index of the root's child each vertex came from (the bake keeps the traversal order)
  function bakeEngine(E, grp, M4) {
    grp.updateMatrixWorld(true);
    const parts = [], inv = grp.matrixWorld.clone().invert();
    grp.traverse(o => { if (!o.isMesh || !o.visible || !o.geometry.attributes.position) return; let top = o; while (top.parent && top.parent !== grp) top = top.parent; parts.push([o.geometry.attributes.position.count, grp.children.indexOf(top)]); });
    const tb = performance.now(), baked = E.GE.bakeSingle(grp, 512); dbg.tBake = (dbg.tBake || 0) + performance.now() - tb; const mesh = baked.children && baked.children.find(o => o.isMesh); if (!mesh) return null;
    const g = mesh.geometry, P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array, I = g.index.array, n = P.length / 3;
    const geo = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) { v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(M4); p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z; }
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N), 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); geo.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1));
    if (M4.determinant() < 0) geo.index.array.reverse();
    geo.computeVertexNormals();
    const part = new Int16Array(n); let o = 0; for (const [c, ci] of parts) { part.fill(ci, o, Math.min(n, o + c)); o += c; }
    const src = mesh.material, cv = src.map && src.map.userData.canvas, tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const out = { geo, part, tex, alphaTest: src.alphaTest || (src.transparent ? 0.5 : 0) };
    try { g.dispose(); src.map.dispose(); src.dispose(); } catch (e) {}
    return out;
  }
  // the engines' stand-in for her: only the body field is read (the engines measure nothing else for these two)
  const standIn = F => ({ object3d: null, n3: {}, __jfield: F, __ruffle: null });
  const CM = new THREE.Matrix4().makeScale(0.01, 0.01, 0.01);

  // ---------- the necklace ----------
  function buildNecklace(E, d, S) {
    const n0 = performance.now(), b = E.J.build('necklaces', d, { sandy: standIn(S.F) }); dbg.tNeckEngine = +(performance.now() - n0).toFixed(1);
    try {
      const names = b.root.children.map(c => c.name), bk = bakeEngine(E, b.root, CM); if (!bk) return;
      const cordish = new Set(['cord', 'ribbon', 'beads', 'beads2']), P = bk.geo.attributes.position, n = P.count, W4 = new Array(n), v = new THREE.Vector3();
      const ok = n2 => torsoOnly(n2) && !/^(hips|booty)/i.test(n2);
      // each pendant, ring or threaded piece rides as one: the weights at its middle
      const groups = new Map(); for (let i = 0; i < n; i++) { const c = bk.part[i]; if (cordish.has(names[c])) continue; let g = groups.get(c); if (!g) groups.set(c, g = { s: new THREE.Vector3(), n: 0 }); g.s.add(v.fromBufferAttribute(P, i)); g.n++; }
      for (const g of groups.values()) g.w = S.nn(g.s.divideScalar(g.n), ok);
      const memo = new Map();   // the cord's weights, one lookup per centimetre of it
      for (let i = 0; i < n; i++) { const c = bk.part[i]; if (!cordish.has(names[c])) { W4[i] = groups.get(c).w; continue; }
        v.fromBufferAttribute(P, i); const key = Math.round(v.x * 100) + ',' + Math.round(v.y * 100) + ',' + Math.round(v.z * 100);
        let w = memo.get(key); if (!w) memo.set(key, w = S.nn(v, ok, 5)); W4[i] = w; }
      dbg.tNeckW = +(performance.now() - n0).toFixed(1); dbg.neckVerts = n;
      addSkinned(bk.geo, W4, toon({ map: bk.tex, alphaTest: bk.alphaTest }), 0.0028);
    } finally { try { b.dispose && b.dispose(); } catch (e) {} }
  }

  // ---------- the bag and its strap ----------
  const BAG_ANGLE = 50 * Math.PI / 180;   // where round her the bag hangs: from the front toward her right side
  function buildBag(E, d, S) {
    const F = S.F, b = E.J.build('purses', d, { sandy: standIn(F) });
    try {
      // the engine's strap: what kind and how big (then it is left out of the bake)
      const strapM = b.root.children.find(c => c.name === 'strap' || c.name === 'beads');
      let kind = 'tube', hw = 0.4, ht = 0.4;
      if (strapM) {
        const gp = strapM.geometry.parameters, P = strapM.geometry.attributes.position;
        if (strapM.name === 'beads') { kind = 'beads'; let lo = 1e9, hi = -1e9; for (let i = 0; i < Math.min(P.count, 35); i++) { lo = Math.min(lo, P.getX(i)); hi = Math.max(hi, P.getX(i)); } hw = ht = (hi - lo) / 2; }
        else if (gp && gp.radius) { kind = 'tube'; hw = ht = gp.radius; }
        else { kind = 'band'; hw = Math.hypot(P.getX(0) - P.getX(1), P.getY(0) - P.getY(1), P.getZ(0) - P.getZ(1)) / 2; ht = 0.13; }
        if (d.strap === 'chain' && strapM.material && strapM.material.map && strapM.material.map.userData) chainCv = strapM.material.map.userData.canvas || chainCv;
        strapM.visible = false;
      }
      // the bag in its own frame (facing +z, centred, top at h/2) with its two rings, which the engine put at its top corners
      const bag = b.root.children[0], at0 = bag.position.clone(); bag.position.set(0, 0, 0);
      const rings = b.root.children.filter(c => c.name === 'ring' && c !== bag);
      rings.forEach(r => r.position.sub(at0));
      const w = d.w, h = d.h, dp = d.depth;
      // where she is: her hips (widest) and waist (narrowest above them); a longer strap hangs the bag lower
      let hipY = 95, hipW = 0; for (let y = 82; y <= 112; y += 0.5) { const ww = S.widthAt(y); if (ww > hipW) { hipW = ww; hipY = y; } }
      let waistY = hipY + 15, waistW = 1e9; for (let y = hipY + 6; y <= hipY + 34; y += 0.5) { const ww = S.widthAt(y); if (ww > 0 && ww < waistW) { waistW = ww; waistY = y; } }
      const yTop = lerp(waistY - 2, hipY + 1, 0.2 + 0.8 * d.strapLen), yc = yTop - h / 2;
      // pushed out from her middle until its back clears every bit of her behind it
      const th = BAG_ANGLE, nOut = new THREE.Vector3(-Math.sin(th), 0, Math.cos(th)), tan = new THREE.Vector3(Math.cos(th), 0, Math.sin(th));
      const czc = (F.surf(0, yc) + F.back(0, yc)) / 2, O = new THREE.Vector3(0, yc, czc), SP = samples(S, (yc - h / 2 - 2) / 100, (yc + h / 2 + 2) / 100), q = new THREE.Vector3();
      let reach = -1e9;
      for (let i = 0; i < SP.length; i += 3) {
        q.set(SP[i] * 100 - O.x, SP[i + 1] * 100 - O.y, SP[i + 2] * 100 - O.z);
        if (Math.abs(q.y) > h / 2 + 1.5 || Math.abs(q.dot(tan)) > w / 2 + 1) continue;
        reach = Math.max(reach, q.dot(nOut));
      }
      if (reach < -1e8) reach = S.widthAt(yc);
      const C = O.clone().addScaledVector(nOut, reach + dp / 2 + 0.6);
      const bagM = new THREE.Matrix4().compose(C, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -th), new THREE.Vector3(1, 1, 1)).premultiply(CM);
      // the ring points (her space, metres): the front one is toward her middle
      const ringsW = rings.map(r => r.position.clone().add(new THREE.Vector3(0, 0.1, 0)).applyMatrix4(bagM));
      let A, Bp; if (ringsW.length >= 2) { [A, Bp] = ringsW[0].clone().sub(ringsW[1]).dot(new THREE.Vector3(...[tan.x, 0, tan.z])) > 0 ? ringsW : [ringsW[1], ringsW[0]]; }
      else { A = new THREE.Vector3(w * 0.36, h / 2 + 0.25, 0).applyMatrix4(bagM); Bp = new THREE.Vector3(-w * 0.36, h / 2 + 0.25, 0).applyMatrix4(bagM); }
      // keep only the bag and its rings in the bake
      b.root.children.forEach(c => { if (c !== bag && !rings.includes(c)) c.visible = false; });
      const bk = bakeEngine(E, b.root, bagM); if (!bk) return;
      // the bag rides her hips; it hangs from its two rings, so it can swing about the line between them, which is how
      // her right thigh pushes it out of the way when the leg comes up (tick: swingBag)
      const hips = ctx.B('hips'), hi = bones.indexOf(hips), bagW = [[hi, 1]];
      const frame = new THREE.Group(); frame.applyMatrix4(body.skeleton.boneInverses[hi].clone().multiply(body.bindMatrix)); hips.add(frame);
      const pivot = new THREE.Group(); pivot.position.copy(A); frame.add(pivot);
      const mat = toon({ map: bk.tex, alphaTest: bk.alphaTest }), mesh = new THREE.Mesh(bk.geo, mat); mesh.position.copy(A).negate(); mesh.castShadow = true; pivot.add(mesh);
      const ol = new THREE.Mesh(bk.geo, outlineMat(0.0035, bk.alphaTest ? bk.tex : null)); ol.userData.isOutline = true; ol.visible = ctx.outlineOn(); mesh.add(ol); mesh.userData.outline = ol;
      made.push(mesh, ol, frame);
      // what the thigh must not enter: the back of the bag, along its bottom and its middle (her rest space)
      const probes = [[0, -h / 2, -dp / 2], [w * 0.45, -h / 2, -dp / 2], [-w * 0.45, -h / 2, -dp / 2], [0, 0, -dp / 2], [w * 0.45, 0, -dp / 2], [-w * 0.45, 0, -dp / 2]].map(q => new THREE.Vector3(...q).applyMatrix4(bagM));
      const axis = Bp.clone().sub(A).normalize(), down = probes[0].clone().sub(A);
      const sgn = new THREE.Vector3().crossVectors(axis, down).dot(nOut) > 0 ? 1 : -1;
      // her right thigh as a capsule from the hip joint to the knee, as thick as most of it is (rest pose)
      const j0 = restOf('upper_leg.R'), j1 = restOf('lower_leg.R'), li = bones.indexOf(ctx.B('upper_leg.R')), ds = [];
      if (j0 && j1) { const seg = new THREE.Line3(j0, j1), q2 = new THREE.Vector3(), cp = new THREE.Vector3();
        for (let i = 0; i < NV; i++) if (keep[i] && mine(i) && dom[i] === li) { q2.fromArray(S.P, i * 3); seg.closestPointToPoint(q2, true, cp); ds.push(q2.distanceTo(cp)); }
        ds.sort((a, b) => a - b); }
      const r = ds.length ? ds[Math.floor(ds.length * 0.8)] : 0.1;
      // each probe keeps the room it has in the rest pose: only a thigh that comes further in pushes the bag
      const restSeg = new THREE.Line3(j0 || new THREE.Vector3(), j1 || new THREE.Vector3()), cp0 = new THREE.Vector3();
      const room = probes.map(p => { restSeg.closestPointToPoint(p, true, cp0); return Math.min(r, p.distanceTo(cp0) - 0.004); });
      swing = j0 && j1 ? { frame, pivot, A: A.clone(), axis, sgn, probes, room, ang: 0, hip: ctx.B('upper_leg.R'), knee: ctx.B('lower_leg.R') } : null;
      const ts = performance.now(); buildStrap(S, d, A, Bp, kind, hw / 100, ht / 100, bagW); dbg.tStrap = +(performance.now() - ts).toFixed(1);
    } finally { try { b.dispose && b.dispose(); } catch (e) {} }
  }

  // the strap: in the plane through her left shoulder and the two rings, round the hull of her cross-section there
  function buildStrap(S, d, A, Bp, kind, hw, ht, bagW) {
    const F = S.F, soup = S.soup, tt = [performance.now()];
    // her left shoulder's top, between the neck and the shoulder joint
    const ua = restOf('upper_arm.L'), xs = lerp(F.nw / 100, ua ? ua.x : 0.2, 0.45) * 100;
    let ys = F.topY; for (let y = F.topY; y > F.topY - 40; y -= 0.25) if (F.has(xs, y)) { ys = y; break; }
    const Sp = new THREE.Vector3(xs, ys, (F.surf(xs, ys - 1) + F.back(xs, ys - 1)) / 2).multiplyScalar(0.01);
    const M = A.clone().add(Bp).multiplyScalar(0.5), n = new THREE.Vector3().subVectors(A, Bp).cross(new THREE.Vector3().subVectors(Sp, Bp)).normalize();
    const e1 = Sp.clone().sub(M); e1.addScaledVector(n, -e1.dot(n)).normalize(); const e2 = new THREE.Vector3().crossVectors(n, e1);
    const to2 = p => [(p.x - M.x) * e1.x + (p.y - M.y) * e1.y + (p.z - M.z) * e1.z, (p.x - M.x) * e2.x + (p.y - M.y) * e2.y + (p.z - M.z) * e2.z];
    const a2 = to2(A), b2 = to2(Bp), s2 = to2(Sp), side = (p) => (b2[0] - a2[0]) * (p[1] - a2[1]) - (b2[1] - a2[1]) * (p[0] - a2[0]), sS = Math.sign(side(s2)) || 1;
    // her cross-section at the strap's middle and both edges: exact cuts of her triangles
    const pts = [a2, b2];
    const lim = hw + 0.002, nx = n.x, ny = n.y, nz = n.z, mpl = nx * M.x + ny * M.y + nz * M.z, d0 = [0, 0, 0];
    for (let t = 0; t + 8 < soup.length; t += 9) {
      let lo = 1e9, hi = -1e9;
      for (let k = 0; k < 3; k++) { const v = nx * soup[t + k * 3] + ny * soup[t + k * 3 + 1] + nz * soup[t + k * 3 + 2] - mpl; d0[k] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
      if (lo > lim || hi < -lim) continue;
      for (const off of [-lim, 0, lim]) for (let k = 0; k < 3; k++) {
        const k2 = (k + 1) % 3, da = d0[k] - off, db = d0[k2] - off; if ((da > 0) === (db > 0)) continue; const f = da / (da - db), a = t + k * 3, b = t + k2 * 3;
        const x = soup[a] + (soup[b] - soup[a]) * f - M.x, y = soup[a + 1] + (soup[b + 1] - soup[a + 1]) * f - M.y, z = soup[a + 2] + (soup[b + 2] - soup[a + 2]) * f - M.z;
        const p = [x * e1.x + y * e1.y + z * e1.z, x * e2.x + y * e2.y + z * e2.z]; if (side(p) * sS > 1e-4) pts.push(p);
      }
    }
    tt.push(performance.now()); const hull = hull2(pts);
    const near = q => { let bi = 0, bd = 1e9; hull.forEach((p, i) => { const dd = Math.hypot(p[0] - q[0], p[1] - q[1]); if (dd < bd) { bd = dd; bi = i; } }); return bi; };
    const iA = near(a2), iB = near(b2), arc = (i, j, step) => { const o = []; for (let k = i; ; k = (k + step + hull.length) % hull.length) { o.push(hull[k]); if (k === j) break; } return o; };
    const L = path => path.reduce((s, p, i) => i ? s + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0, 0);
    let path = [arc(iA, iB, 1), arc(iA, iB, -1)].sort((x, y) => L(y) - L(x))[0];
    path[0] = a2; path[path.length - 1] = b2;
    // resampled every 6 mm, smoothed, and kept off the hull by the strap's half thickness and a little more
    const step = 0.006, tot = L(path), N = Math.max(12, Math.round(tot / step)), res = [];
    { let seg = 0, acc = 0; for (let i = 0; i <= N; i++) { const s = tot * i / N; while (seg < path.length - 2 && acc + Math.hypot(path[seg + 1][0] - path[seg][0], path[seg + 1][1] - path[seg][1]) < s) { acc += Math.hypot(path[seg + 1][0] - path[seg][0], path[seg + 1][1] - path[seg][1]); seg++; }
        const p = path[seg], q = path[seg + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, f = clamp((s - acc) / l, 0, 1); res.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]); } }
    const edges = hull.map((p, i) => { const q = hull[(i + 1) % hull.length], ex = q[0] - p[0], ey = q[1] - p[1], l = Math.hypot(ex, ey) || 1; return [ey / l, -ex / l, p]; });
    const area = hull.reduce((s, p, i) => { const q = hull[(i + 1) % hull.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    if (area < 0) edges.forEach(e => { e[0] = -e[0]; e[1] = -e[1]; });   // outward normals
    const sd = p => { let best = -1e9, be = null; for (const e of edges) { const v = e[0] * (p[0] - e[2][0]) + e[1] * (p[1] - e[2][1]); if (v > best) { best = v; be = e; } } return [best, be]; };
    const off = ht + 0.0025;
    for (let it = 0; it < 14; it++) {
      const c = res.map(p => p.slice());
      for (let i = 1; i < res.length - 1; i++) { res[i][0] = (c[i - 1][0] + 2 * c[i][0] + c[i + 1][0]) / 4; res[i][1] = (c[i - 1][1] + 2 * c[i][1] + c[i + 1][1]) / 4; }
      for (let i = 1; i < res.length - 1; i++) for (let k = 0; k < 3; k++) { const [dd, e] = sd(res[i]); if (dd >= off * Math.min(1, i / 4, (res.length - 1 - i) / 4)) break; const need = off * Math.min(1, i / 4, (res.length - 1 - i) / 4) - dd; res[i][0] += e[0] * need; res[i][1] += e[1] * need; }
    }
    tt.push(performance.now());
    // to 3D, with a frame at each point: along, out (away from her), across (the plane's normal)
    const P3 = res.map(p => M.clone().addScaledVector(e1, p[0]).addScaledVector(e2, p[1]));
    const cen = hull.reduce((s, p) => [s[0] + p[0] / hull.length, s[1] + p[1] / hull.length], [0, 0]);
    const OUT = res.map((p, i) => { const a = res[Math.max(0, i - 1)], b = res[Math.min(res.length - 1, i + 1)]; let ox = b[1] - a[1], oy = -(b[0] - a[0]); const l = Math.hypot(ox, oy) || 1; ox /= l; oy /= l; if (ox * (p[0] - cen[0]) + oy * (p[1] - cen[1]) < 0) { ox = -ox; oy = -oy; } return e1.clone().multiplyScalar(ox).addScaledVector(e2, oy); });
    // weights: the skin under each point, blending into the bag's over the last 7 cm at each end
    const okS = n2 => torsoOnly(n2) || /^shoulder/.test(n2), lens = [0]; for (let i = 1; i < P3.length; i++) lens.push(lens[i - 1] + P3[i].distanceTo(P3[i - 1]));
    const TOT = lens[lens.length - 1], WP = P3.map((p, i) => { const e = Math.min(lens[i], TOT - lens[i]), t = clamp(1 - e / 0.07, 0, 1); const w0 = S.nn(p.clone().addScaledVector(OUT[i], -off), okS, 5); return t > 0 ? mix(w0, bagW, t * t * (3 - 2 * t)) : w0; });
    tt.push(performance.now()); const pos = [], uv = [], idx = [], W4 = [];
    const col = d.strapCol || '#888888';
    let map = null;
    if (kind === 'tube' || kind === 'band') {
      const R = kind === 'tube' ? 8 : 12;
      for (let i = 0; i < P3.length; i++) {
        for (let k = 0; k <= R; k++) { const a = k / R * TAU, ca = Math.cos(a), sa = Math.sin(a);
          const u = kind === 'tube' ? ca * ht : Math.sign(ca) * Math.pow(Math.abs(ca), 0.25) * ht, vv = kind === 'tube' ? sa * hw : Math.sign(sa) * Math.pow(Math.abs(sa), 0.25) * hw;
          const p = P3[i].clone().addScaledVector(OUT[i], u).addScaledVector(n, vv); pos.push(p.x, p.y, p.z); uv.push(lens[i] / Math.max(0.004, ht * 5), k / R); W4.push(WP[i]); }
        if (i) for (let k = 0; k < R; k++) { const a0 = (i - 1) * (R + 1) + k, b0 = a0 + R + 1; idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); }
      }
      if (d.strap === 'chain') { const cv = chainCanvas(); if (cv) { map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping; map.anisotropy = 4; } }
    } else {
      const dia = 2 * hw, sg = new THREE.SphereGeometry(hw, 8, 6), sp = sg.attributes.position, cnt = Math.max(8, Math.floor(TOT / dia));
      for (let c = 0; c <= cnt; c++) {
        const s = TOT * c / cnt; let i = 0; while (i < lens.length - 2 && lens[i + 1] < s) i++;
        const f = clamp((s - lens[i]) / Math.max(1e-6, lens[i + 1] - lens[i]), 0, 1), p = P3[i].clone().lerp(P3[i + 1], f), o = OUT[i].clone().lerp(OUT[i + 1], f).normalize(), w = f < 0.5 ? WP[i] : WP[i + 1];
        const base = pos.length / 3; for (let k = 0; k < sp.count; k++) { pos.push(p.x + sp.getX(k) + o.x * (ht - hw), p.y + sp.getY(k) + o.y * (ht - hw), p.z + sp.getZ(k) + o.z * (ht - hw)); uv.push(0, 0); W4.push(w); }
        for (let k = 0; k < sg.index.count; k++) idx.push(base + sg.index.array[k]);
      }
      sg.dispose();
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    addSkinned(geo, W4, toon({ color: col, map }), kind === 'band' ? 0.0022 : 0.0018);
    tt.push(performance.now()); dbg.strap = { t: tt.slice(1).map((x, i) => +(x - tt[i]).toFixed(1)), pts: pts.length, hull: hull.length, len: +TOT.toFixed(3), kind, hw, ht };
  }
  function hull2(P) {   // convex hull, counter-clockwise (monotone chain)
    const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  // the engine's chain picture (its links), taken from the studio frame's chain material
  let chainCv = null;
  function chainCanvas() { return chainCv; }

  // ---------- attach, rebuild, tick ----------
  let fit = null, seq = 0, due = 0, built = '', seen = '', engineE = null;
  const dbg = { ms: 0, necklace: false, bag: false };
  const studioPiece = (name) => fit && fit.children.find(c => c.name === name || c.getObjectByName && c.getObjectByName(name));
  async function build() {
    const my = ++seq, Wf = ctx.getFrame(), GA = Wf && Wf.GrugAcc; clearMade(); dbg.necklace = dbg.bag = false; dbg.tBake = 0;
    if (!fit || !GA) return;
    const worn = GA.worn(), neck = studioPiece('Necklace'), bag = studioPiece('Bag');
    const wantN = neck && worn.necklaces && worn.necklaces.d, wantB = bag && worn.purses && worn.purses.d;
    if (!wantN && !wantB) return;
    try { if (!engineE) engineE = await GA.engine(); } catch (e) { console.warn('fit pieces: no engines', e); return; }
    if (my !== seq) return;
    const E = engineE, t0 = performance.now(), S = shape(); dbg.tShape = +(performance.now() - t0).toFixed(1);
    const t1 = performance.now();
    // if a piece can't be fitted, whatever it made is taken away and the studio's own copy stays
    const undo = from => { const extra = made.splice(from); for (const o of extra) { o.parent && o.parent.remove(o); o.geometry && o.geometry.dispose(); } };
    if (wantN) { const m0 = made.length; try { buildNecklace(E, worn.necklaces.d, S); neck.visible = false; dbg.necklace = true; } catch (e) { console.warn('fit necklace', e); undo(m0); neck.visible = true; } }
    dbg.tNeck = +(performance.now() - t1).toFixed(1);
    if (wantB) { const m0 = made.length; try { buildBag(E, worn.purses.d, S); bag.visible = false; dbg.bag = true; } catch (e) { console.warn('fit bag', e); undo(m0); swing = null; bag.visible = true; } }
    dbg.ms = +(performance.now() - t0).toFixed(1); built = keyNow();
  }
  // the bag swinging clear of her right thigh: the smallest turn about its rings that keeps every probe outside the
  // thigh (as far as it was in the rest pose), eased in and out. Measured on last frame's bones; cheap (a few dozen tests).
  let swing = null;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _c = new THREE.Vector3(), _seg = new THREE.Line3();
  function swingBag(dt) {
    const sw = swing; if (!sw || !sw.frame.parent) return;
    sw.frame.updateWorldMatrix(true, false);
    sw.hip.getWorldPosition(_a); sw.knee.getWorldPosition(_b);
    sw.frame.worldToLocal(_a); sw.frame.worldToLocal(_b); _seg.set(_a, _b);
    let want = 0;
    for (let k = 0; k <= 16; k++) {
      const ang = sw.sgn * k * 0.1; _q.setFromAxisAngle(sw.axis, ang); let ok = true;
      for (let i = 0; i < sw.probes.length && ok; i++) { _p.copy(sw.probes[i]).sub(sw.A).applyQuaternion(_q).add(sw.A); _seg.closestPointToPoint(_p, true, _c); if (_p.distanceTo(_c) < sw.room[i]) ok = false; }
      if (ok) { want = ang; break; } want = ang;
    }
    sw.ang += (want - sw.ang) * Math.min(1, (Math.abs(want) > Math.abs(sw.ang) ? 18 : 6) * Math.max(dt, 1 / 120));
    sw.pivot.quaternion.setFromAxisAngle(sw.axis, sw.ang);
  }
  function attach(torsoFit) { fit = torsoFit; due = 0; build(); }
  function tick(dt) {
    if (!fit) return;
    try { swingBag(dt || 1 / 60); } catch (e) {}
    if (made.length) { const ol = ctx.outlineOn(); for (const o of made) if (o.userData.isOutline) o.visible = ol; }
    // a slider being dragged changes the shape every frame: rebuild once it has been still for 150 ms
    const k = keyNow(), now = performance.now();
    if (k !== seen) { seen = k; due = now + 150; }
    if (k !== built && (dbg.necklace || dbg.bag) && due && now >= due) { due = 0; built = k; build(); }
  }
  const api = { rebuild: () => { shapeKey = ''; return build(); }, attach, tick, info: () => Object.assign({}, dbg, { F: S0 && S0.F ? { neckY: S0.F.neckY, zc: S0.F.zc, hz: S0.F.hz, nw: S0.F.nw, topY: S0.F.topY } : null }) };
  window.__wipFit = api;
  return api;
}
