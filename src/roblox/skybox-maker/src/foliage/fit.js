// How foliage meets the terrain: the floor's own soil heaped round the foot, and soil or grass creeping up the stem.
// Colours come from the terrain generator's ground painter, so a plant and a hill on the same floor match.
import { groundLook, FLAT } from '../terrain/looks.js';
import { vnoise, fbm, smooth, clamp, mix } from '../terrain/noise.js';
import { GROUND } from '../terrain/palettes.js';
import { toSrgb } from '../core/math.js';
export { FLAT };
export const SOILS = ['grass', 'dirt', 'sand', 'snow', 'gravel'], FLOOR = { ground: 'grass', groundColor: 'lawn', bed: .5, splash: .5 };
export const groundHex = p => GROUND[p.groundColor] || (/^#[0-9a-f]{6}$/i.test(p.groundColor) ? p.groundColor : GROUND.lawn);
// texel size in metres a plant of height H should have. A cliff has 3 to 4 cm, an ore rock about 2 cm, the floor 3 cm
export const texelFor = H => clamp(.0098 * Math.pow(Math.max(H, .05), .5), .0032, .044);
const WOODY = new Set(['Trees', 'Fruit']);
/* The heap round each foot. Returns null when the plant should have none: { R outer radius, r inner, h height, y(r, a) } */
export const heap = (plant, floor) => { const p = heapSize(plant, floor); return p && heapOf(p); };
// adds the shape to the plain numbers, so a thread can work from the numbers alone
export function heapOf(p) { if (p.mound) return moundOf(p); const { R, h, low, core, seed } = p, wob = a => 1 + .13 * Math.sin(a * 2 + seed % 7) + .09 * Math.sin(a * 3 + seed % 11) + .06 * Math.sin(a * 5 + seed % 5), y = (r, a) => { const t = clamp((r - core) / (R * wob(a) - core)); return (h + low) * (1 - smooth(0, 1, t)) * (1 + .22 * (vnoise(Math.cos(a) * r * 5 / R + 9, 0, Math.sin(a) * r * 5 / R, seed) - .5)) - low; }; return { ...p, wob, y }; }
// a farm crop stands in a heap of dug earth: round, lumpy, highest against the plant
const STEP = [.3, .5, .72, .9, 1];
function moundOf(p) { const { R, h, low, core, seed } = p, wob = a => 1 + .11 * Math.sin(a * 2 + seed % 7) + .08 * Math.sin(a * 3 + seed % 11) + .05 * Math.sin(a * 5 + seed % 5), y = (r, a) => { const t = clamp((r - core) / (R * wob(a) - core)), up = Math.pow(1 - smooth(0, 1, Math.pow(t, 1.15)), .85); return (h + low) * up * (1 + .5 * smooth(0, .3, t) * (vnoise(Math.cos(a) * r * 4.4 / R + 9, 0, Math.sin(a) * r * 4.4 / R, seed) - .5)) - low; }; return { ...p, wob, y }; }
// how dark the earth is, from the plant (0) to the edge (1). The edge takes the floor's own colour, so no rim shows
export const dark = (hp, t) => hp.mound ? mix(.54, 1, smooth(.36, .94, t)) : 1;
function moundSize(plant, floor) { const bed = floor.bed ?? .5; if (bed <= .01) return null; const raw = plant.raw, k = STEP[(plant.stage ?? 5) - 1] * (plant.def.mound ?? clamp(.7 + .42 * (plant.def.g.H ?? 0), 1, 1.9)), parts = raw.parts; let foot = raw.patch || raw.foot || 0, core = raw.patch ? .003 : foot * .5; if (!foot) { let rb = .004, wide = 0; for (const p of parts) { const b = p.ax.pts[0], d = Math.hypot(b.x, b.z); if (b.y > .08 * plant.H + .02 || p.mat === 'post' || d > .18) continue; const r = p.r0 * (1 + p.flare * .8); rb = Math.max(rb, r); wide = Math.max(wide, d + r); } foot = Math.max(rb, Math.min(wide, .16)); core = wide > rb * 1.5 ? .003 : foot * .5; }
  const size = .5 + bed, R = (foot * 1.45 + .115 * k) * size, h = Math.min((.02 + .042 * k + foot * .2) * (.25 + 1.5 * bed), (plant.stage ?? 5) > 3 && raw.rise ? raw.rise * (.3 + .4 * bed) : 1, plant.H * ((plant.stage ?? 5) < 2 ? .2 : .28), .11); return { mound: 1, base: true, R, h, foot: raw.patch ? .008 : foot, core, low: .012 + h * .12, crop: true, big: false, bare: 1, seed: plant.seed ?? 1 }; }
export function heapSize(plant, floor) {
  if (plant.def.farm) return moundSize(plant, floor);
  const tree = !!plant.def.tree, bed = tree ? 0 : floor.bed ?? .5; if (bed <= .01 && !tree) return null; const raw = plant.raw; let rb = 0, wide = 0;
  for (const p of raw.parts) { const b = p.ax.pts[0]; if (b.y > .08 * plant.H + .02 || p.mat === 'post') continue; const r = p.r0 * (1 + p.flare * .8), d = Math.hypot(b.x, b.z); rb = Math.max(rb, r); if (WOODY.has(plant.def.cat) || d < .12) wide = Math.max(wide, d + r); } // a trailing vine roots at its start, not along its length
  if (raw.foot) { rb = raw.foot; wide = raw.foot; } // stands on its own root
  if (!rb) rb = .004; const crop = plant.ground === 'soil' && !WOODY.has(plant.def.cat), big = rb > .05 && !raw.foot, foot = Math.max(rb, Math.min(wide, .5)), one = plant.one ?? plant.R;
  const R = raw.foot ? foot * (1.9 + .9 * bed) + .015 : big ? foot * (1.75 + 1.1 * bed) + .12 : Math.max(foot * 1.5 + .03, (crop ? .42 : .3) * Math.min(one, .55)) * (.75 + .6 * bed), h = big ? clamp(rb * .34 * (.4 + bed), .02, .22) : clamp(R * (crop ? .2 : .13) * (.3 + bed * 1.2), .004, .06);
  if (tree) return { base: false, R: foot * 1.5, h: 0, foot, core: foot * .55, low: 0, crop, big: true, bare: .9, seed: plant.seed ?? 1 }; // no ground of its own
  return { base: true, R, h, foot, core: foot * .55, low: Math.min(.05, h * .8 + .012), crop, big, bare: crop ? 1 : big ? .45 : .3, seed: plant.seed ?? 1 };
}
// earth pushed up round something heavy on the ground: a pumpkin, a potato. It borrows the picture of the heap: f 0 to 1 from the thing outward. Gives a place on the ground and one on the picture
export const restAt = (hp, t, f, a) => { const w = hp.wob(a + t.p.x * 7), r = mix(t.R * .55, t.R * (1.55 + .35 * w), f), q = mix(hp.foot * .8, hp.R * hp.wob(a) * .98, f), h = clamp(t.R * .2, .004, .035), low = .012, y = v => (h + low) * (1 - smooth(.25, 1, v)) - low, sl = (y(Math.min(1, f + .05)) - y(Math.max(0, f - .05))) / (.1 * t.R * 1.3), l = Math.hypot(sl, 1); return { x: t.p.x + Math.cos(a) * r, y: y(f), z: t.p.z + Math.sin(a) * r, u: Math.cos(a) * q, v: Math.sin(a) * q, nx: -Math.cos(a) * sl / l, ny: 1 / l, nz: -Math.sin(a) * sl / l }; };
// paints a square of soil, seen from above, 2 * size wide, n texels. Gives colour (sRGB), light and how open each spot is
export function soilPicture(hp, floor, n, size) {
  const px = 2 * size / n, f = groundLook({ kind: floor.ground, color: groundHex(floor), seed: 5 }), col = new Uint8Array(n * n * 4), lit = new Uint8Array(n * n * 3), q = {}, ss = 4;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let r = 0, g = 0, b = 0, ao = 0, L = 0; for (let v = 0; v < ss; v++) for (let u = 0; u < ss; u++) { const x = ((i + (u + .5) / ss) / n * 2 - 1) * size, z = ((j + (v + .5) / ss) / n * 2 - 1) * size, d = Math.hypot(x, z), a = Math.atan2(z, x), t = clamp((d - hp.core) / (hp.R * hp.wob(a) - hp.core)); f(x + 40, z + 40, px / ss, q, hp.bare * smooth(.95, .25, t + (vnoise(x * 7 / hp.R + 20, 3, z * 7 / hp.R, hp.seed) - .5) * .5), .6); r += q.r; g += q.g; b += q.b; ao += 1 - .5 * smooth(hp.foot * 1.9, hp.foot * .7, d); const e = .02 * hp.R, s = (hp.y(d + e, a) - hp.y(d - e, a)) / (2 * e); L += FLAT + .62 * (1 / Math.hypot(1, s) - 1); }
    const k = ss * ss, o = j * n + i, c = v => Math.round(clamp(toSrgb(v / k)) * 255); col[o * 4] = c(r); col[o * 4 + 1] = c(g); col[o * 4 + 2] = c(b); { const x = ((i + .5) / n * 2 - 1) * size, z = ((j + .5) / n * 2 - 1) * size, t = Math.hypot(x, z) / (hp.R * hp.wob(Math.atan2(z, x))); col[o * 4 + 3] = t + (vnoise(i * .9, j * .9, 5, hp.seed) - .5) * .5 > .84 ? 1 : 255; } /* a torn edge, so the patch never shows as a disc on another floor */ if (hp.mound) { const x = ((i + .5) / n * 2 - 1) * size, z = ((j + .5) / n * 2 - 1) * size, d = Math.hypot(x, z), q = Math.sqrt(dark(hp, clamp((d - hp.core) / (hp.R * hp.wob(Math.atan2(z, x)) - hp.core)) + (vnoise(x * 30, z * 30, 2, hp.seed) - .5) * .22)); for (let v = 0; v < 3; v++) col[o * 4 + v] *= q; } lit[o * 3] = ao / k * 255; lit[o * 3 + 1] = (L / k * .5 + .5) * 255; }
  return { col, lit };
}
// what clings to the foot: the floor itself, but bare earth on a tree in a lawn, so the trunk looks right on grass and on a path
export const stain = (hp, floor) => hp?.base === false && floor.ground === 'grass' ? { ...floor, ground: 'dirt', groundColor: 'earth' } : floor;
// how much soil sits on a stem at height y, going round it at angle a. r: stem radius
export function creep(floor, hp, seed) {
  const top = hp ? hp.h + clamp((hp.big ? hp.foot * .95 : hp.foot * 2.5 + .02), .015, .75) * (.25 + 1.3 * (floor.splash ?? .5)) : .1, dirt = stain(hp, floor), f = groundLook({ kind: dirt.ground, color: groundHex(dirt), seed: 5 }), q = {}, on = (floor.splash ?? .5) > .01;
  return { top, at(y, a, r, px, out) { if (!on || y > top * 1.7) return 0; const u = Math.cos(a) * r, w = Math.sin(a) * r, k = 3.2 / top, n = fbm(u * k + 3, y * k * .6, w * k, 1, 3, seed + 5), m = smooth(1.05, .2, y / top + n * 1.1) * (hp?.base === false ? .74 : .96); if (m < .02) return 0; f(a * r + 40, y + 40, px, q, hp?.base === false ? .9 : .25, .5); const dk = hp?.mound ? .55 : 1; out[0] = q.r * dk; out[1] = q.g * dk; out[2] = q.b * dk; return m; } };
}
// the floor a plant usually stands on
export const floorFor = kind => ({ ...FLOOR, ...({ sand: { ground: 'sand', groundColor: 'sand' }, soil: { ground: 'dirt', groundColor: 'earth' } }[kind] || {}) });

