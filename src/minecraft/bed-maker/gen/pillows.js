// Pillows: shapes, designs and how one to six of them lie. Places in units. A pillow's design is drawn on its own flat face, from its middle.
import { hash, ramp, CLOTHS } from './materials.js';
import { longest, stamp, TINY } from './icons.js';
import { cutout } from './frame.js';
const mod = (a, n) => ((a % n) + n) % n;
/* (a, b, k) => [color 0 to 2, tone]. a, b: from the middle of the pillow. k: { w, h, d, px, on } */
export const PILLOW_DESIGNS = {
  plain: { name: 'Plain', at: () => [0, 0] },
  border: { name: 'Border', at: (a, b, k) => { const e = Math.min(k.w / 2 - Math.abs(a), k.h / 2 - Math.abs(b)); return [e < 1 ? 1 : 0, 0]; } },
  stripes: { name: 'Stripes', at: a => [mod(a + .5, 2) < 1 ? 0 : 1, 0] },
  bars: { name: 'Bars', at: (a, b, k) => { const q = k.w / 2 - Math.abs(a); return [(q >= 1 && q < 2) || (k.w > 8 && q >= 2.5 && q < 3) ? 1 : 0, 0]; } },
  middle: { name: 'Middle stripe', at: a => [Math.abs(a) < 1 ? 1 : Math.abs(a) >= 1.5 && Math.abs(a) < 2 ? 2 : 0, 0] },
  checks: { name: 'Checks', at: (a, b) => [mod(Math.floor(a) + Math.floor(b), 2), 0] },
  dots: { name: 'Dots', at: (a, b, k) => [mod(Math.floor(a), 2) === 0 && mod(Math.floor(b) + (mod(Math.floor(a), 4) ? 1 : 0), 2) === 0 ? 1 : 0, 0] },
  zigzag: { name: 'Zigzag', at: (a, b, k) => [mod(b + Math.abs(mod(Math.floor(a * k.d) / k.d, 4) - 2), 3) < 1 ? 1 : 0, 0] },
  icon: { name: 'Icon', icon: true, at: (a, b, k) => [k.on(a, b) ? 1 : 0, 0] },
  button: { name: 'Buttons', at: (a, b, k) => { const n = k.w > 8 ? [-3, 0, 3] : [0]; for (const x of n) { const r = Math.max(Math.abs(a - x), Math.abs(b)); if (r < .5) return [1, 0]; if (r < 1.5 && Math.abs(Math.abs(a - x) - Math.abs(b)) < .5) return [0, -1]; } return [0, .2]; } },
  plaid: { name: 'Plaid', at: (a, b) => { const x = mod(a, 4) < 1, y = mod(b, 4) < 1; return x && y ? [1, -.8] : x || y ? [1, .8] : [0, 0]; } },
  spots: { name: 'Spots', at: (a, b, k) => [hash(a / 1.5 + 40, b / 1.5 + 40, 5) > .66 ? 1 : 0, 0] },
  corners: { name: 'Corners', at: (a, b, k) => [Math.abs(a) - k.w / 2 + Math.abs(b) - k.h / 2 > -2 ? 1 : 0, 0] },
  fade: { name: 'Fade', at: (a, b, k) => { const q = (b + k.h / 2) / k.h * 2, n = mod(Math.floor(a * k.d) + Math.floor(b * k.d), 2) * .5; return [q + n > 1.6 ? 1 : 0, q + n > 1.1 && q + n <= 1.6 ? -.4 : 0]; } },
  chevron: { name: 'Arrow', at: (a, b, k) => { const q = mod(b + Math.abs(a) * .8, 4); return [q < 1.2 ? 1 : 0, 0]; } },
  half: { name: 'Two colors', at: a => [a < 0 ? 0 : 1, 0] },
  diamond: { name: 'Diamond', at: (a, b, k) => { const e = Math.abs(a) / (k.w / 2) + Math.abs(b) / (k.h / 2); return [e < .4 ? 2 : e < .85 ? 1 : 0, 0]; } }
};
/* colors: [ground, second, third] names. Gives a paint for all boxes of a pillow lying flat at [x, y, z], w across and h along */
export function painter(P, at, w, h, d, seed) {
  const D = PILLOW_DESIGNS[P.design] || PILLOW_DESIGNS.plain, R = P.colors.map(c => ramp(CLOTHS[c] || c)), n = 24, m = new Uint8Array(n * d * n * d);
  const fits = D.icon && (d > 1 || TINY.includes(P.icon) && Math.min(w, h) >= 5);
  if (fits) stamp({ w: n * d, h: n * d, d }, m, P.icon, n / 2 + (P.icon && w % 2 ? .5 / d * (d > 1 ? 0 : 1) : 0), n / 2, longest(P.icon) * (d > 1 ? (Math.min(w, h) >= 8 ? .5 : .3125) : .3125));
  const k = { w, h, d, px: 1 / d, on: (a, b) => { const x = Math.floor((a + n / 2) * d), y = Math.floor((b + n / 2) * d); return x >= 0 && y >= 0 && x < n * d && y < n * d && m[y * n * d + x]; } };
  return top => c => { const a = c.x - at[0], b = c.z - at[2]; let [i, t] = (D.icon && !fits ? PILLOW_DESIGNS.diamond : D).at(Math.max(-w / 2 + .01, Math.min(w / 2 - .01, a)), Math.max(-h / 2 + .01, Math.min(h / 2 - .01, b)), k); const side = c.f !== 'up'; const e = Math.min(w / 2 - Math.abs(a), h / 2 - Math.abs(b)); if (side) { t = -.5; if (P.design === 'plain' || P.design === 'button' || D.icon) i = 0; if (c.f === 'down') t = -1.5; } else t += (e < .55 ? -.7 : e < 1.05 && d > 1 ? -.2 : .2) + (top ? .3 : -.3) + (b < 0 && e > .5 ? .25 : 0); if (P.weave === 'fluffy') t += (hash(c.x * d, c.z * d + c.y * 7, seed) - .5) * 1.6; return [R[Math.min(i, R.length - 1)], 3.7 + t]; };
}
export const PILLOW_SHAPES = {
  soft: { name: 'Soft', make: (o, n, [x, y, z], w, h, paint, set) => { const T = o.thick; o.box(n, [x - w / 2, y + T * .22, z - h / 2], [x + w / 2, y + T * .72, z + h / 2], paint(false), set); o.box(n + ' puff', [x - w / 2 + 1, y, z - h / 2 + .75], [x + w / 2 - 1, y + T, z + h / 2 - .75], paint(true), set); } },
  boxy: { name: 'Square cut', make: (o, n, [x, y, z], w, h, paint, set) => { o.box(n, [x - w / 2, y, z - h / 2], [x + w / 2, y + o.thick * .86, z + h / 2], paint(true), set); } },
  roll: { name: 'Roll', roll: true, make: (o, n, [x, y, z], w, h, paint, set) => { const r = Math.min(1.35, h / 2); if (set.rot) return PILLOW_SHAPES.soft.make(o, n, [x, y, z], w, h, paint, set); o.box(n, [x - w / 2, y + .1, z - r], [x + w / 2, y + .3 + r * 1.6, z + r], paint(true), set); o.box(n + ' round', [x - w / 2 + .05, y, z - r * .8], [x + w / 2 - .05, y + .3 + r * 1.8, z + r * .8], paint(true), set); for (const s of [-1, 1]) o.box(n + ' end', [x + s * w / 2 - .4, y + .3 + r * .4, z - .5], [x + s * w / 2 + .4, y + .3 + r * 1.2, z + .5], paint(false), set); } },
  round: { name: 'Round', square: true, make: (o, n, [x, y, z], w, h, paint, set) => { const r = Math.min(w, h) / 2, T = o.thick; [[1, .42], [.8, .72], [.42, 1]].forEach(([a, b], i) => o.box(n + (i ? ' ' + i : ''), [x - r * a, y + .15 + i * .02, z - r * b], [x + r * a, y + T * .9 + i * .05, z + r * b], paint(true), set)); } },
  icon: { name: 'Icon shape', square: true, make: (o, n, [x, y, z], w, h, paint, set) => { const S = cutout(o.P.icon, Math.min(w, h) + .5); if (S.share < .75 || !S.main.length) return PILLOW_SHAPES.boxy.make(o, n, [x, y, z], w, h, paint, set); S.main.forEach(([a, b, c, e], i) => o.box(n + ' ' + (i + 1), [x - S.w / 2 + a, y + .1, z + S.h / 2 - e], [x - S.w / 2 + c, y + o.thick, z + S.h / 2 - b], paint(true), set)); } }
};
Object.assign(PILLOW_SHAPES, {
  long: { name: 'Body pillow', make: (o, n, [x, y, z], w, h, paint, set) => { const T = o.thick; o.box(n, [x - w / 2, y + T * .1, z - h / 2 + .6], [x + w / 2, y + T * .8, z + h / 2 - .6], paint(false), set); o.box(n + ' puff', [x - w / 2 + .5, y, z - h / 2], [x + w / 2 - .5, y + T * .95, z + h / 2], paint(true), set); } },
  tied: { name: 'Tied ends', make: (o, n, [x, y, z], w, h, paint, set) => { const T = o.thick; o.box(n, [x - w / 2 + 1.2, y, z - h / 2], [x + w / 2 - 1.2, y + T, z + h / 2], paint(true), set); for (const s of [-1, 1]) { o.box(n + ' tie', [x + s * (w / 2 - .95) - .4, y + T * .25, z - h / 4], [x + s * (w / 2 - .95) + .4, y + T * .75, z + h / 4], paint(false), set); o.box(n + ' end', [x + s * (w / 2 - .35) - .35, y + T * .1, z - h / 2 + .5], [x + s * (w / 2 - .35) + .35, y + T * .85, z + h / 2 - .5], paint(false), set); } } },
  ruffled: { name: 'Ruffled', make: (o, n, [x, y, z], w, h, paint, set) => { const T = o.thick; o.box(n, [x - w / 2, y + T * .3, z - h / 2], [x + w / 2, y + T * .55, z + h / 2], paint(false), set); for (let i = 0; i < Math.floor(w / 1.4); i++) for (const s of [-1, 1]) o.box(n + ' frill', [x - w / 2 + .3 + i * 1.4, y + T * .2, z + s * (h / 2 - .05) - .25], [x - w / 2 + 1 + i * 1.4, y + T * .68, z + s * (h / 2 - .05) + .25], paint(false), set); o.box(n + ' puff', [x - w / 2 + .9, y, z - h / 2 + .7], [x + w / 2 - .9, y + T, z + h / 2 - .7], paint(true), set); } }
});
/* how many pillows: where each lies. [x, z, w, h, lean (0 flat, 1 against the headboard), which look: 0 the main ones, 1 the small ones, lift] */
/* places between the pillows stay open by a third of a unit, so they read as single ones */
export const LAYOUTS = {
  1: () => [[8, 5.3, 12, 5, 0, 0, 0]],
  2: () => [[4.35, 5.3, 7, 5, 0, 0, 0], [11.65, 5.3, 7, 5, 0, 0, .03]],
  3: () => [[4.3, 4.6, 7, 5, 0, 0, 0], [11.7, 4.6, 7, 5, 0, 0, .03], [8, 7.1, 5, 4, 0, 1, 1.5]],
  4: () => [[4.3, 4.4, 7, 5, 1, 0, 0], [11.7, 4.4, 7, 5, 1, 0, .03], [4.6, 7.2, 5, 4, 0, 1, 0], [11.4, 7.2, 5, 4, 0, 1, .03]],
  5: () => [[4.3, 4.2, 7, 5, 1, 0, 0], [11.7, 4.2, 7, 5, 1, 0, .03], [3.6, 7, 5, 4, 0, 1, 0], [12.4, 7, 5, 4, 0, 1, .03], [8, 7.9, 4, 4, 0, 2, .55]],
  6: () => [[2.8, 4, 4.8, 5, 1, 0, 0], [8, 4, 4.8, 5, 1, 0, .04], [13.2, 4, 4.8, 5, 1, 0, .08], [4.6, 6.9, 5, 4, 0, 1, 0], [11.4, 6.9, 5, 4, 0, 1, .03], [8, 7.9, 4, 4, 0, 2, .55]]
};
/* o: { box, P, d, y: what they lie on }. looks: [main, small, front], each { shape, design, colors, icon, weave } */
export function pillows(o, looks) {
  LAYOUTS[o.P.pillows]().forEach(([x, z, w, h, lean, which, lift], i) => { const L = looks[Math.min(which, looks.length - 1)], S = PILLOW_SHAPES[L.shape], n = 'pillow ' + (i + 1); o.thick = which ? 1.6 : 1.9; const flat = PILLOW_SHAPES[looks[0].shape].roll || PILLOW_SHAPES[looks[0].shape].square; let y = o.y - .2 + (lift > 1 && flat ? .9 : lift); if (S.square) { if (o.P.pillows === 1) w = 7; w = Math.min(w, h + 1); } const turn = o.P.lie === 'tossed' && !lean ? { rot: { axis: 'y', angle: i & 1 ? -22.5 : 22.5, origin: [x, y + 1, z] } } : {}; if (turn.rot && w > 6) w -= 1.4; const at = [x, y, z], set = lean ? { rot: { axis: 'x', angle: 22.5, origin: [x, y + .3, z + 1.6] } } : turn; S.make(o, n, at, w, h, painter(L, at, w, h, o.d, i + 3), set); });
}
