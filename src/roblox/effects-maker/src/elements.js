// Elements: colors plus how that matter behaves. Families ask an element for a burst, a flow, a tail or a
// blade and get pieces that move like fire, water, stone and so on. Palette: 0-3 bright to deep neon, 4-6 solid.
'use strict';
const { TAU } = require('./core.js');
const hex = a => a.split(' ').map(h => [1, 3, 5].map(i => +(parseInt(h.slice(i - 1, i + 1), 16) / 255).toFixed(4)));
const THEMES = [
  ['Ember', 'fire', 'ffe27a ff9d2e ff5a1f c22a1c 6b5350 57423f 8a7068'], ['Blue flame', 'fire', 'd9fbff 6fd6ff 2f8dff 3a3fd0 55596e 444860 6f748c'],
  ['Magma', 'magma', 'ffd873 ff8f28 f04a1c a3231a 4e4446 3c3436 655a5c'], ['Tide', 'water', 'e6fbff 90e2ff 2fa8f2 1762cc 8d98a8 74808f a9b4c2'],
  ['Lagoon', 'water', 'e9fff6 8df5dc 22c9b7 0f7f96 8a9c98 70837f a6b8b3'], ['Quarry', 'stone', 'ffe3a8 ffc163 e08c3a 8f5a2e 9c9a96 807e7a b8b5ae'],
  ['Sandstone', 'stone', 'fff0c4 ffd98a e8ae58 a8743a d2ad78 b8935f e6c795'], ['Frost', 'ice', 'f3feff b0eeff 66caf6 3a84d8 cfeaf5 a8d5ea e8f7fc'],
  ['Storm', 'storm', 'f2eeff bba8ff 836fff 4e40d6 6e7288 565a70 868aa2'], ['Volt', 'storm', 'fffbd0 ffee6a ffcf2a d98c14 77756a 5f5d54 918f82'],
  ['Venom', 'toxic', 'efffa6 aef442 56cc30 23853c 6a4a8c 533a70 8560aa'], ['Bubblegum', 'toxic', 'ffe6f6 ffa6dc ff66bf c93a9e 7cc8e8 5fa9cc 9adcf5'],
  ['Grove', 'leaf', 'eaffc8 b4ee84 66c85a 2c8a54 7cc044 58a03c e0a040'], ['Blossom', 'leaf', 'fff0f6 ffb7d6 ff7ab0 d9407e f7c9da eb9fbd ffe3ec'],
  ['Autumn', 'leaf', 'ffeeb0 ffc65c f58a34 b84a28 e08a34 c4602c f0b850'], ['Gale', 'wind', 'f4fffb c2f5e6 8adcc8 4fa39c a9b8b4 8d9e9a c4d0cc'],
  ['Hex', 'dark', 'ffd0f8 f07ae8 b03ae0 5f22b0 2c2238 221a2c 3f3250'], ['Crimson', 'dark', 'ffc9bf ff6a5e d8263a 7d1430 2e1f24 23171b 45303a'],
  ['Dawn', 'light', 'fffbe0 ffea86 ffc83e ee9422 d9b878 bf9a58 efd6a0'], ['Moon', 'light', 'f7f9ff cfd9ff 98a8f0 5a68c0 a4a9ba 8a8fa2 c0c5d4'],
  ['Steel', 'metal', 'fff2d8 ffc98a ff934a c4562a a9b0bb 868d99 cdd3dc'], ['Rosegold', 'metal', 'fff0ea ffc4b0 ff947e cf5a5c dba898 c08878 f0c8ba'],
];
const LOOK = { // one loose piece
  fire: { spin: [1, 3.5], col: [0, 1, 2, 3], cj: 0.5 }, water: { rot: 'vel', roll: 0, stretch: 0.09, dim: [0.8, 0.9, 0.8], col: [0, 1, 2], cj: 0.7 },
  stone: { mat: 'plastic', jit: 0.22, spin: [3, 8], col: [4, 5, 6], cj: 1.8 }, magma: { mat: 'plastic', jit: 0.22, spin: [3, 8], col: [4, 5, 6], cj: 1.8 },
  ice: { mat: 'plastic', shape: 'corner', dim: [0.75, 1.6, 0.75], spin: [2, 6], col: [4, 5, 6], cj: 1.8 }, storm: { dim: [0.3, 1.7, 0.3], spin: [1, 4], col: [0, 1, 2], cj: 0.8 },
  toxic: { shape: 'ball', spin: [0, 0], col: [1, 2, 1, 0], cj: 0.7 }, leaf: { mat: 'plastic', shape: 'wedge', dim: [0.75, 0.17, 1.15], spin: [2, 5], col: [4, 5, 6], cj: 1.8 },
  wind: { rot: 'vel', dim: [0.32, 3, 0.32], col: [0, 1, 2], cj: 0.8 }, dark: { spin: [1, 4], col: [1, 2, 3], cj: 1 },
  light: { rot: 'up', dim: [0.18, 2, 0.18], spin: [0, 0], col: [0, 1, 2], cj: 0.8 }, metal: { mat: 'plastic', shape: 'wedge', dim: [0.55, 0.3, 1.3], spin: [4, 9], col: [4, 5, 6], cj: 1.8 },
};
const THROWN = { water: 1, stone: 1, magma: 1, ice: 1, storm: 1, metal: 1 }, HARD = { stone: 1, magma: 1, ice: 1, metal: 1 };
const SHRINK = [0, 0.2, 0.15, 1, 0.5, 0.82, 1, 0], SWELL = [0, 0, 0.25, 1, 0.65, 0.85, 1, 0];

