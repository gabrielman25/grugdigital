// The nine places. Angles are in degrees round the character (0: straight ahead of the camera at first), distances in metres.
import { rng } from './noise.js';
export const WORLDS = [
  { id: 'forest', sky: 'day', tint: [1.04, 1.06, .86], fog: [34, 105, .95], air: [.60, .72, .50, .88], soft: 1.2, leaf: [2.5, .3],
    fall: { deep: 7, from: 6, to: 90 }, hills: [{ amp: 9, size: 46, from: 22, to: 90, lift: .25 }, { amp: 40, size: 170, from: 90, to: 300, lift: .4, sides: .6 }], mounts: [{ amp: 110, size: 320, from: 240, to: 600, sharp: 1.2, gap: .7, wide: [.05, .4] }],
    path: { wide: 1.25, pts: [[182, 60], [188, 20], [160, 7], [80, 4.4], [32, 9], [8, 24], [350, 50], [3, 95]] }, cover: { rock: [.62, 1] },
    near: { trees: [['oak', -30, 13, 9], ['birch', -17, 21, 9], ['pine', 29, 14, 12], ['oak', 17, 25, 11], ['spruce', 42, 12, 10], ['birch', 62, 13, 9], ['pine', -52, 13, 12], ['oak', 84, 14, 10], ['spruce', -76, 12, 11], ['oak', -100, 14, 10], ['birch', 106, 13, 9], ['pine', 128, 14, 12], ['oak', -108, 19, 10], ['birch', -166, 15, 9], ['oak', 150, 15, 11], ['pine', 172, 17, 12]], rocks: [['rocks', -34, 7, .7], ['crag', 52, 9, .9], ['crag', -100, 10.5, 1], ['rocks', 135, 8, .8]], herbs: ['fern'], low: 64 },
    woods: { keys: ['oak', 'birch', 'pine', 'oak', 'spruce'], n: 5200, size: 60, lift: .3, tall: [9, 16], top: 130, from: 19, open: 9, sunny: 70 }, tufts: { n: 9500, flowers: ['#f2ead8', '#e8d35a', '#c8a0dc'], share: .09 } },
  { id: 'valley', sky: 'day', tint: [1, 1, .96],
    fall: { deep: 15, from: 5, to: 150 }, hills: [{ amp: 9, size: 70, from: 40, to: 170, lift: .1 }, { amp: 34, size: 190, from: 150, to: 420, lift: .25, sides: .4 }], mounts: [{ amp: 138, size: 330, from: 240, to: 620, sharp: 1.15, gap: .55, turn: -8, wide: [.05, .5] }],
    path: { wide: 1.15, pts: [[172, 60], [168, 18], [200, 7], [270, 4.2], [325, 7.5], [342, 18], [5, 42], [350, 78], [8, 130], [1, 200]] }, stream: { wide: 7, level: -19.5, deep: 2.2, pts: [[-88, 330], [-52, 170], [-14, 118], [22, 150], [30, 260], [14, 420]] },
    cover: { second: { size: 26, lift: -.12 }, rock: [.62, 1.05], high: [52, 88], snow: [78, 112] },
    near: { trees: [['birch', -28, 13, 7.5], ['oak', 33, 17, 9], ['birch', 24, 27, 7], ['oak', -52, 20, 9.5], ['birch', 118, 15, 8], ['oak', -130, 17, 9]], rocks: [['rocks', -34, 6.4, .62], ['stone', 29, 7.4, .6], ['crag', 58, 14, 1], ['crag', -100, 15, 1.1]], herbs: ['lavender', 'fern'], low: 30 },
    woods: { keys: ['oak', 'pine', 'birch'], n: 2600, size: 75, lift: -.02, tall: [8, 14], top: 105 }, tufts: { n: 9000, flowers: ['#f2ead8', '#e8d35a', '#c78ad0'], share: .13 } },
  { id: 'cliffs', sky: 'sunset', tint: [.98, .98, .95],
    fall: { deep: 5, from: 8, to: 60 }, hills: [{ amp: 26, size: 90, from: 30, to: 150, lift: .3, only: 'up', sides: .1 }], mounts: [{ amp: 55, size: 260, from: 220, to: 560, sharp: 1.2, gap: 0, wide: [1.2, 1.9] }],
    sea: { away: 30, bay: 16, level: -7.5, turn: -14, islands: [{ at: [-24, 330], r: 74, h: 74 }, { at: [11, 520], r: 120, h: 96 }, { at: [30, 240], r: 26, h: 34 }] },
    path: { wide: 1.1, pts: [[160, 50], [150, 16], [115, 6.5], [60, 5.5], [32, 13], [40, 24], [18, 33]] }, cover: { rock: [.5, .85] },
    near: { trees: [['olive', 34, 14, 5.6], ['olive', -46, 13, 5], ['palm', -30, 25, 8], ['palm', -36, 29, 9.5], ['olive', 130, 15, 6], ['palm', -120, 18, 9]], rocks: [['rocks', -33, 7.5, .7], ['crag', 48, 11, .9], ['crag', -75, 15, 1.1], ['arch', 22, 52, 3.1], ['crag', -9, 43, 2.2]], herbs: ['lavender', 'rose'], low: 26 },
    woods: { keys: ['olive', 'palm'], n: 900, size: 55, lift: -.06, tall: [5, 9], top: 90 }, tufts: { n: 8000, flowers: ['#f7efe2', '#e8909a'], share: .1 } },
  { id: 'peaks', sky: 'day', tint: [.80, .82, .86],
    fall: { deep: 20, from: 5.5, to: 190 }, hills: [{ amp: 16, size: 90, from: 50, to: 200, lift: .1 }], mounts: [{ amp: 193, size: 300, from: 190, to: 560, sharp: 1.1, gap: .6, turn: 10, wide: [.06, .5] }],
    bare: { size: 7, lift: -.52 }, cover: { rock: [.55, .9] }, path: { wide: .9, pts: [[180, 40], [170, 12], [215, 5], [290, 4.4], [336, 10], [350, 26], [4, 60], [352, 110]] },
    near: { trees: [['spruce', -31, 15, 9], ['spruce', -38, 19, 11], ['pine', 32, 19, 10], ['spruce', 41, 14, 8], ['spruce', 60, 17, 10], ['pine', -115, 16, 10], ['spruce', 125, 17, 9]], rocks: [['rocks', 30, 7.4, .7], ['crag', -52, 10, .9], ['cliff', 74, 20, 1.3], ['crag', -86, 14, 1.2]], herbs: [], low: 0 },
    woods: { keys: ['spruce', 'pine'], n: 3400, size: 80, lift: .04, tall: [8, 15], top: 90 }, tufts: { n: 420, flowers: [], share: 0 } },
  { id: 'autumn', sky: 'sunset', tint: [.74, .90, 1.10],
    fall: { deep: 10, from: 5.5, to: 110 }, hills: [{ amp: 13, size: 60, from: 30, to: 130, lift: .2 }, { amp: 50, size: 200, from: 140, to: 420, lift: .35, sides: .5 }], mounts: [{ amp: 78, size: 330, from: 300, to: 640, sharp: 1.2 }],
    path: { wide: 1.3, pts: [[176, 60], [170, 20], [205, 7], [285, 4], [330, 9], [352, 24], [8, 48], [355, 90], [6, 150]] }, stream: { wide: 6, level: -10.6, deep: 2, pts: [[-85, 200], [-40, 96], [-8, 78], [28, 92], [50, 190]] },
    cover: { second: { size: 16, lift: .02 }, rock: [.6, 1] },
    near: { trees: [['maple', -27, 12.5, 8], ['birch', -40, 11, 8.5], ['maple', 28, 15, 9], ['oak', 44, 12, 8.5], ['birch', 19, 24, 8], ['maple', -17, 30, 9], ['oak', 70, 13, 9], ['maple', -80, 13, 9], ['birch', 110, 12, 9], ['oak', -125, 13, 9], ['maple', 160, 15, 9]], rocks: [['rocks', 31, 6.8, .62], ['crag', -36, 8.2, .8], ['crag', 90, 11, 1]], herbs: ['fern', 'blueberry'], low: 40 },
    woods: { keys: ['maple', 'oak', 'birch'], n: 5200, size: 60, lift: .16, tall: [8, 14], top: 130, from: 26 }, tufts: { n: 6000, flowers: ['#d98b3a', '#c2552e'], share: .3 } },
  { id: 'mesas', sky: 'sunset',
    fall: { deep: 12, from: 5.5, to: 130 }, hills: [{ amp: 7, size: 60, from: 30, to: 140, lift: .1 }], mounts: [{ amp: 87, size: 420, from: 330, to: 660, sharp: .9, steps: 4 }],
    mesas: [{ at: [-19, 235], r: 48, h: 49 }, { at: [23, 310], r: 40, h: 63 }, { at: [35, 180], r: 20, h: 30 }, { at: [-48, 190], r: 34, h: 38 }, { at: [100, 210], r: 55, h: 46 }, { at: [175, 240], r: 60, h: 53 }, { at: [-120, 220], r: 45, h: 42 }],
    path: { wide: 1.3, pts: [[178, 60], [175, 20], [215, 7], [280, 4.6], [325, 9], [350, 24], [6, 55], [352, 110], [3, 190]] }, cover: { second: { size: 20, lift: -.1 }, rock: [.55, .9] }, strata: 1,
    near: { trees: [['dead', 31, 13, 4.6], ['dead', -110, 14, 5]], rocks: [['rocks', -32, 7, .7], ['crag', 40, 11, .9], ['spires', -30, 34, 2], ['arch', 17, 70, 3.8], ['spires', 95, 26, 1.6], ['crag', -85, 13, 1], ['spires', -150, 30, 1.8]], herbs: ['aloe'], low: 26 }, tufts: { n: 1500, flowers: [], share: 0 } },
  { id: 'lava', sky: 'night', ember: 1,
    fall: { deep: 10, from: 5.5, to: 100 }, hills: [{ amp: 8, size: 45, from: 24, to: 110, lift: .1 }], mounts: [{ amp: 120, size: 300, from: 170, to: 520, sharp: 1.3, gap: .5, turn: 14, wide: [.04, .4] }],
    stream: { lava: 1, wide: 5.5, bank: 2.6, level: -9.4, deep: 1.6, pts: [[-78, 160], [-36, 66], [-9, 52], [14, 64], [27, 110], [12, 170], [15, 320]] }, bare: { size: 9, lift: -.05 }, cover: { rock: [.5, .85] },
    near: { trees: [], rocks: [['rocks', 30, 6.8, .7], ['crag', -45, 8.5, .9], ['spires', 26, 24, 1.5], ['arch', -19, 44, 2.8], ['cliff', 66, 18, 1.3], ['spires', -70, 20, 1.4], ['crag', 150, 13, 1.2], ['spires', 33, 60, 3]], herbs: [], low: 0 }, tufts: { n: 260, flowers: [], share: 0 } },
  { id: 'moonwood', sky: 'night',
    fall: { deep: 11, from: 5.5, to: 110 }, hills: [{ amp: 14, size: 60, from: 30, to: 140, lift: .15 }], mounts: [{ amp: 120, size: 320, from: 230, to: 600, sharp: 1.25, gap: .6, wide: [.05, .4] }],
    path: { wide: 1.2, pts: [[182, 60], [188, 20], [160, 7], [80, 4.4], [32, 9], [8, 24], [350, 50], [3, 95]] }, stream: { wide: 10, level: -12.2, deep: 2, pts: [[-88, 230], [-44, 104], [-6, 90], [34, 108], [66, 230]] }, cover: { rock: [.6, 1] },
    near: { trees: [['willow', -31, 16, 8], ['pine', 29, 14, 10], ['spruce', 40, 12, 9], ['pine', 21, 28, 11], ['spruce', -20, 34, 11], ['pine', -75, 13, 10], ['spruce', 82, 13, 10], ['pine', 135, 14, 10], ['spruce', -130, 14, 10]], rocks: [['rocks', -33, 6.8, .65], ['stones', 15, 20, 1], ['crag', 55, 9.5, .9], ['crag', -100, 11, 1]], herbs: ['fern'], low: 40 },
    woods: { keys: ['pine', 'spruce'], n: 5200, size: 60, lift: .14, tall: [9, 16], top: 120, from: 26 }, tufts: { n: 7500, flowers: ['#9fd8ff'], share: .06 } },
  { id: 'crystals', sky: 'night', tint: [.80, .86, .95], glow: 1,
    fall: { deep: 11, from: 5.5, to: 110 }, hills: [{ amp: 10, size: 50, from: 26, to: 120, lift: .15 }], mounts: [{ amp: 129, size: 260, from: 190, to: 540, sharp: 1.4, gap: .5, turn: -10, wide: [.04, .4] }],
    path: { wide: 1.2, pts: [[182, 60], [188, 20], [160, 7], [80, 4.4], [30, 9], [6, 24], [350, 50], [3, 95]] }, stream: { wide: 9, level: -12.6, deep: 2, pts: [[-88, 230], [-44, 104], [-6, 84], [34, 100], [66, 230]] }, cover: { rock: [.55, .95] },
    near: { trees: [['blossom', -30, 15, 7], ['willow', 33, 17, 8], ['blossom', 24, 30, 8], ['willow', -60, 15, 8], ['blossom', 100, 14, 7], ['willow', -125, 15, 8]], rocks: [['gems', 27, 9.5, 1], ['gems2', -32, 7.2, .7], ['gems', -17, 32, 2.2], ['arch', 13, 48, 2.8], ['gems2', 62, 10, 1], ['rocks', -80, 9, .8], ['gems', 150, 13, 1.2]], herbs: ['lavender'], low: 34 },
    woods: { keys: ['willow', 'blossom'], n: 1600, size: 55, lift: -.04, tall: [7, 12], top: 100 }, tufts: { n: 7500, flowers: ['#8fe0d8', '#f0a8d8'], share: .16 } },
];
export const byId = Object.fromEntries(WORLDS.map(w => [w.id, w]));
// another seed is another landscape, not only other noise: mirrored or not, its hills, mountains and water moved about
export function vary(W, seed) {
  if (!seed) return W; const r = rng(W.id + '~' + seed), m = r.chance(.5) ? -1 : 1, a = v => v * m, near = (v, d) => v * r.range(1 - d, 1 + d), pts = (L, k) => L.map(([x, d]) => [a(x) + r.range(-k, k), d]);
  const V = { ...W }; if (W.hills) V.hills = W.hills.map(h => ({ ...h, amp: near(h.amp, .3), size: near(h.size, .2) })); if (W.mounts) V.mounts = W.mounts.map(h => ({ ...h, amp: near(h.amp, .22), size: near(h.size, .15), turn: a(h.turn || 0) + r.range(-12, 12) }));
  if (W.path) V.path = { ...W.path, pts: pts(W.path.pts, 5) }; if (W.stream) V.stream = { ...W.stream, pts: pts(W.stream.pts, 4) }; if (W.mesas) V.mesas = W.mesas.map(h => ({ ...h, at: [a(h.at[0]) + r.range(-9, 9), near(h.at[1], .12)], r: near(h.r, .2), h: near(h.h, .25) }));
  if (W.sea) V.sea = { ...W.sea, turn: a(W.sea.turn || 0) + r.range(-10, 10), islands: W.sea.islands.map(h => ({ ...h, at: [a(h.at[0]) + r.range(-8, 8), h.at[1]], r: near(h.r, .2), h: near(h.h, .25) })) };
  if (W.near) V.near = { ...W.near, trees: W.near.trees.map(([k, x, d, t]) => [k, a(x) + r.range(-9, 9), near(d, .15), near(t, .15)]), rocks: W.near.rocks.map(([k, x, d, t]) => [k, a(x) + r.range(-9, 9), near(d, .1), near(t, .2)]) }; return V;
}
