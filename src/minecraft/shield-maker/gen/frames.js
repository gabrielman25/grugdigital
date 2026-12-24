// The frame round the emblem: the shape of its opening, the pattern that runs along it, its corners and its middles; and what lies on the field: straps and the plate under the emblem.
// The game always draws the whole 12 x 22 plate, see-through pixels too, so a shield's outline stays a rectangle. Its shape is the shape of this opening.
import { RUNES } from './brush.js'; import { hash } from './brush.js';
const mod = (a, b) => ((a % b) + b) % b, F = Math.floor, W = 24, H = 44;
/* m: the frame's width in units. back: { in(x, y), cy: where an emblem sits best, box: [width, height] it may fill there } */
const O = (name, cy, make) => ({ name, cy, make });
export const OPENINGS = {
  square: O('Square', 22, (h, m) => (a, y) => a < h && y > m && y < H - m),
  arched: O('Arched', 23, (h, m) => (a, y) => a < h && y < H - m && (y > m + h * .8 || (a / h) ** 2 + ((m + h * .8 - y) / (h * .8)) ** 2 < 1)),
  heater: O('Heater', 19, (h, m) => (a, y) => y > m && y < H - m && a < h * (y < 23 ? 1 : Math.max(0, 1 - ((y - 23) / (H - m - 22.6)) ** 1.9))),
  pointed: O('Pointed arch', 25, (h, m) => (a, y) => y < H - m && a < h && (y > m + 12 || a < h * (1 - ((m + 12 - y) / 12.4) ** 1.7))),
  kite: O('Kite', 16, (h, m) => (a, y) => { const c = m + h * .85; return y < c ? (a / h) ** 2 + ((c - y) / (h * .85)) ** 2 < 1 : y < H - m && a < h * (1 - ((y - c) / (H - m - c + .4)) ** 1.45); }),
  oval: O('Oval', 22, (h, m) => (a, y) => (a / h) ** 2 + ((y - 22) / (22 - m)) ** 2 < 1),
  round: O('Round', 22, (h, m) => (a, y) => Math.hypot(a, y - 22) < h + .2),
  clipped: O('Clipped corners', 22, (h, m) => (a, y) => a < h && y > m && y < H - m && a + Math.abs(y - 22) < h + 22 - m - 5),
  hexagon: O('Six sides', 22, (h, m) => (a, y) => a < h && Math.abs(y - 22) < 22.2 - m - a * .72),
  ticket: O('Hollow corners', 22, (h, m) => (a, y) => a < h && y > m && y < H - m && Math.hypot(h - a, 22 - m - Math.abs(y - 22)) > 5.4),
  waist: O('Narrow waist', 22, (h, m) => (a, y) => y > m && y < H - m && a < h - 2.4 * Math.max(0, Math.cos((Math.abs(y - 22) - 11) * .26)) * (Math.abs(y - 22) > 5 ? 1 : 0)),
  crest: O('Crest', 20, (h, m) => (a, y) => y < H - m && a < h * (y < 25 ? 1 : Math.max(0, 1 - ((y - 25) / (H - m - 24.6)) ** 2.2)) && y > m + 3.4 * Math.sin(Math.min(1, a / h) * Math.PI) ** 2 - .1),
  windows: O('Two windows', 16, (h, m) => (a, y) => a < h && y > m && y < H - m && !(y > 29 && y < 33)),
  none: O('No frame', 22, () => () => true),
  bay: O('Rounded', 22, (h, m) => (a, y) => { const q = 6, x = Math.max(0, a - (h - q)), z = Math.max(0, Math.abs(y - 22) - (22 - m - q)); return Math.hypot(x, z) < q; })
};
export const opening = (id, m) => { const o = OPENINGS[id], f = o.make(12 - m, m); return { cy: o.cy, in: (x, y) => f(Math.abs(x - 12), y) }; };
/* a place on the band: e from the outer edge, p along the side, measured from its middle so both halves match */
let along = null;
/* f(x, y) => { e, p, q, side } makes the patterns run along another outline (a model's); null goes back to the rectangle */
export const follow = f => { along = f; };
const band = (x, y) => { if (along) return along(x, y); const a = Math.min(x, W - x), b = Math.min(y, H - y); return a < b ? { e: a, p: Math.abs(y - 22), q: y, side: 1 } : { e: b, p: Math.abs(x - 12), q: x, side: 0 }; };
/* The patterns: (b: width of the band, d) => { on(x, y), tone(x, y, u, v), rim, drop, own: painted in the frame's own color } */
export const PROFILES = {
  plain: { name: 'Plain' },
  rim: { name: 'Metal rim', make: () => ({ on: (x, y) => band(x, y).e < 1, tone: () => 3.4, rim: .8 }) },
  double: { name: 'Two lines', make: b => ({ on: (x, y) => { const { e } = band(x, y); return e < 1 || (e >= b - 1 && e < b && x > b - 1 && y > b - 1 && x < W - b + 1 && y < H - b + 1); }, tone: () => 3.6, rim: .6 }) },
  rope: { name: 'Rope', make: (b, d) => ({ on: (x, y) => band(x, y).e < Math.min(b, 2), tone: (x, y) => { const { e, q } = band(x, y); return [5, 4, 2.6, .8][F(mod(q + e, 4))] - (e > 1 ? .6 : 0); }, rim: 0, drop: 1 }) },
  braid: { name: 'Braid', make: b => ({ on: (x, y) => band(x, y).e < Math.min(b, 3), tone: (x, y) => { const { e, q } = band(x, y), k = mod(q, 6), c = Math.min(b, 3) / 2, z = Math.abs(e - c), up = k < 3 ? k - e : e - (k - 3); return Math.abs(up) < 1 ? 5 : z > c - 1 && Math.abs(up) > 1.8 ? .6 : 2.8; }, rim: 0 }) },
  beads: { name: 'Beads', make: b => ({ on: (x, y) => { const { e, q, side } = band(x, y), n = side ? 44 : 24, k = mod(q - n / 2 + 2, 4) - 2, c = Math.max(1, F((b - 2) / 2) + 1); return Math.hypot(k, e - c) < 1.02; }, tone: () => 4, rim: .8, drop: 1.2 }) },
  rivets: { name: 'Rivets', make: b => ({ on: (x, y) => { const { e, p, side } = band(x, y), s = side ? 9 : 8, k = mod(p, s), z = Math.min(k, s - k), c = Math.max(1, F((b - 2) / 2) + 1); return Math.hypot(e - c, z) < 1.02; }, tone: () => 4.4, rim: .8, drop: 1.4 }) },
  teeth: { name: 'Teeth', make: b => ({ on: (x, y) => { const { e, p } = band(x, y); return e < b && mod(p + 1, 4) < 2; }, tone: () => 3.4, rim: .9 }) },
  spikes: { name: 'Spikes', make: b => ({ on: (x, y) => { const { e, p } = band(x, y), k = Math.abs(mod(p, 6) - 3) / 3; return e < .4 + b * k * 1.02; }, tone: (x, y) => 3.6, rim: 1 }) },
  waves: { name: 'Wave line', make: b => ({ on: (x, y) => { const { e, p } = band(x, y); return Math.abs(e - b / 2 - Math.cos(p * Math.PI / 3) * (b / 2 - .7)) < .85 && e < b; }, tone: () => 4, rim: .5, drop: 1.2 }) },
  chain: { name: 'Chain', make: b => ({ on: (x, y) => { const { e, p } = band(x, y), k = mod(p, 6), c = Math.min(b, 3) / 2; return k < 4 ? Math.abs(e - c) < c && !(k > 1 && k < 3 && Math.abs(e - c) < .5) : Math.abs(e - c) < .5; }, tone: (x, y) => mod(band(x, y).p, 6) < 4 ? 3.8 : 2.4, rim: .9, drop: 1 }) },
  checks: { name: 'Checked', make: b => ({ on: (x, y) => { const { e, p } = band(x, y); return e < b && mod(F(p / 2) + F(e / 2), 2) < 1; }, tone: () => 3.4, rim: 0, drop: 0 }) },
  binding: { name: 'Bindings', make: (b, d) => ({ on: (x, y) => { const { e, p, side } = band(x, y); return e < b + .01 && (side ? mod(p + 1.5 - 9, 9) < 3 && p < 19 && p > 4 : p < 1.5); }, tone: (x, y) => { const { p, side } = band(x, y); return side ? 3 + (mod(y, 1.5) < .75 ? .9 : -.7) : 3 + (mod(x, 1.5) < .75 ? .9 : -.7); }, rim: .7, drop: 1.2 }) },
  runes: { name: 'Runes', make: (b, d, s) => { const G = i => RUNES[F(hash(i, 3, s) * RUNES.length)][d], x0 = Math.max(0, (b - 3) / 2) | 0, on = (x, y) => { const left = x < 12, a = F((left ? x : x - (W - b)) * d) - x0 * d - (b > 3 && !left ? 0 : 0), k = F((y - 4.5) / 7), r = F((y - 4.5 - k * 7) * d); return k >= 0 && k < 5 && a >= 0 && r >= 0 && a < 3 * d && r < 5 * d && G(k * 2 + (left ? 0 : 1))[r]?.[a] === '#'; }; return { on, tone: () => 4.6, rim: 0, drop: 0, bed: true, light: true }; } },
  guard: { name: 'Rubber guard', dark: true, make: () => ({ on: (x, y) => band(x, y).e < 2, tone: (x, y) => { const { e, q } = band(x, y); return mod(q, 5) < 1 ? 1.2 : e < 1 ? 4 : 2.6; }, rim: .5, drop: 1.2 }) },
  barbed: { name: 'Barbed wire', make: (b, d) => ({ on: (x, y) => { const { e, q } = band(x, y), c = 2, k = mod(q, 8) - 4, z = Math.abs(e - c); return z < (d > 1 ? .5 : .51) && e > 1 || (Math.abs(k) < 2 && z < 2 && Math.abs(z - Math.abs(k)) < (d > 1 ? .5 : .1)); }, tone: (x, y) => { const { e, q } = band(x, y); return Math.abs(e - 2) > .6 ? 5.4 : d > 1 && mod(q, 2) < 1 ? 2.8 : 4.2; }, rim: 0, drop: 1.4, near: .3 }) },
  lashed: { name: 'Lashed', rope: true, make: () => ({ on: (x, y) => { const { e, q, p } = band(x, y); return p < 20 && e < 3 && mod(q + e * .5, 8) < 3; }, tone: (x, y) => { const { q, e } = band(x, y); return mod(q + e * .5, 1.5) < .75 ? 4.8 : 3; }, rim: .6, drop: 1.4, near: .5 }) }
};
// corners: a, b count from the nearest corner. w: the frame's width
const seal = f => (x, y) => f(Math.min(x, W - x), Math.min(y, H - y));
export const CORNERS = {
  none: { name: 'None' }, brackets: { name: 'Brackets', on: w => seal((a, b) => a < 8 && b < 8 && (a < Math.max(2, w - 1) || b < Math.max(2, w - 1))) }, blocks: { name: 'Blocks', on: w => seal((a, b) => a < Math.max(4, w + 1) && b < Math.max(4, w + 1)) }, slants: { name: 'Slants', on: w => seal((a, b) => a + b < 6.6 + w * .4) }, knobs: { name: 'Knobs', on: w => seal((a, b) => Math.hypot(a - 2.5, b - 2.5) < 2.7) }, fans: { name: 'Fans', on: () => seal((a, b) => Math.hypot(a, b) < 6.6), tone: (a, b) => Math.hypot(a, b) > 4.4 && Math.hypot(a, b) < 5.5 ? 1.6 : 0 }, claws: { name: 'Claws', on: () => seal((a, b) => a < 8.5 && b < 8.5 && Math.hypot(a - 8.5, b - 8.5) > 7.6) }, steps: { name: 'Steps', on: () => seal((a, b) => F(a / 2) + F(b / 2) < 3) }, tips: { name: 'Tips', on: () => seal((a, b) => (a < 2.2 - (b - 2) * .26 && b < 10) || (b < 2.2 - (a - 2) * .26 && a < 10)) }
};
export const MIDDLES = {
  none: { name: 'None' }, studs: { name: 'Studs', on: (x, y) => Math.hypot(Math.abs(x - 12), Math.min(y, H - y) - 1.9) < 2 || Math.hypot(Math.min(x, W - x) - 1.9, y - 22) < 2 }, plates: { name: 'Plates', on: (x, y) => (Math.abs(x - 12) < 3 && Math.min(y, H - y) < 4) || (Math.min(x, W - x) < 3 && Math.abs(y - 22) < 4) }, points: { name: 'Points', on: (x, y) => { const a = Math.abs(x - 12), b = Math.min(y, H - y), c = Math.min(x, W - x), e = Math.abs(y - 22); return a < 3.6 - b * .55 || e < 3.6 - c * .75; } }, crown: { name: 'Top jewel', on: (x, y) => y < 6 && Math.abs(x - 12) < 5 - Math.max(0, y - 2) * .9 }, keystones: { name: 'Keystones', on: (x, y) => { const a = Math.abs(x - 12), b = Math.min(y, H - y); return b < 5 && a < 3.5 - b * .3; } }
};
export const STRAPS = {
  none: { name: 'None' }, one: { name: 'One across', on: (x, y, c) => Math.abs(y - c) < 2 }, two: { name: 'Two across', on: (x, y) => Math.abs(y - 11) < 1.5 || Math.abs(y - 33) < 1.5 }, three: { name: 'Three across', on: (x, y) => Math.min(Math.abs(y - 10), Math.abs(y - 22), Math.abs(y - 34)) < 1.5 }, spine: { name: 'Down the middle', on: x => Math.abs(x - 12) < 2 }, rails: { name: 'Two down', on: x => Math.abs(Math.abs(x - 12) - 5.5) < 1 }, sash: { name: 'Slanted', on: (x, y) => Math.abs((y - 22) * .62 - (x - 12)) < 2 }, chevron: { name: 'Bent', on: (x, y, c) => Math.abs(y - c - 9 + Math.abs(x - 12) * .8) < 1.8 }
};
/* plates under the emblem. x, y from its middle, r: how large the emblem is */
export const BOSSES = {
  none: { name: 'None' }, disc: { name: 'Disc', r: 1.32, on: (x, y, r) => Math.hypot(x, y) < r }, ring: { name: 'Ringed disc', r: 1.42, ring: true, on: (x, y, r) => Math.hypot(x, y) < r }, diamond: { name: 'Diamond', r: 1.75, on: (x, y, r) => Math.abs(x) + Math.abs(y) < r }, square: { name: 'Square', r: 1.2, on: (x, y, r) => Math.max(Math.abs(x), Math.abs(y)) < r }, eight: { name: 'Eight sides', r: 1.3, on: (x, y, r) => Math.max(Math.abs(x), Math.abs(y), (Math.abs(x) + Math.abs(y)) * .72) < r }, shield: { name: 'Small shield', r: 1.35, on: (x, y, r) => y > -r && y < r * 1.25 && Math.abs(x) < r * (y < 0 ? 1 : Math.max(0, 1 - (y / r / 1.28) ** 1.9)) }, sunburst: { name: 'Sunburst', r: 1.6, on: (x, y, r) => Math.hypot(x, y) < r * (.86 + .15 * Math.cos(Math.atan2(y, x) * 12)) }, banner: { name: 'Banner', on: (x, y, r) => Math.abs(x) < Math.max(5, r + 1) && y < r * 1.5 + 5 - Math.abs(x) * .9 }, ribbon: { name: 'Ribbon', on: (x, y, r) => Math.abs(y) < r + 1.5 }
};