// the same square for the detailed look: fine colour that fades out at the edge, and bumps. Rows run from -z to +z
export function soilFine(hp, floor, n, size) {
  const px = 2 * size / n, f = groundLook({ kind: floor.ground, color: groundHex(floor), seed: 5 }), col = new Uint8Array(n * n * 4), nrm = new Uint8Array(n * n * 4), H = new Float32Array(n * n), q = {}, c = v => Math.round(clamp(toSrgb(clamp(v))) * 255);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = ((i + .5) / n * 2 - 1) * size, z = ((j + .5) / n * 2 - 1) * size, d = Math.hypot(x, z), a = Math.atan2(z, x), rim = hp.R * hp.wob(a), t = clamp((d - hp.core) / (rim - hp.core)); f(x + 40, z + 40, px, q, hp.bare * smooth(.95, .25, t + (vnoise(x * 7 / hp.R + 20, 3, z * 7 / hp.R, hp.seed) - .5) * .5), .6); const o = j * n + i, k = (1 - .3 * smooth(hp.foot * 1.7, hp.foot * .7, d)) * (hp.mound ? mix(.5, 1, smooth(.26, .76, t + (vnoise(x * 30, z * 30, 2, hp.seed) - .5) * .22)) : 1); H[o] = q.h; col[o * 4] = c(q.r * k); col[o * 4 + 1] = c(q.g * k); col[o * 4 + 2] = c(q.b * k); col[o * 4 + 3] = 255 * smooth(.99, hp.mound ? .55 : .7, d / rim + (vnoise(x * 60, z * 60, 5, hp.seed) - .5) * .22); }
  const g = (i, j) => H[clamp(j, 0, n - 1) * n + clamp(i, 0, n - 1)]; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const gx = (g(i + 1, j) - g(i - 1, j)) / 2 / px, gz = (g(i, j + 1) - g(i, j - 1)) / 2 / px, l = 127.5 / Math.hypot(gx, gz, 1), o = (j * n + i) * 4; nrm[o] = 127.5 - gx * l; nrm[o + 1] = 127.5 - gz * l; nrm[o + 2] = 127.5 + l; nrm[o + 3] = 255; }
  return { col, nrm, S: n };
}
