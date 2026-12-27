/* man-moves.js: how he moves. Her clips are hers on purpose (hip sway, feet on one line, loose wrists); these take their
   place while he is on, under the same names, in the same form: fn(p, D, P). The dances and the sword moves are shared. */
export function manMoves({ man, CLIPS, B, R, arm, leg, qx, qy, qz, mul, seg, sm, TAU, FLOOR, root }) {
  const heft = () => man.v.build / 100;
  // standing, the forearms turn in towards straight down (the angle his arms are made for: sculpt.py, BEND)
  const bend = () => { const u = heft() * 3, A = [6, 9, 16, 20.5], a = Math.min(2, Math.floor(u)); return (A[a] + (A[a + 1] - A[a]) * (u - a)) * Math.PI / 180; };
  const hangArm = (side, D, fwd, more = 0, tw = 0) => { const b = bend(), f = 0.14 + more, e = Math.hypot(b, f); arm(side, D, fwd, e, 0, tw, (side === 'L' ? 1 : -1) * Math.atan2(b, f)); };
  function runPose(ph, D, P, k) {      // k: 0 jog, 1 run
    const a = ph * TAU, s = Math.sin(a), c = Math.cos(a), h = heft(), th0 = 0.50 + 0.24 * k;
    P.bob = (0.030 + 0.012 * k) * Math.abs(c) - 0.016; P.sq = 1 + 0.025 * (Math.abs(c) - 0.6);
    R('hips', mul(qy(0.09 * s), qz(0.03 * s))); R('spine', mul(qx(0.10 + 0.08 * k), qy(-0.12 * s))); R('chest', mul(qy(-0.10 * s), qz(-0.02 * s))); R('head', mul(qx(-0.08 - 0.05 * k), qy(0.12 * s)));
    for (const [side, sg] of [['L', 1], ['R', -1]]) { const th = -th0 * s * sg - 0.12 - 0.10 * k, kn = 0.32 + (1.05 + 0.45 * k) * Math.max(0, c * sg); leg(side, th, kn, -(th + kn) * 0.45 + 0.12, 0.02); }
    const el = 1.35 + 0.2 * k, sw = 0.62 + 0.25 * k;
    arm('L', D - 0.10 * h, -sw * s, el + 0.25 * Math.max(0, -s), 0, 0, 0.10); arm('R', D - 0.10 * h, sw * s, el + 0.25 * Math.max(0, s), 0, 0, 0.10);
  }
  const HIS = {
    idle(p, D, P) {
      const s = Math.sin(p * TAU), b = Math.sin(p * TAU * 2), h = heft();
      R('hips', qz(0.018 * s)); R('spine', mul(qx(-0.02 - 0.03 * h), qz(-0.016 * s))); R('chest', qx(-0.018 * b - 0.02 * h)); R('head', mul(qx(0.03 + 0.03 * h + 0.012 * b), qy(0.05 * s)));
      leg('L', -0.02, 0.05, -0.03, 0.03); leg('R', -0.02, 0.05, -0.03, 0.03);
      hangArm('L', D - 0.015 * b, 0.05); hangArm('R', D - 0.015 * b, 0.05);
      P.bob = -0.003; P.sq = 1 + 0.006 * b;
    },
    walk(p, D, P) {
      const a = p * TAU, s = Math.sin(a), c = Math.cos(a), h = heft();
      P.bob = 0.018 * Math.cos(2 * a) - 0.010; P.sq = 1 + 0.010 * Math.cos(2 * a);
      R('hips', mul(qy(0.08 * s), qz(0.035 * s))); R('spine', mul(qy(-0.10 * s), qx(0.02))); R('chest', mul(qy(-0.10 * s), qz((-0.02 - 0.04 * h) * s))); R('head', mul(qy(0.10 * s), qz(0.02 * s)));
      for (const [side, sg] of [['L', 1], ['R', -1]]) { const th = -0.44 * s * sg, kn = 0.08 + 0.68 * Math.max(0, c * sg); leg(side, th, kn, -(th + kn) * 0.75, 0.015 + 0.02 * h); }
      hangArm('L', D, -0.40 * s, 0.16 - 0.14 * s, 0.05); hangArm('R', D, 0.40 * s, 0.16 + 0.14 * s, 0.05);
    },
    jog(p, D, P) { runPose(p, D, P, 0); },
    run(p, D, P) { runPose((p * 7) % 1, D, P, 1); },
    jump(p, D, P) {
      const crouch = seg(p, 0, 0.2) * (1 - seg(p, 0.2, 0.3)), land = seg(p, 0.76, 0.82) * (1 - seg(p, 0.82, 0.97)), air = seg(p, 0.24, 0.36) * (1 - seg(p, 0.62, 0.78)), h = p > 0.28 && p < 0.78 ? Math.sin(Math.PI * (p - 0.28) / 0.5) : 0, lo = crouch + land;
      P.lift = 0.45 * h - 0.12 * lo; P.sq = 1 - 0.08 * lo + 0.06 * seg(p, 0.26, 0.34) * (1 - seg(p, 0.34, 0.5));
      R('spine', qx(0.42 * lo - 0.06 * air)); R('head', qx(-0.25 * lo));
      leg('L', -0.85 * lo - 0.75 * air, 1.35 * lo + 1.15 * air, -0.5 * lo + 0.15 * air, 0.05); leg('R', -0.85 * lo + 0.10 * air, 1.35 * lo + 0.75 * air, -0.5 * lo + 0.35 * air, 0.05);
      arm('L', D - 0.25 * air, -0.75 * crouch + 0.35 * land + 1.9 * air, 0.3 + 0.55 * air, 0); arm('R', D - 0.25 * air, -0.75 * crouch + 0.35 * land + 1.4 * air, 0.3 + 0.75 * air, 0);
    },
    wave(p, D, P) {
      const s = Math.sin(p * TAU * 2), s1 = Math.sin(p * TAU);
      R('hips', qz(0.02 * s1)); R('spine', mul(qz(-0.03), qx(-0.03))); R('chest', qy(0.05)); R('head', mul(qz(0.05 * s1), qx(0.02))); R('shoulder.R', qz(-0.10));
      leg('L', -0.02, 0.05, -0.03, 0.04); leg('R', -0.02, 0.05, -0.03, 0.04); hangArm('L', D, 0.05, 0.06);
      arm('R', -0.18, 0.30, 1.35, 0, 0, 1.30 + 0.34 * s); P.sq = 1 + 0.008 * s1;
    },
    slap(p, D, P) {     // a straight punch: wind up from the hips, all the way through, back on guard
      const w = seg(p, 0, 0.30) * (1 - seg(p, 0.30, 0.42)), hit = seg(p, 0.30, 0.42) * (1 - seg(p, 0.60, 0.92)), g = seg(p, 0, 0.15) * (1 - seg(p, 0.85, 1));
      P.sq = 1 - 0.03 * w; R('hips', qy(-0.30 * w + 0.40 * hit)); R('spine', mul(qy(-0.30 * w + 0.40 * hit), qx(0.10 * hit + 0.05 * w))); R('chest', qy(-0.12 * w + 0.20 * hit)); R('head', qy(0.55 * w - 0.8 * hit));
      leg('L', -0.28 * g, 0.30 * g, -0.05 * g, 0.05); leg('R', 0.22 * g, 0.22 * g, -0.20 * g, 0.05);
      arm('L', D - 0.05, 0.75 * g, 1.75 * g + 0.1, 0); arm('R', (D - 0.15 * w) * (1 - hit) + 0.06 * hit, -0.55 * w, 1.9 * w + 0.15, 0, -0.75 * hit);
    },
    kick(p, D, P) {     // a front kick: knee up, out, back down
      const up = seg(p, 0.12, 0.30) * (1 - seg(p, 0.66, 0.86)), out = seg(p, 0.30, 0.40) * (1 - seg(p, 0.52, 0.66)), g = seg(p, 0, 0.12) * (1 - seg(p, 0.86, 1));
      P.sq = 1 - 0.03 * g * (1 - up); R('hips', qy(-0.18 * up)); R('spine', qx(0.10 * g - 0.42 * out)); R('head', qx(-0.05 * g + 0.30 * out));
      leg('R', -1.25 * up - 0.45 * out, 1.75 * up * (1 - out) + 0.08, -0.2 * up + 0.1 * out, 0.02); leg('L', -0.04 * g + 0.10 * out, 0.22 * g, -0.14 * g, 0.04);
      arm('L', D - 0.10 * out, 0.75 * g - 0.2 * out, 1.6 * g + 0.15, 0); arm('R', D - 0.35 * out, 0.55 * g - 0.7 * out, 1.5 * g * (1 - 0.5 * out) + 0.15, 0);
    },
  };
  for (const [k, fn] of Object.entries(HIS)) if (CLIPS[k]) { const her = CLIPS[k].fn, yaw = CLIPS[k].yaw; CLIPS[k].fn = function (p, D, P) { return man.on ? fn(p, D, P) : her.call(this, p, D, P); }; if (yaw) CLIPS[k].yaw = p => man.on ? 0 : yaw(p); }
  // lying down: his heels are laid on the floor by the ankle (a wide back lifts his hips, and the search used for her stops too soon)
  if (CLIPS.death) { const her = CLIPS.death.fn; CLIPS.death.fn = function (p, D, P) { her.call(this, p, D, P); const rest = seg(p, 0.72, 0.9); if (!man.on || rest <= 0) return;
    for (const [side, sg] of [['L', 1], ['R', -1]]) { const b = B('foot.' + side), y = () => { root.updateMatrixWorld(true); return b.matrixWorld.elements[13] - FLOOR - 0.078; }; let lo = -0.7, hi = 0.8; const put = d => { R('upper_leg.' + side, mul(qx(d), qz(sg * 0.06))); return y(); };
      const up = put(lo) > put(hi) ? 1 : -1; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (put(m) * up > 0) lo = m; else hi = m; }
      const d = (lo + hi) / 2; R('upper_leg.' + side, mul(qx(d * rest + -0.1 * (1 - rest)), qz(sg * 0.06))); }
    root.updateMatrixWorld(true); }; }
}
