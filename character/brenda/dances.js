/* Extra animation clips for the new body (dances): makeDances(H) returns { id: { dur, loop, label, key, fn(p, D, P) } }.
   wip.js adds them to CLIPS, the Move tab's list and the Animations cards (key = the moment its card shows).
   Same conventions as the clips in wip.js: R(bone, q) turns a bone from its rest pose; arm(side, down, fwd, elbow,
   wrist, twist, roll) with down = below horizontal (D hangs them at her sides, below zero is above her shoulders);
   leg(side, thigh, knee, foot, out) with thigh < 0 swinging forward; P.bob lifts her, P.sq squashes and stretches.
   Each loop is a whole number of beats, so it comes round without a jump. Every one is original choreography. */
export function makeDances(H) {
  const { R, arm, leg, qx, qy, qz, mul, seg, sm, TAU } = H;
  const S = x => Math.sin(x), C = x => Math.cos(x), pos = x => Math.max(0, x);

  return {
    // Groove: a hip sway from side to side, knees giving in turn, a nod on every beat and finger snaps out in front
    groove: { dur: 2.0, loop: true, plant: true, label: 'Groove', key: 0.25, fn(p, D, P) {
      const a = p * TAU * 2, beat = p * TAU * 4, s = S(a), nod = Math.abs(S(beat / 2));
      P.bob = -0.018 * nod; P.sq = 1 - 0.015 * nod;
      R('hips', mul(qz(0.16 * s), qy(0.08 * s))); R('spine', mul(qz(-0.12 * s), qx(0.04))); R('chest', qz(-0.05 * s));
      R('head', mul(qx(0.1 * nod - 0.03), qz(0.06 * s)));
      leg('L', -0.04, 0.08 + 0.3 * pos(-s), -0.05 - 0.1 * pos(-s)); leg('R', -0.04, 0.08 + 0.3 * pos(s), -0.05 - 0.1 * pos(s));
      const snapL = pos(S(beat)), snapR = pos(-S(beat));
      arm('L', D - 0.45 - 0.15 * snapL, 0.55, 1.55 - 0.25 * snapL, 0.25 + 0.35 * snapL);
      arm('R', D - 0.45 - 0.15 * snapR, 0.55, 1.55 - 0.25 * snapR, 0.25 + 0.35 * snapR);
    } },

    // Disco: the right arm points up high to one side, then down low across her, four times; the left hand on her hip;
    // a step-touch out to the side under it
    disco: { dur: 2.4, loop: true, plant: true, label: 'Disco', key: 0.12, fn(p, D, P) {
      const half = (p * 4) % 1, up = (Math.floor(p * 4) % 2) === 0, t = sm(Math.min(1, half / 0.3)), hold = 1 - seg(half, 0.85, 1);
      const k = up ? t * hold : 0, dn = up ? 0 : t * hold;   // up: pointing high; dn: pointing low across
      const step = S(p * TAU * 2);
      P.bob = -0.012 * Math.abs(step);
      R('hips', mul(qz(0.13 * step), qy(-0.1 * k + 0.12 * dn))); R('spine', mul(qz(-0.1 * step - 0.08 * k), qy(0.08 * k - 0.1 * dn)));
      R('head', mul(qz(0.12 * k), qy(-0.25 * k + 0.2 * dn), qx(-0.15 * k + 0.12 * dn)));
      leg('L', -0.02, 0.1 + 0.18 * pos(-step), -0.06, 0.12 * pos(-step)); leg('R', -0.02, 0.1 + 0.18 * pos(step), -0.06, 0.12 * pos(step));
      arm('R', (D - 0.2) * (1 - k - dn) + (-1.05) * k + (D + 0.15) * dn, 0.35 * (1 - k - dn) + 0.25 * k + 0.75 * dn, 0.4 * (1 - k - dn) + 0.05 * (k + dn), 0, 0.5 * dn);
      arm('L', D - 0.55, -0.25, 1.9, 0.45, 0, -0.5);     // hand on her hip, elbow out
    } },

    // Bounce: a springy bounce on every beat, fists pumping up in turn
    bounce: { dur: 1.2, loop: true, label: 'Bounce', key: 0.3, fn(p, D, P) {
      const beat = p * TAU * 2, b = Math.abs(S(beat)), down = 1 - b;
      P.bob = 0.05 * b - 0.03 * down; P.sq = 1 - 0.06 * down + 0.04 * b;
      R('spine', qx(0.12 * down)); R('head', mul(qx(0.1 * down - 0.05 * b), qz(0.08 * S(beat / 2))));
      for (const side of ['L', 'R']) leg(side, -0.32 * down, 0.65 * down, -0.33 * down + 0.15 * b);
      const pL = pos(S(beat / 2)), pR = pos(-S(beat / 2));
      arm('L', D - 0.6 - 1.4 * pL, 0.45, 1.6 - 1.1 * pL, 0.3); arm('R', D - 0.6 - 1.4 * pR, 0.45, 1.6 - 1.1 * pR, 0.3);
    } },

    // Twirl: up onto her toes with her arms in a round arch over her head, one full turn, and a little curtsy-dip after
    twirl: { dur: 2.6, loop: true, plant: true, label: 'Twirl', key: 0.45,
      yaw: p => TAU * sm(seg(p, 0.2, 0.68)),
      fn(p, D, P) {
        const rise = seg(p, 0.05, 0.2) * (1 - seg(p, 0.7, 0.8)), dip = seg(p, 0.78, 0.86) * (1 - seg(p, 0.9, 1));
        P.sq = 1 + 0.03 * rise - 0.05 * dip;
        R('spine', qx(-0.06 * rise + 0.15 * dip)); R('head', mul(qx(-0.1 * rise + 0.2 * dip), qz(0.1 * rise)));
        leg('L', -0.06 * dip, 0.05 + 0.4 * dip, 0.45 * rise - 0.15 * dip); leg('R', 0.08 * dip, 0.05 + 0.25 * dip, 0.45 * rise - 0.1 * dip, 0.05 * dip);
        const up = rise, low = 1 - rise;
        arm('L', (D - 0.2) * low - 1.25 * up + 0.1 * dip, 0.3 * up + 0.5 * dip, 0.35 + 0.9 * up, 0.2); arm('R', (D - 0.2) * low - 1.25 * up + 0.1 * dip, 0.3 * up + 0.5 * dip, 0.35 + 0.9 * up, 0.2);
      } },

    // Shimmy: shoulders shaking fast, leaning in, knees soft and swaying
    shimmy: { dur: 1.6, loop: true, plant: true, label: 'Shimmy', key: 0.2, fn(p, D, P) {
      const fast = S(p * TAU * 8), slow = S(p * TAU * 2);
      P.bob = -0.035 - 0.012 * Math.abs(slow);
      R('hips', mul(qz(0.14 * slow), qy(0.08 * slow))); R('spine', mul(qx(0.3), qy(0.26 * fast), qz(-0.08 * slow))); R('chest', mul(qy(0.18 * fast), qz(0.05 * fast)));
      R('shoulder.L', qz(0.14 * fast)); R('shoulder.R', qz(0.14 * fast));
      R('head', mul(qx(-0.25), qz(0.08 * slow), qy(-0.1 * fast)));
      leg('L', -0.3, 0.6 + 0.12 * pos(slow), -0.3); leg('R', -0.3, 0.6 + 0.12 * pos(-slow), -0.3);
      arm('L', D - 0.55, 0.65, 1.35, 0.35, 0, 0.2 * fast); arm('R', D - 0.55, 0.65, 1.35, 0.35, 0, -0.2 * fast);
    } },
  };
}
