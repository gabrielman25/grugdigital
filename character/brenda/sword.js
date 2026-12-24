/* A sword in her hand (December 2026, the owner's ask). The studio makes swords as a back piece (GrugStudio.accessories,
   'back'); the head file brings it in under the torso ('Sword'), and fitpieces.js leaves it as it comes. Here it is
   taken off her back and put in her right hand instead, held like a weapon: the grip in her fist, the blade forward and
   a little up, its flat to the side. Nothing about the sword is typed in: its shape is measured from the piece itself
   (its long axis, the guard where it is widest, the grip between the guard and the near end).
   "In hand" or "On her back" is her choice (Accessories, Customize); while she holds one, the sword moves (Ready, Slash,
   Spin slash, Thrust) show in Animations, and in play mode F or a click swings it.
   makeSword(ctx) -> { attach(torsoFit), tick(), held(), setHand(bool), inHand(), clips } */
export function makeSword(ctx) {
  const { THREE, body, B, pose } = ctx;
  let sword = null, holder = null, inHand = true;
  try { inHand = localStorage.getItem('grug.newbody.sword') !== 'back'; } catch (e) {}

  // her right fist in the body's bind space: the middle of the skin the hand bone moves
  function fist() {
    const P = body.geometry.attributes.position, si = body.geometry.attributes.skinIndex, sw = body.geometry.attributes.skinWeight, hb = body.skeleton.bones.indexOf(B('hand.R')), man = body.userData.man;
    const c = new THREE.Vector3(); let n = 0;
    for (let i = 0; i < P.count; i++) { let best = 0, bj = -1; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > best) { best = w; bj = si.getComponent(i, k); } }
      if (bj === hb && (!man || man.mine(i))) { c.x += P.getX(i); c.y += P.getY(i); c.z += P.getZ(i); n++; if (man && man.on) body.geometry.morphAttributes.position.forEach((M, k) => { const f = body.morphTargetInfluences[k]; if (f) { c.x += f * M.getX(i); c.y += f * M.getY(i); c.z += f * M.getZ(i); } }); } }
    return n ? c.divideScalar(n) : B('hand.R').getWorldPosition(new THREE.Vector3());
  }
  // the sword's own frame: grip point, blade direction (grip -> tip) and the flat's normal, from its vertices
  function measure(obj) {
    obj.updateMatrixWorld(true); const pts = [], v = new THREE.Vector3();
    obj.traverse(o => { if (!o.isMesh || !o.geometry.attributes.position) return; const P = o.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 1500));
      for (let i = 0; i < P.count; i += st) pts.push(v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld).clone()); });
    if (pts.length < 8) return null;
    const m = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).divideScalar(pts.length);
    const cov = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (const p of pts) { const d = [p.x - m.x, p.y - m.y, p.z - m.z]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) cov[a * 3 + b] += d[a] * d[b]; }
    const pow = (skip) => { let x = new THREE.Vector3(0.3, 0.8, 0.5); for (let it = 0; it < 40; it++) { if (skip) x.addScaledVector(skip, -x.dot(skip));
      x = new THREE.Vector3(cov[0] * x.x + cov[1] * x.y + cov[2] * x.z, cov[3] * x.x + cov[4] * x.y + cov[5] * x.z, cov[6] * x.x + cov[7] * x.y + cov[8] * x.z).normalize(); }
      if (skip) x.addScaledVector(skip, -x.dot(skip)).normalize(); return x; };
    const A = pow(null), W = pow(A);                       // the long axis; the second axis lies across the blade (its width)
    let t0 = 1e9, t1 = -1e9; for (const p of pts) { const t = p.clone().sub(m).dot(A); t0 = Math.min(t0, t); t1 = Math.max(t1, t); }
    const NB = 24, wide = new Array(NB).fill(0);
    for (const p of pts) { const d = p.clone().sub(m), t = d.dot(A), k = Math.min(NB - 1, Math.floor((t - t0) / (t1 - t0) * NB)); wide[k] = Math.max(wide[k], Math.abs(d.dot(W))); }
    let g = 0; for (let k = 1; k < NB; k++) if (wide[k] > wide[g]) g = k;
    const nearLow = g < NB / 2, tg = t0 + (g + 0.5) / NB * (t1 - t0), tEnd = nearLow ? t0 : t1;
    const grip = m.clone().addScaledVector(A, (tg + tEnd) / 2), blade = nearLow ? A.clone() : A.clone().negate();
    const flat = new THREE.Vector3().crossVectors(blade, W).normalize();
    return { grip, blade, flat, length: t1 - t0 };
  }
  const basis = (x, z) => { const X = x.clone().normalize(), Z = z.clone().addScaledVector(X, -z.dot(X)).normalize(), Y = new THREE.Vector3().crossVectors(Z, X); return new THREE.Matrix4().makeBasis(X, Y, Z); };

  function drop() { if (holder) { holder.parent && holder.parent.remove(holder); holder = null; } }
  function attach(torsoFit) {
    drop(); sword = torsoFit.getObjectByName('Sword') || null;
    if (!sword) return;
    sword.visible = !inHand;
    if (!inHand) return;
    const f = measure(sword); if (!f) { sword.visible = true; return; }
    // a copy of the sword in its own frame: grip at the origin, blade along +Z, flat along +X
    const toCanon = basis(f.flat, f.blade).setPosition(f.grip).invert();
    const copy = sword.clone(true); copy.visible = true;
    copy.matrixAutoUpdate = false; copy.matrix.copy(toCanon.multiply(sword.matrixWorld)); copy.matrixWorldNeedsUpdate = true;
    // the hold, in the body's bind space: the grip in her fist, the blade forward and a little up, its flat facing up
    // in the T pose (so it faces sideways once her arm hangs down)
    const bi = body.skeleton.bones.indexOf(B('hand.R')), hold = basis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0.28, 1)).setPosition(fist());
    holder = new THREE.Group(); holder.add(copy);
    holder.matrixAutoUpdate = false; holder.matrix.copy(body.skeleton.boneInverses[bi].clone().multiply(body.bindMatrix).multiply(hold));
    B('hand.R').add(holder);
  }
  function tick() {   // the hand is scaled with her hand size: the sword keeps its own size
    if (!holder) return; const h = pose.hands || 1;
    if (holder.userData.h !== h) { const base = holder.userData.base || (holder.userData.base = holder.matrix.clone()); holder.matrix.copy(base).multiply(new THREE.Matrix4().makeScale(1 / h, 1 / h, 1 / h)); holder.userData.h = h; }
  }
  return {
    attach, tick, held: () => !!(holder && inHand), has: () => !!sword, inHand: () => inHand,
    setHand(v) { inHand = !!v; try { localStorage.setItem('grug.newbody.sword', inHand ? 'hand' : 'back'); } catch (e) {} if (sword) attach(sword.parent); },
  };
}

