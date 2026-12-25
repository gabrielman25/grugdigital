// Reusable pieces of motion and shape. Each returns one or more layers for core.js.
// o overrides anything, so a new effect family is mostly a new arrangement of these.
'use strict';
const L = (d, o) => ({ ...d, ...o });
const T = 4; // every effect lasts 4 seconds, so clips and catalog tiles line up

module.exports = {
  T,
  // always there (loops only)
  still: o => L({ cyc: 1, life: [T, T], sk: 1, spin: [0, 0] }, o),
  // tongues of fire: big low blocks that rise, turn, narrow and shrink
  flames: o => L({ n: 40, cyc: 4, aj: 1, life: [0.7, 1], r0: [0, 1.6], r1: [0, 0.5], disc: 1, rk: 'io', y0: [0.3, 0.9], y1: [3, 6], yk: 'lin', sway: 0.35,
    size: [0.8, 1.4], jit: 0.2, sk: [0, 0.2, 0.18, 1, 1, 0], spin: [1, 3.5], col: [0, 1, 2, 3], cj: 0.3 }, o),
  embers: o => L({ n: 18, cyc: 2, aj: 1, life: [1.3, 2], r0: [0.2, 1.8], r1: [0.5, 2.6], y0: [0.5, 2], y1: [6, 10], yk: 'out2', sway: 0.9, swayN: 1.5,
    size: [0.14, 0.32], sk: [0, 0, 0.15, 1, 0.6, 0.8, 1, 0], spin: [2, 6], col: [1, 2], cj: 0.4 }, o),
  // pieces thrown out that fall, bounce, roll and come to rest flat, then shrink
  debris: o => L({ path: 'bal', mat: 'plastic', n: 22, life: [1.5, 2.3], arc: 1, aj: 0.06, r0: [0.5, 1.5], y0: [0.4, 1], vo: [4, 9], vy: [8, 16], g: 34, bounce: 0.38, drag: 0.9,
    spin: [5, 11], size: [0.4, 1], jit: 0.25, sk: [0, 0.3, 0.06, 1, 0.72, 1, 1, 0], col: [4, 5, 6], colBy: 'f', cj: 0.9 }, o),
  // droplets: pulled long by their speed
  drops: o => L({ path: 'bal', n: 30, aj: 0.12, life: [0.8, 1.2], r0: [0.6, 1.2], vo: [2, 5], vy: [8, 13], g: 26, rot: 'vel', stretch: 0.09, size: [0.3, 0.6],
    sk: [0, 0.2, 0.12, 1, 0.7, 0.9, 1, 0], col: [0, 1, 2], cj: 0.6 }, o),
  // flat ring of blocks that races outward along the ground
  shock: o => L({ n: 26, life: [0.6, 0.6], r0: [0.8, 0.8], r1: [8, 8], rk: 'out3', y0: [0.25, 0.25], rot: 'out', roll: 0, size: [1, 1], dim: [0.6, 0.4, 1.6],
    sk: [0, 0.3, 0.25, 1, 1, 0], col: [0, 1, 2] }, o),
  // stones punched up out of the ground, leaning outward; hold, then sink back
  upheave: o => L({ mat: 'plastic', n: 11, life: [2, 2.5], arc: 1, aj: 0.05, r0: [3, 3.5], y0: [-2, -1.6], y1: [0.3, 0.7], yk: [0, 0, 0.09, 1.25, 0.16, 1, 0.72, 1, 1, 0],
    rot: 'out', roll: 0, tilt: [0.35, 0.75], size: [1.5, 2.3], dim: [0.75, 1.3, 0.95], jit: 0.22, sk: [0, 0.6, 0.08, 1, 0.8, 1, 1, 0.35], col: [4, 5, 6], colBy: 'f', cj: 1 }, o),
  // soft puffs that swell, slow down and shrink away
  dust: o => L({ mat: 'plastic', n: 18, life: [0.9, 1.5], arc: 1, aj: 0.1, r0: [1, 2.5], r1: [4.5, 7], rk: 'out3', y0: [0.3, 0.6], y1: [1, 2.6], yk: 'out2',
    size: [0.8, 1.7], sk: [0, 0.2, 0.22, 1, 0.5, 0.8, 1, 0], spin: [0.5, 1.8], col: [5, 6], cj: 1 }, o),
  // bits drawn in from all around, speeding up as they arrive
  gather: o => L({ n: 26, spread: 0.7, life: [0.6, 0.8], r0: [5, 7], r1: [0.1, 0.4], rk: 'in2', y0: [0.5, 7], y1: [3, 3.4], yk: 'in2', w: [1.5, 2.6], ak: 'in2',
    size: [0.25, 0.55], sk: [0, 0, 0.3, 1, 0.85, 0.9, 1, 0], spin: [3, 7], col: [2, 1, 0], cj: 0.4 }, o),
  // ribbon: blocks dropped behind a runner that circles upward
  spiral: o => L({ n: 44, strands: 2, order: 'seq', spread: 0.9, life: [0.6, 0.7], rot: 'out', roll: 0, arc: 1.5, r0: [2.6, 2.6], fy: 8, y0: [0.3, 0.3],
    size: [0.5, 0.5], dim: [0.45, 1, 1.5], sk: [0, 0, 0.18, 1, 0.45, 0.85, 1, 0], col: [0, 1, 2] }, o),
  // ring of ground marks that turns. Many marks passing one spot would flicker there, so a full ring turns only
  // part of the way each loop; all its marks are alike, so it still joins
  sigil: o => { const l = L({ cyc: 1, life: [T, T], sk: 1, n: 16, rot: 'out', roll: 0, r0: [3.4, 3.4], y0: [0.12, 0.12], size: [1, 1], dim: [0.22, 0.16, 0.8], turn: 1, col: [1, 0], colBy: 'f' }, o); return l.n * Math.abs(l.turn) > 10 ? { ...l, turn: Math.sign(l.turn) * 8 / l.n, col: [l.col[1]], spread: 0.0001 } : l; },
  // rising motes
  motes: o => L({ n: 22, cyc: 2, aj: 1, life: [1.4, 2], r0: [1.8, 3.8], y0: [0.2, 1], y1: [4.5, 8], yk: 'lin', w: [0.4, 1.4], size: [0.18, 0.42], sk: [0, 0, 0.25, 1, 0.6, 0.8, 1, 0],
    spin: [1, 4], sway: 0.3, col: [0, 1, 2], cj: 0.5 }, o),
  // jagged bolt made of long blocks; ends taper through sf
  bolt: o => L({ path: 'bolt', n: 9 * 4, strands: 4, segs: 9, from: [0, 15, 0], to: [0, 0, 0], amp: 1.7, wob: 0.16, wn: 3, br: 3.6, sph: 0, sphTurn: 0,
    order: 'seq', spread: 0.22, life: [1, 1.05], size: [0.5, 0.5], sk: [0, 0, 0.16, 1, 0.4, 0.72, 1, 0], sf: [0, 1, 1, 0.6], col: [0, 1, 2] }, o),
  // square of columns whose tops ride waves: [height, radial?, per stud r, per stud x, per stud z, cycles, fade by r]
  waves: o => L({ path: 'grid', cyc: 1, life: [T, T], sk: 1, nx: 11, n: 121, gap: 1, gr: 5.4, fill: 0.94, base: 0.7, wk: 1, gk: [0, 1, 0.7, 1, 1, 0.45], wmax: 0.55,
    waves: [[0.32, 1, 0.22, 0, 0, 2, 0], [0.18, 0, 0, 0.13, 0.09, 1, 0]], col: [3, 2, 1, 0], colBy: 'h', cj: 0.12 }, o),
};