function element(theme) {
  const [name, kind, pal] = theme, look = LOOK[kind], hard = !!HARD[kind], sparkKind = hard || kind === 'leaf';
  const glow = { spin: [2, 5], col: [0, 1, 2], cj: 0.8 }; // small neon bits that go with solid matter
  const E = {
    name, kind, pal: hex(pal), look, hard,
    solid: { mat: 'plastic', shape: kind === 'ice' ? 'corner' : kind === 'leaf' || kind === 'metal' ? 'wedge' : 'block', col: [4, 5, 6], cj: 1.8 },
    // thrown out from a point at t0. fwd: mostly ahead (+Z)
    burst({ t0, at = [0, 0.4, 0], n = 22, pow = 1, size = 1, fwd = 0 }) {
      const aim = fwd ? { a0: 0.25, arc: 0, aj: 0.28 } : { arc: 1, aj: 0.12 }, out = [], g = 28;
      if (THROWN[kind]) {
        const m = hard ? Math.round(n * 0.6) : n;
        out.push({ path: 'bal', n: m, t0, spread: 0.06, ...aim, at, r0: [0.2, 0.7], y0: [0, 0.4], vo: [2.5 * pow, 7 * pow], vy: [4.5 * pow, 11.5 * pow], g, life: hard ? [1.3, 1.9] : [0.7, 1.15], size: hard ? [0.35 * size, 0.85 * size] : [0.28 * size, 0.62 * size],
          sk: hard ? [0, 0.3, 0.06, 1, 0.7, 1, 1, 0] : SHRINK, ...(hard ? { bounce: 0.36, drag: 0.7 } : {}), ...look });
        if (hard) out.push({ path: 'bal', n: n - m, t0, spread: 0.08, ...aim, at, r0: [0.1, 0.5], vo: [3 * pow, 8 * pow], vy: [5 * pow, 12 * pow], g, life: [0.6, 1], size: [0.16 * size, 0.36 * size], sk: SHRINK, ...glow });
      } else {
        const slow = kind === 'leaf' ? 1.5 : 1;
        out.push({ n, t0, spread: 0.08, ...aim, aj: fwd ? 0.28 : 1, at, r0: [0.1, 0.8], r1: [1.6 * pow, 4.8 * pow], rk: 'out3', y0: [0, 0.5], y1: [0.2, 4.2 * pow], yk: 'out3', w: [0.1, 0.8], life: [0.7 * slow, 1.25 * slow], sway: kind === 'leaf' ? 0.5 : 0,
          size: [0.4 * size, 1.05 * size], sk: SHRINK, ...look });
      }
      return out;
    },
    // always in the air around the middle. one-shots pass t0 and spread instead of cyc
    flow({ r = [1, 3.6], h = [0.2, 6], n = 22, cyc = 2, t0 = 0, spread = 0, size = 1, at = [0, 0, 0], w = 0.8, life }) {
      const T = 4, D = cyc ? T / cyc : 1.4, lf = life || [D * 0.7, D * 0.98], down = kind === 'leaf' || kind === 'ice', o = { n, cyc, t0, spread, aj: 1, at, life: lf, r0: r, r1: down ? r.map(v => v * 1.15) : r, disc: 0, w: [w * 0.5, w * 1.6], sway: kind === 'leaf' ? 0.7 : 0.25, sk: SWELL };
      const y = down ? { y0: [h[1] * 0.75, h[1]], y1: [h[0], h[0] + 0.6] } : { y0: [h[0], h[0] + 1], y1: [h[1] * 0.6, h[1]] };
      const z = { fire: [0.3, 0.75], toxic: [0.25, 0.7], light: [0.5, 1], leaf: [0.45, 0.85], stone: [0.2, 0.5], magma: [0.2, 0.5], metal: [0.25, 0.5], ice: [0.2, 0.42], wind: [0.25, 0.42], storm: [0.3, 0.55] }[kind] || [0.22, 0.5];
      return [{ ...o, ...y, size: z.map(v => v * size), ...look, ...(kind === 'water' ? { stretch: 0.05 } : {}), ...(hard ? { spin: [0.8, 2.5] } : {}), ...(sparkKind ? { n: Math.ceil(n * 0.6) } : {}) },
        ...(sparkKind ? [{ ...o, n: Math.floor(n * 0.4), y0: [h[0], h[0] + 1], y1: [h[1] * 0.6, h[1]], r1: r, size: [0.14 * size, 0.32 * size], ...glow }] : [])];
    },
    // dropped behind something that moves
    tail({ anchor, n = 40, t0 = 0, spread = 1, cyc = 0, strands = 1, size = 1, wide = 0.35, life = [0.4, 0.7], drift }) {
      const up = drift !== undefined ? drift : { fire: 1.1, toxic: 0.6, light: 0.3, water: -0.9, stone: -1, magma: -0.6, ice: -0.8, leaf: -0.6 }[kind] || 0;
      const o = { n, strands, cyc, t0, spread, order: strands > 1 || cyc ? 'seq' : 'rnd', life, anchor, bornOn: 1, aj: 1, r0: [0, wide * 0.6], r1: [wide * 0.4, wide * 1.7], y0: [-wide, wide], y1: [up - wide, up * 1.6 + wide], sk: [0, 0.75, 0.2, 1, 1, 0], size: [0.5 * size, 1.05 * size] };
      const lk = { ...look, ...(look.rot ? { rot: 'tumble', stretch: 0, spin: [2, 5], roll: 1 } : {}), ...(kind === 'wind' ? { dim: [0.5, 1.4, 0.5] } : {}) };
      if (!hard && kind !== 'leaf') return [{ ...o, ...lk }];
      const m = strands * Math.ceil(n * 0.5 / strands);
      return [{ ...o, n: m, ...lk, size: [0.3 * size, 0.7 * size] }, { ...o, n: m, ...glow, size: [0.35 * size, 0.8 * size], col: [0, 1, 2, 3] }];
    },
    // a swept blade. a: { t0, dur, a0, arc, R, w, bank, pitch, yaw, at, anchor, life }
    blade(a) {
      const R = a.R, len = Math.abs(a.arc) * TAU * R, w = a.w || 1.1, life = a.life || [0.42, 0.52], big = kind === 'stone' || kind === 'magma' || kind === 'ice' ? 0.62 : 1;
      const n = Math.max(12, Math.min(44, Math.round(len * 1.75 * big))), seg = len / n;
      const base = { order: 'seq', t0: a.t0, spread: a.dur, at: a.at || [0, 3.2, 0], pitch: a.pitch || 0, yaw: a.yaw || 0, bank: a.bank || 0, a0: a.a0, arc: a.arc, anchor: a.anchor, rk: 'out2', rot: 'out', roll: 0, size: [1, 1] };
      const taper = [0, 0.1, 0.55, 1, 1, 0.25], sk = [0, 0, 0.18, 1, 0.45, 0.9, 1, 0], out = [];
      const edge = (o = {}) => ({ ...base, n, life, r0: [R, R], r1: [R + 0.55, R + 0.55], dim: [w, 0.2, seg * 1.35], sf: taper, sk, col: [0, 1, 2, 3], ...o });
      const line = (dr, o = {}) => ({ ...base, n: Math.round(n * 0.6), t0: a.t0 + 0.02, life: life.map(v => v * 0.75), r0: [R + dr, R + dr], r1: [R + dr + 0.6, R + dr + 0.6], dim: [0.24, 0.24, seg * 2.1], sf: taper, sk, col: [0, 0, 1], ...o });
      const bits = (o = {}) => ({ ...base, n: Math.round(n * 0.4), rot: 'tumble', roll: 1, t0: a.t0 + 0.04, spread: a.dur * 1.1, life: [0.5, 0.95], r0: [R - 0.2, R + 0.7], r1: [R + 1.2, R + 2.8], rk: 'out3', y0: [-0.2, 0.2], y1: [-0.7, 0.9], w: [0.15, 0.5].map(v => v * Math.sign(a.arc)), size: [0.26, 0.6], sk: SHRINK, ...look, ...(look.rot ? { rot: look.rot } : {}), ...o });
      if (kind === 'fire') out.push(edge({ r0: [R - 0.15, R + 0.15], cj: 0.2 }), bits({ n: Math.round(n * 0.75), size: [0.45, 0.95], r1: [R + 0.5, R + 2], y1: [0.4, 1.8] }));
      else if (kind === 'water') out.push(edge({ dim: [w * 1.15, 0.26, seg * 1.35], col: [1, 2, 3] }), line(w * 0.62), bits({ n: Math.round(n * 0.5), y1: [-1.4, 0.8] }));
      else if (kind === 'stone' || kind === 'magma') out.push(edge({ ...E.solid, rot: 'out', dim: [w, 0.75, seg * 1.02], jit: 0.2, r0: [R - 0.2, R + 0.2], life: [0.55, 0.7] }), line(w * 0.65, { n: Math.round(n * 0.9), dim: [0.3, 0.3, seg * 1.45], col: [0, 1, 2] }), bits());
      else if (kind === 'ice') out.push(edge({ ...E.solid, tilt: [0.25 * TAU, 0.25 * TAU], roll: 1, dim: [0.7, w * 1.9, 0.7], jit: 0.2, r0: [R + 0.2, R + 0.5], r1: [R + 0.6, R + 0.9], life: [0.55, 0.7] }), edge({ dim: [w * 0.5, 0.2, seg * 1.35], r0: [R - 0.4, R - 0.4], r1: [R, R], col: [0, 1, 2] }), bits());
      else if (kind === 'storm') out.push(edge({ r0: [R - 0.45, R + 0.45], r1: [R - 0.2, R + 0.9], y0: [-0.25, 0.25], dim: [w * 0.42, 0.24, seg * 1.8], col: [0, 1, 2] }), edge({ n: Math.round(n * 0.6), r0: [R - 0.9, R + 0.9], y0: [-0.4, 0.4], dim: [0.2, 0.2, seg * 2.4], col: [1, 2, 3] }), bits({ size: [0.2, 0.42] }));
      else if (kind === 'toxic') out.push(edge({ shape: 'ball', dim: [w, w, w], cj: 0.3, r0: [R - 0.15, R + 0.15] }), bits({ size: [0.3, 0.75], y1: [-1.2, 0.3] }));
      else if (kind === 'leaf') out.push(edge({ dim: [w * 0.55, 0.16, seg * 1.35] }), bits({ n: Math.round(n * 0.8), size: [0.45, 0.85], life: [0.8, 1.3] }));
      else if (kind === 'wind') out.push(edge({ dim: [w * 0.4, 0.16, seg * 1.4], col: [0, 1, 2] }), line(w * 0.65, { col: [1, 2] }), line(-w * 0.7, { col: [1, 2, 3], t0: a.t0 + 0.05 }), bits({ size: [0.2, 0.34] }));
      else if (kind === 'dark') out.push(edge({ mat: 'plastic', col: [5, 4], dim: [w * 0.9, 0.34, seg * 1.35] }), line(w * 0.5, { n, dim: [0.36, 0.3, seg * 1.35], col: [0, 1, 2, 3], life }), bits({ n: Math.round(n * 0.5) }));
      else if (kind === 'light') out.push(edge({ dim: [w * 0.8, 0.18, seg * 1.35], col: [0, 0, 1, 2] }), bits({ rot: 'out', roll: 0, tilt: [TAU / 4, TAU / 4], size: [0.5, 1.1], r0: [R + 0.6, R + 1], r1: [R + 1.4, R + 2.6], y1: [-0.1, 0.1] }));
      else out.push(edge({ ...E.solid, shape: 'block', dim: [w * 0.8, 0.16, seg * 1.35], cj: 0.6 }), line(w * 0.5, { col: [0, 1, 2] }), bits({ ...glow, shape: 'block', mat: 'neon', dim: [1, 1, 1], size: [0.16, 0.34] }));
      return out;
    },
  };
  return E;
}
module.exports = { THEMES, element, hex };