// the sword moves: in the same form as the clips in wip.js. Each has sword: true, so the page only offers them while
// she holds one. The right arm carries the sword; the left balances.
export function swordClips(H) {
  const { R, arm, leg, qx, qy, qz, mul, seg, sm, TAU } = H;
  return {
    ready: { dur: 2.4, loop: true, plant: true, sword: true, label: 'Sword: Ready', key: 0.3, fn(p, D, P) {
      const b = Math.sin(p * TAU);
      P.bob = -0.03 + 0.008 * b;
      R('hips', qy(-0.35)); R('spine', mul(qy(0.2), qx(0.08))); R('head', mul(qy(0.18), qx(0.04 * b)));
      leg('L', -0.3, 0.45, -0.15, 0.12); leg('R', 0.25, 0.35, -0.2, 0.1);
      arm('R', D - 0.6 + 0.04 * b, 0.95, 0.95, 0.25, 0.15);         // sword out in front, point up
      arm('L', D - 0.4, -0.2, 0.9, 0.3, 0, 0.3);
    } },
    slash: { dur: 0.9, loop: false, plant: true, sword: true, label: 'Sword: Slash', key: 0.45, fn(p, D, P) {
      const up = seg(p, 0, 0.3) * (1 - seg(p, 0.32, 0.45)), cut = seg(p, 0.32, 0.45), back = seg(p, 0.6, 1);
      const w = cut * (1 - back);
      R('hips', qy(-0.3 + 0.5 * w - 0.2 * up)); R('spine', mul(qy(0.3 * up - 0.5 * w), qx(0.15 * w))); R('head', qy(-0.1 * w));
      leg('L', -0.3 - 0.15 * w, 0.4 + 0.2 * w, -0.15); leg('R', 0.25, 0.35, -0.2);
      arm('R', (D - 0.6) * (1 - up - w) + (-1.2) * up + (D - 0.1) * w, 0.95 * (1 - up - w) + 0.5 * up + 1.2 * w, 0.95 * (1 - up - w) + 1.2 * up + 0.2 * w, 0.25 - 0.4 * w, 0.4 * up - 0.6 * w);
      arm('L', D - 0.4 - 0.3 * w, -0.2 - 0.3 * w, 0.9, 0.3);
      P.sq = 1 - 0.04 * w;
    } },
    spin: { dur: 1.3, loop: false, plant: true, sword: true, label: 'Sword: Spin slash', key: 0.5,
      yaw: p => TAU * sm(seg(p, 0.18, 0.72)),
      fn(p, D, P) {
        const out = seg(p, 0.12, 0.22) * (1 - seg(p, 0.75, 0.95));
        P.bob = -0.04 * out;
        R('spine', qx(0.1 * out)); R('head', qx(0.06 * out));
        leg('L', -0.2 * out, 0.4 * out, -0.1); leg('R', 0.15 * out, 0.35 * out, -0.15, 0.1 * out);
        arm('R', (D - 0.6) * (1 - out) + 0.05 * out, 0.95 * (1 - out) + 0.25 * out, 0.95 * (1 - out) + 0.15 * out, 0.2, -0.3 * out);   // straight out to the side
        arm('L', (D - 0.4) * (1 - out) + 0.2 * out, -0.2 * (1 - out) + 0.3 * out, 0.9 - 0.5 * out, 0.3);
      } },
    thrust: { dur: 0.8, loop: false, plant: true, sword: true, label: 'Sword: Thrust', key: 0.5, fn(p, D, P) {
      const pull = seg(p, 0, 0.3) * (1 - seg(p, 0.32, 0.42)), go = seg(p, 0.32, 0.42) * (1 - seg(p, 0.65, 1));
      R('hips', qy(-0.35 + 0.25 * go)); R('spine', mul(qy(0.2 + 0.15 * pull - 0.25 * go), qx(0.08 + 0.15 * go)));
      leg('L', -0.3 - 0.35 * go, 0.45 + 0.25 * go, -0.15); leg('R', 0.25 + 0.15 * go, 0.35, -0.2);
      arm('R', (D - 0.6) * (1 - go) + (D - 1.45) * go, 0.95 - 0.5 * pull + 0.65 * go, 0.95 + 0.6 * pull - 0.85 * go, 0.25, 0.15 - 0.15 * go);
      arm('L', D - 0.4 + 0.3 * go, -0.2 - 0.6 * go, 0.9 - 0.6 * go, 0.3);
    } },
  };
}
