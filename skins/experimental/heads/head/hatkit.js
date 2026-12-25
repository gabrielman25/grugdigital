// What hats are made of: fabrics, crowns, brims, bands, patterns and emblems. A hat is drawn once, for 16x (128 x 128), on a sheet of its
// own (Sheet). From there it goes on the head as it is, or is made smaller for 8x: each 2 x 2 becomes the thing most of it is, small stitches
// go, and fabric and pattern are painted again in 8x's own pixels.
//
// What a skin can do. The raised layer stands half a unit (one 16x pixel) off the head, all round. So a hat with a brim has its crown on the
// head itself and only the brim raised: that is the most a brim can stick out. Ears, horns and pompoms are drawn on the raised top and sides.
import { Skin, Pane, hash, noise } from '../core.js'; import { dist } from './hair.js'; import { BADGES } from '../prints.js';
const mod = (a, n) => ((a % n) + n) % n;

// ---- fabrics: tone of one pixel, 16x (2) and 8x (1). x runs round the head, y down
const grid = (rows, x, y) => { const r = rows[mod(y, rows.length)], c = r[mod(x, r.length)]; return c === '+' ? 1 : c === '#' ? 2 : c === '-' ? -1 : c === '=' ? -2 : 0; };
export const FABRICS = {
  flat: { 2: () => 0, 1: () => 0 },
  felt: { 2: (x, y) => { const v = hash(x >> 1, y >> 1, 5); return v > .84 ? 1 : v < .13 ? -1 : 0; }, 1: (x, y) => hash(x, y, 5) > .86 ? 1 : 0 },
  cotton: { 2: (x, y) => { const v = noise(x / 5.33, y / 3.2, 9, 12); return v > .68 ? 1 : v < .3 ? -1 : 0; }, 1: () => 0 },
  knit: { 2: (x, y) => grid(['-..-', '.--.', '+..+', '-..-', '.--.', '....'], x, y), 1: (x, y) => x % 2 ? -1 : 0 },
  chunky: { 2: (x, y) => grid(['.+.-', '+.--', '.-.+', '--+.'], x, y), 1: (x, y) => (x + y) % 2 ? -1 : 0 },
  rib: { 2: (x, y) => grid(['+.-='], x, 0), 1: (x, y) => x % 2 ? -1 : 0 },
  cable: { 2: (x, y) => grid(['=+..-+.=', '=.+-+..=', '=..+.-.=', '=.+..+-='], x, y), 1: (x, y) => x % 4 === 0 ? -2 : (x + y) % 2 ? 0 : -1 },
  denim: { 2: (x, y) => (x + y) % 4 === 0 ? 1 : (x + y) % 4 === 2 && hash(x, y, 8) > .6 ? -1 : 0, 1: (x, y) => (x + y) % 4 === 0 ? 1 : 0 },
  leather: { 2: (x, y) => { const v = noise(x / 6.4, y / 3, 21, 10); return v > .7 ? 1 : v < .24 ? -1 : 0; }, 1: (x, y) => hash(x >> 1, y, 21) > .8 ? 1 : 0 },
  straw: { 2: (x, y) => grid(['+.-.', '.+.-', '-.+.', '.-.+'].map(r => r), x + (y >> 1) * 2, y), 1: (x, y) => (x + y) % 2 ? 1 : 0 },
  fur: { 2: (x, y) => { const v = hash(x, y >> 1, 31), w = hash(x >> 1, y, 33); return v > .72 ? 1 : v < .2 ? -1 : w > .86 ? 1 : 0; }, 1: (x, y) => hash(x, y, 31) > .72 ? 1 : hash(x, y, 31) < .24 ? -1 : 0 },
  wool: { 2: (x, y) => grid(['.++.-.', '+..--.', '.--.++', '--.+..'], x + (y >> 2) * 3, y), 1: (x, y) => (x + y * 2) % 3 === 0 ? 1 : (x + y) % 4 === 1 ? -1 : 0 },
  metal: { 2: (x, y) => { const u = mod(x, 16); return (y === 0 ? 1 : 0) + (u > 1 && u < 5 ? 1 : u === 5 ? 0 : u > 12 ? -1 : 0) + (u === 2 && y > 0 && y < 6 ? 1 : 0); }, 1: (x, y) => mod(x, 8) === 1 ? 2 : mod(x, 8) === 7 ? -1 : 0 },
  satin: { 2: (x, y) => { const k = mod(x + y, 16); return k > 1 && k < 4 ? 2 : k === 1 || k === 4 ? 1 : k > 10 && k < 13 ? -1 : 0; }, 1: (x, y) => mod(x + y, 8) === 1 ? 2 : mod(x + y, 8) === 5 ? -1 : 0 },
  quilt: { 2: (x, y) => { const a = mod(x + y, 6), b = mod(x - y, 6); return a === 0 || b === 0 ? -1 : a === 3 && b === 3 ? 1 : 0; }, 1: (x, y) => (x + y) % 3 === 0 ? -1 : 0 },
  scale: { 2: (x, y) => grid(['.+..', '+..-', '.--.', '..+.', '.-+.', '-..-'].slice(0, 6), x, y), 1: (x, y) => (x + (y % 2)) % 2 ? -1 : 0 },
  wood: { 2: (x, y) => grid(['.....-..........', '--...-+.....----', '..---..+----....', '................', '+++....---...+++', '...++++...+++...'], x + (y >> 3) * 5, y), 1: (x, y) => y % 2 ? -1 : 0 },
  sequin: { 2: (x, y) => { const v = hash(x, y, 77); return (x + y) % 2 ? -1 : v > .7 ? 2 : v > .35 ? 1 : 0; }, 1: (x, y) => (x + y) % 2 ? -1 : hash(x, y, 77) > .5 ? 2 : 0 },
  plush: { 2: (x, y) => { const v = hash(x, y, 41); return v > .88 ? 1 : v < .1 ? -1 : 0; }, 1: () => 0 },
  mesh: { 2: (x, y) => (x + y) % 2 ? -2 : 0, 1: (x, y) => (x + y) % 2 ? -1 : 0 },
};
const FK = Object.keys(FABRICS);

// ---- patterns: 1 and 2 are the two pattern colours. Tiles for 16x and 8x; the ring is 64 (32) wide, so every width divides it
const tile = (a, b) => ({ 2: a, 1: b });
const T = {
  stripes: ['Striped', tile(['....', '....', '1111', '1111'], ['..', '11']), 'stripe stripes lines'],
  thin: ['Thin-striped', tile(['....', '....', '1111'], ['..', '11']), 'stripe stripes lines sailor'],
  tall: ['Candy-striped', tile(['....1111'], ['..11']), 'stripe stripes vertical circus candy'],
  pins: ['Pinstriped', tile(['...1'], ['...1']), 'stripe pinstripe'],
  two: ['Two-stripe', tile(['........', '11111111', '........', '22222222', '........', '........'], ['..', '11', '22']), 'stripe retro sport'],
  check: ['Checkered', tile(['11..', '11..', '..11', '..11'], ['1.', '.1']), 'checker check checks skate race'],
  gingham: ['Gingham', tile(['11~~', '11~~', '~~..', '~~..'], ['1~', '~.']), 'check checks picnic'],
  plaid: ['Plaid', tile(['111-..2.', '111-..2.', '111-..2.', '-1-1.-2-', '....  2.'.replace(/ /g, '.'), '22222222', '........'], ['1-2-', '-...', '2.2.']), 'tartan flannel check lumberjack'],
  tartan: ['Tartan', tile(['11-1....', '11-1....', '2-22222-', '11-1....', '-.-.....', '....-...'], ['11..', '2222', '1...']), 'plaid check scottish'],
  argyle: ['Argyle', tile(['...11...', '..1111..', '.111111.', '11111111', '.111111.', '..1111..', '...11...', '2......2'], ['.1..', '111.', '.1.2']), 'diamond diamonds golf'],
  dots: ['Dotted', tile(['.11.....', '.11.....', '........', '.....11.', '.....11.', '........'], ['1...', '..1.']), 'dot dots polka'],
  tiny: ['Tiny-dotted', tile(['1...', '....', '..1.', '....'], ['1...', '..1.']), 'dot dots polka'],
  confetti: ['Confetti', tile(['1....2..', '...2....', '......1.', '.2......', '....1...', '2......1'], ['1..2', '.2..', '...1']), 'party dots sprinkles'],
  stars: ['Starry', tile(['...1....', '..111..2', '...1....', '........', '.2.....1', '......11', '.......1'], ['1...', '..2.', '....']), 'star stars'],
  hearts: ['Heart', tile(['1.1.....', '111.....', '.1...2.2', '.....222', '......2.', '........'], ['1.1.', '.1..', '....']), 'heart hearts love'],
  flowers: ['Floral', tile(['.1......', '121...1.', '.1...121', '......1.', '..1.....', '.121....', '..1.....'], ['1...', '.2.1', '1...']), 'flower flowers daisy spring'],
  daisy: ['Daisy', tile(['.11.....', '1221....', '1221..1.', '.11.....', '.....11.', '..1.1221', '....1221', '.....11.'], ['11..', '12.1', '..11']), 'flower flowers spring retro'],
  cherry: ['Berry', tile(['..2.....', '.2.2....', '11.11...', '11.11..2', '......2.', '........', '.....11.'], ['.2..', '1.1.', '....']), 'cherry cherries fruit cute'],
  zigzag: ['Zigzag', tile(['1...1...', '.1.1.1.1', '..1...1.', '........', '2...2...', '.2.2.2.2', '..2...2.', '........'].map(r => r), ['1.1.', '.1.1', '....']), 'chevron wave'],
  chevron: ['Chevron', tile(['11....11', '.11..11.', '..1111..', '2..11..2', '22....22', '.22..22.', '..2222..', '1..22..1'], ['1..1', '.11.', '2..2', '.22.']), 'zigzag'],
  waves: ['Wavy', tile(['.11.....', '1..1....', '....1..1', '.....11.'], ['1...', '.1.1', '..1.']), 'wave waves sea'],
  scales: ['Scaled', tile(['1..1', '.11.', '....'].map(r => r), ['1.', '.1']), 'fish mermaid dragon'],
  bricks: ['Block', tile(['1111111.', '1111111.', '........', '111.1111', '111.1111', '........'], ['11..', '..11']), 'brick bricks blocks'],
  nordic: ['Snowflake', tile(['1.1.1.1.', '.1...1..', '...1....', '.1.1.1..', '..111...', '.1.1.1..', '...1....', '........'], ['1.1.', '....', '.1..']), 'nordic winter snow christmas sweater'],
  cross: ['Stitched', tile(['1..1....', '.11.....', '.11.....', '1..1....', '........'].map(r => r), ['1..1', '.1..']), 'x cross'],
  hounds: ['Houndstooth', tile(['11..11..', '111.111.', '.111.111', '1..11..1', '11..11..'].slice(0, 4), ['1.1.', '11..']), 'check checks classic'],
  bolts: ['Lightning', tile(['..1.....', '.11.....', '1111....', '..11..2.', '.11..22.', '.1..2222', '......22', '.....22.'], ['.1..', '1..2', '..2.']), 'bolt thunder electric'],
  bats: ['Leafy', tile(['..11....', '.111....', '111.....', '1....22.', '....222.', '...222..', '...2....', '........'], ['.1..', '1..2', '..2.']), 'leaf leaves nature autumn'],
};
const P = { };
for (const k in T) P[k] = { name: T[k][0], words: T[k][2], at: (x, y, S) => { const r = T[k][1][S], q = r[mod(y, r.length)]; return q[mod(x, q.length)]; } };
const proc = (k, name, words, at) => P[k] = { name, words, at };
proc('halves', 'Two-tone', 'half split two tone', (x, y, S) => mod(x - 24 * S / 1 + 0, 32 * S) < 16 * S ? '1' : '.');
proc('panels', 'Panel', 'panels circus parasol', (x, y, S) => mod(x + 4 * S, 16 * S) < 8 * S ? '1' : '.');
proc('fade', 'Ombre', 'gradient fade ombre dip', (x, y, S) => { const v = y / S - 1.6 + (S === 2 ? ((x + y) % 2) * .7 : 0); return y < 0 ? '.' : v > 1.2 ? '2' : v > 0 ? '1' : '.'; });
proc('camo', 'Camo', 'camouflage army hunter', (x, y, S, n) => { const a = noise(x / S / 2.67, (y + 40) / S / 1.7, n, 12), b = noise(x / S / 2.67 + 4, (y + 40) / S / 1.7 + 7, n + 9, 12); return b > .62 ? '2' : a > .52 ? '1' : '.'; });
proc('cow', 'Cow', 'cow spots farm patches', (x, y, S, n) => noise(x / S / 3.2, (y + 40) / S / 2.1, n, 10) > .56 ? '1' : '.');
proc('leopard', 'Leopard', 'leopard cheetah spots animal', (x, y, S, n) => { if (S === 1) return hash(x, y, n) > .72 ? '1' : hash(x, y, n) < .16 ? '2' : '.'; const c = mod(x + (mod(y >> 2, 2) * 3), 64) >> 0, i = (c / 6 | 0), v = mod(y, 4), u = c % 6, h = hash(i, y >> 2, n), F = h > .6 ? ['.11.', '1221', '1.2.', '.1..'] : h > .3 ? ['11..', '121.', '.21.', '....'] : ['.11.', '.21.', '....', '1...']; return F[v][u] || '.'; });
proc('tiger', 'Tiger', 'tiger zebra stripes animal', (x, y, S, n) => { const k = S === 1 ? 4 : 8, u = mod(x, k), e = Math.min(u, k - 1 - u), v = mod(y + (mod(x / k | 0, 2) * k / 4), k / 2); return S === 1 ? (v === 0 && e < 1 + (hash(x >> 2, y >> 1, n) > .5) ? '1' : '.') : (v === (e < 2 ? 1 : 2) && e < 3 + (hash(x >> 3, y >> 2, n) > .5) || v === 1 && e < 2) ? '1' : '.'; });
proc('tiedye', 'Tie-dye', 'tie dye swirl hippie rainbow', (x, y, S, n) => { let dx = Math.abs(x + .5 - 24 * S); dx = Math.min(dx, 64 * S / 2 - dx); const Y = (y + .5) / S - 1.5, X = dx / S, a = Math.atan2(Y, X + .01), d = Math.hypot(X, Y) + Math.sin(a * 4 + X * .8) * .55; return '.12'[mod(Math.floor(d / 1.35), 3)]; });
proc('galaxy', 'Galaxy', 'space stars nebula cosmic', (x, y, S, n) => { const h = hash(x, y + 50, n + 4), a = noise(x / S / 3.2, (y + 40) / S / 2.2, n, 10); return h > (S === 1 ? .93 : .95) ? 'w' : a > .64 ? '2' : a > .46 ? '1' : '.'; });
proc('splat', 'Splatter', 'paint splash drip art', (x, y, S, n) => { const a = noise(x / S / 1.6, (y + 40) / S / 1.3, n, 20), b = noise(x / S / 1.6 + 5, (y + 40) / S / 1.3 + 3, n + 8, 20); return a > .72 ? '1' : b > .74 ? '2' : '.'; });
proc('pixel', 'Pixel', 'pixels digital block fade', (x, y, S, n) => { const h = hash(x >> (S - 1), (y + 64) >> (S - 1), n); return h > .74 ? '1' : h < .16 ? '2' : '.'; });
proc('drip', 'Drippy', 'drip slime paint', (x, y, S, n) => { const h = hash(mod(x, 32 * S) >> (S - 1), 5, n); return y < 0 || y < S * (.5 + h * 2.6) ? '1' : '.'; });
proc('flame', 'Flame', 'fire flames hot', (x, y, S) => { const k = 4 * S, u = mod(x, k), A = S === 1 ? [1, 3, 2, 1] : [2, 3, 5, 6, 4, 3, 1, 1], I = S === 1 ? [0, 2, 1, 0] : [0, 1, 3, 4, 2, 1, 0, 0], q = 3 * S - 1 - y; return y < 0 ? '.' : q < I[u] ? '2' : q < A[u] ? '1' : '.'; });
proc('sunset', 'Sunset', 'retro sunset stripes gradient', (x, y, S) => y < S * .5 ? '.' : y < S * 1.75 ? '1' : '2');
export const PATTERNS = P;
export const pat = { cloth: ['stripes', 'thin', 'tall', 'two', 'check', 'gingham', 'plaid', 'tartan', 'argyle', 'dots', 'tiny', 'confetti', 'stars', 'hearts', 'flowers', 'daisy', 'cherry', 'zigzag', 'chevron', 'waves', 'bricks', 'hounds', 'bolts', 'bats', 'halves', 'panels', 'fade', 'camo', 'cow', 'leopard', 'tiger', 'tiedye', 'galaxy', 'splat', 'pixel', 'drip', 'flame', 'sunset'],
  knit: ['stripes', 'thin', 'two', 'check', 'argyle', 'dots', 'nordic', 'zigzag', 'chevron', 'hearts', 'stars', 'halves', 'fade', 'tartan', 'leopard', 'tiedye', 'pixel', 'cross'],
  smart: ['pins', 'thin', 'plaid', 'tartan', 'hounds', 'gingham', 'argyle', 'tiny', 'check'],
  hard: ['stripes', 'check', 'flame', 'stars', 'bolts', 'camo', 'halves', 'splat', 'galaxy', 'drip', 'tiger', 'leopard', 'chevron', 'two', 'fade', 'sunset'],
  magic: ['stars', 'galaxy', 'fade', 'tiny', 'halves', 'panels', 'scales', 'waves', 'bolts', 'confetti'],
  soft: ['dots', 'tiny', 'hearts', 'stars', 'flowers', 'daisy', 'stripes', 'gingham', 'fade', 'cherry', 'confetti', 'leopard'] };

export const allowed = hat => !hat.pats ? [] : Array.isArray(hat.pats) ? hat.pats : pat[hat.pats] || [];

// ---- the sheet a hat is drawn on: a 16x skin that also remembers shadows on what is below and what was cleared
class Sheet extends Skin {
  constructor(s) { super(2, s.slim); this.names = s.names; this.ramps = s.ramps; const n = this.W * this.W; this.d = new Int8Array(n); this.gone = new Uint8Array(n); this.fab = new Uint8Array(n); this.solid = new Uint8Array(n); this.fabric = 0; this.plain = 0; }
  put(i, m, t) { super.put(i, m, t); this.gone[i] = 0; this.fab[i] = this.fabric; this.solid[i] = this.plain; }
  add(i, d) { if (this.m[i]) super.add(i, d); else this.d[i] += d; }
  wipe(i) { this.m[i] = 0; this.t[i] = 0; this.gone[i] = 1; }
}
const lim = t => Math.max(-3, Math.min(2, t));

// letters of the drawings. Small: the colour as it is, capital: lighter
export const INK = { h: ['hat', 0], H: ['hat', 1], '*': ['hat', 2], n: ['hat', -1], N: ['hat', -2], b: ['hat2', 0], B: ['hat2', 1], d: ['hat2', -1], D: ['hat2', -2], c: ['hat3', 0], C: ['hat3', 1], e: ['hat3', -1], E: ['hat3', -2],
  k: ['night', 0], K: ['night', 1], w: ['white', 0], W: ['white', -1], u: ['white', -2], p: ['pink', 0], P: ['pink', 1], q: ['pink', -1], g: ['gold', 0], G: ['gold', 1], j: ['gold', -1], J: ['gold', -2], s: ['steel', 0], S: ['steel', 1], t: ['steel', -1], T: ['steel', -2], l: ['leaf', 0], L: ['leaf', 1], m: ['leaf', -1], M: ['leaf', -2],
  r: ['ruby', 0], R: ['ruby', 1], v: ['ruby', -1], o: ['horn', 0], O: ['horn', 1], y: ['horn', -1], Y: ['horn', -2], a: ['amber', 0], A: ['amber', 1], z: ['amber', -1], i: ['sea', 0], I: ['sea', 1], f: ['wood', 0], F: ['wood', 1], '1': ['gem', 0], '2': ['gem', 2], '3': ['gem', -1] };
export const HATMATS = { night: '#2b2932', pink: '#f4a3b8', steel: '#b7c0cc', ruby: '#cf3440', amber: '#f59a1f', sea: '#4fc0e8', wood: '#8b5b35' };

export class Kit {
  constructor(s, H) { this.s = new Sheet(s); this.H = H; this.small = s.S === 1; const h = this.h = this.s.box('head'), o = this.o = this.s.box('head', 1);
    // the wearer's left side, turned round so both sides are drawn alike: x 0 at the back of the head, 15 at the face
    const turn = p => new Pane(this.s, 16, 16, (x, y) => p.at(15 - x, y)); this.side = [o.R, turn(o.L)]; this.sideH = [h.R, turn(h.L)]; }
  // length round the head: a number, or [[place, rows]...], or f(place, side, x)
  len(l) { if (typeof l === 'number') return () => l; if (typeof l === 'function') return l; return d => { let a = l[0]; for (const b of l) { if (d <= b[0]) { const k = b[0] === a[0] ? 0 : (d - a[0]) / (b[0] - a[0]); return Math.round(a[1] + (b[1] - a[1]) * k); } a = b; } return a[1]; }; }
  each(f) { for (let x = 0; x < 64; x++) { const [d, q] = dist(x, 2); f(x, d, q); } return this; }
  // f() with a fabric, so 8x can weave it in its own pixels
  of(fabric, f) { const w = this.s.fabric; this.s.fabric = FK.indexOf(fabric); f(FABRICS[fabric][2]); this.s.fabric = w; return this; }
  // f() with cloth that never takes the pattern
  still(f) { this.s.plain = 1; f(); this.s.plain = 0; return this; }
  // the part that sits on the head. raised: on the raised layer (puffy), else on the head itself (tight, for hats with a brim)
  crown({ len = 6, m = 'hat', fab = 'felt', raised = true, top = true, light = 1, topLight = 1, from = 0 } = {}) {
    const L = this.len(len), p = raised ? this.o : this.h, q = raised ? this.h : this.o;
    this.of(fab, tex => { this.each((x, d, sd) => { const l = L(d, sd, x); for (let y = from; y < l; y++) { p.ring.set(x, y, m, lim(tex(x, y) + (light && y === 0 ? 1 : 0) - (light && y === l - 1 && l > 3 ? 1 : 0))); if (raised) this.under(x, y, m); else this.wipe(q.ring, x, y); } if (l < 16) this.h.ring.tone(x, l, -1); });
      if (top) for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { p.T.set(x, y, m, lim(tex(x + 16, y + 48) + (topLight && (x === 0 || y === 0 || x === 15 || y === 15) ? 0 : 0))); if (raised) { this.s.fabric = 0; this.h.T.set(x, y, m, -2); this.s.fabric = FK.indexOf(fab); } else this.wipe(this.o.T, x, y); } });
    return this;
  }
  under(x, y, m, t = -2) { const f = this.s.fabric; this.s.fabric = 0; this.h.ring.set(x, y, m, t); this.s.fabric = f; }
  wipe(p, x, y) { const i = p.at(x, y); if (i >= 0) this.s.wipe(i); return this; }
  // a raised brim: light upper edge, dark underside and a shadow on the face. dip: how much lower or higher it hangs at a place
  brim(y, { h = 2, m = 'hat', dip = () => 0, from = 0, to = 99, fab = 'flat', edge = null, shade = -2 } = {}) {
    this.of(fab, tex => this.each((x, d, sd) => { if (d < from || d > to) return; const Y = y + Math.round(dip(d, sd)); for (let j = 0; j < h; j++) { const last = j === h - 1; this.o.ring.set(x, Y + j, last && edge ? edge : m, lim(tex(x, j) + (j === 0 ? 1 : last ? (edge ? 0 : -2) : 0))); this.under(x, Y + j, m, -3); } this.h.ring.tone(x, Y + h, shade); this.h.ring.tone(x, Y + h + 1, -1); })); return this;
  }
  // a band round the hat; t: tones from its first row to its last
  band(y, t, m = 'hat2', { raised = false, dip = () => 0, fab } = {}) { const p = raised ? this.o : this.h; this.of(fab || 'flat', tex => this.each((x, d, sd) => t.forEach((v, j) => { const Y = y + j + Math.round(dip(d, sd)); p.ring.set(x, Y, m, lim(v + tex(x, j))); if (raised) this.under(x, Y, m); }))); return this; }
  art(p, x, y, rows, extra) { const K = extra ? { ...INK, ...extra } : INK; rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.' || c === ' ') return; if (c === 'x') return this.wipe(p, x + i, y + j); if (c === '-') return p.tone(x + i, y + j, -1); if (c === '=') return p.tone(x + i, y + j, -2); if (c === '+') return p.tone(x + i, y + j, 1); const k = K[c]; if (k) p.set(x + i, y + j, ...k); })); return this; }
  front(x, y, rows, e) { return this.art(this.o.F, x, y, rows, e); }
  back(x, y, rows, e) { return this.art(this.o.B, x, y, rows, e); }
  top(x, y, rows, e) { return this.art(this.o.T, x, y, rows, e); }
  frontH(x, y, rows, e) { return this.art(this.h.F, x, y, rows, e); }
  topH(x, y, rows, e) { return this.art(this.h.T, x, y, rows, e); }
  sides(x, y, rows, e) { for (const p of this.side) this.art(p, x, y, rows, e); return this; }
  sidesH(x, y, rows, e) { for (const p of this.sideH) this.art(p, x, y, rows, e); return this; }
  // the top, by a rule: f(x, y, distance from the middle, angle) gives a tone change, or [material, tone]
  topBy(f, p = this.o.T) { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = f(x, y, Math.hypot(x - 7.5, y - 7.5), Math.atan2(y - 7.5, x - 7.5)); if (Array.isArray(v)) p.set(x, y, v[0], v[1]); else if (v) p.tone(x, y, v); } return this; }
  // seams from the middle of the top down to the edge, n panels. l: rows they run
  seams(n, l, p = this.h, t = -1) { const at = x => { const u = mod(x + .5 - 24 + 32 / n, 64 / n); return Math.abs(u - 32 / n) < .51; }; this.each(x => { if (at(x)) for (let y = 0; y < l; y++) p.ring.tone(x, y, t); }); return this.topBy((x, y, d, a) => d > 1.5 && Math.abs(Math.sin((a - Math.PI / 2) * n / 2)) < .62 / Math.max(1.6, d) * n / 3 ? t : 0, p.T); }
  // a drawing given for the left half (8 wide), mirrored to the right
  pair(p, y, rows, e, x = 0) { return this.art(p, x, y, rows.map(r => { r = r.padEnd(8 - x, '.').slice(0, 8 - x); return r + '.'.repeat(0) + [...r].reverse().join(''); }), e); }
  // the whole head inside a hood. puffy: on the raised layer, so it stands round the face. Else on the head itself, and what is drawn on it
  // (ears, eyes, spikes) stands out. open: the face hole, 'X' cloth, 'i' the dark inside
  hood({ m = 'hat', fab = 'plush', puffy = false, open = HOLE, inner = -3, back = m } = {}) {
    const { o, h } = this, p = puffy ? o : h, fill = (f, x, y, c, t) => { p[f].set(x, y, c, lim(t)); if (puffy) { const q = this.s.fabric; this.s.fabric = 0; h[f].set(x, y, c, -2); this.s.fabric = q; } else this.wipe(o[f], x, y); };
    this.of(fab, tex => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      for (const [f, X] of [['R', 0], ['L', 32], ['B', 48]]) fill(f, x, y, f === 'B' ? back : m, tex(X + x, y) + (y === 0 ? 1 : y > 14 ? -1 : 0)); fill('T', x, y, m, tex(x + 16, y + 48));
      const c = open[y][x]; if (c === 'X') { fill('F', x, y, m, tex(x + 16, y) + (y === 0 ? 1 : 0)); } else { this.wipe(o.F, x, y); if (c === 'i') { this.s.fabric = 0; h.F.set(x, y, m, inner); this.s.fabric = FK.indexOf(fab); } } } });
    h.D.fill(m, -3); return this;
  }
  badge(id, x, y, m = 'hat3', t = 0, p = this.o.F) { const r = BADGES[id]; if (!r) return this; if (this.small) { p.rect((x >> 1) * 2 - 2, y > 5 ? (y >> 1) * 2 : 2, 4, 2, m, t); return this; } const w = r.art[0].length, H = r.art.length; r.art.forEach((q, j) => [...q].forEach((c, i) => { if (c === 'X') p.set(x - (w >> 1) + i, y - (H >> 1) + j, m, t); })); return this; }
  done(s, H, hat) {
    const a = this.s, S = s.S, W = a.W, hatId = a.names.hat, kind = allowed(hat).includes(H.hatP) ? P[H.hatP] : null, seed = H.hatN || 1;
    const p1 = a.names.p1, p2 = a.names.p2, wh = a.names.white;
    // the pattern, on the ring of both layers and carried on over the top
    const paint = (sk, S2) => { if (!kind) return; for (const layer of [0, 1]) { const b = sk.box('head', layer); const one = (p, x, y, X, Y) => { const i = p.at(x, y); if (i < 0 || !sk.touched[i] || sk.m[i] !== hatId || sk.solid[i]) return; const c = kind.at(X, Y, S2, seed); if (c === '1') sk.m[i] = p1; else if (c === '~') { sk.m[i] = p1; sk.t[i] = 2; } else if (c === '2') sk.m[i] = p2; else if (c === 'w') { sk.m[i] = wh; sk.t[i] = 1; } else if (c === '-') sk.t[i] = lim(sk.t[i] + 1); }; for (let y = 0; y < 8 * S2; y++) { for (let x = 0; x < 32 * S2; x++) one(b.ring, x, y, x, y); for (let x = 0; x < 8 * S2; x++) one(b.T, x, y, x + 8 * S2, y - 8 * S2); } } };
    if (S === 2) { a.touched = a.m; paint(a, 2); for (let i = 0; i < W * W; i++) { if (a.m[i]) { s.m[i] = a.m[i]; s.t[i] = a.t[i]; } else if (a.gone[i]) { s.m[i] = 0; s.t[i] = 0; } else if (a.d[i] && s.m[i]) s.t[i] = lim(s.t[i] + a.d[i]); } return; }
    const w = s.W, touched = s.touched = new Uint8Array(w * w); s.solid = new Uint8Array(w * w);
    for (let Y = 0; Y < 16; Y++) for (let X = 0; X < w; X++) {
      const q = [0, 1, W, W + 1].map(k => (Y * 2) * W + X * 2 + k), set = q.filter(i => a.m[i]), gone = q.filter(i => a.gone[i]).length, j = Y * w + X;
      if (set.length > 1) { const n = {}; let best = 0, top = 0; for (const i of set) { const v = n[a.m[i]] = (n[a.m[i]] || 0) + (a.m[i] === hatId ? 1 : 1.15); if (v > top) { top = v; best = a.m[i]; } } const l = set.filter(i => a.m[i] === best); let t = l.reduce((v, i) => v + a.t[i], 0) / l.length; const f = FK[a.fab[l[0]]] || 'flat'; if (f !== 'flat') { const [px, py] = place(X, Y); t = Math.trunc(t * .6 + (l.every(i => a.fab[i]) ? 0 : 0)) + FABRICS[f][1](px, py); } s.m[j] = best; s.t[j] = lim(Math.round(t)); touched[j] = 1; s.solid[j] = a.solid[l[0]]; }
      else if (set.length + gone > 1) { s.m[j] = 0; s.t[j] = 0; }
      else { const d = q.reduce((v, i) => v + a.d[i], 0) / 4; if (d && s.m[j]) s.t[j] = lim(s.t[j] + Math.round(d - .1)); }
    }
    paint(s, 1); delete s.touched; delete s.solid;
  }
}
// where a pixel of the 8x sheet is round the head
const place = (X, Y) => { const x = X % 32; return Y >= 8 ? [x, Y - 8] : [x, Y + 24]; };
export const HOLE = ['XXXXXXXXXXXXXXXX', 'XXXXXXXXXXXXXXXX', 'XXXXXXXXXXXXXXXX', 'XXXiiiiiiiiiiXXX', 'XXii........iiXX', 'XXi..........iXX', 'XX............XX', 'XX............XX', 'XX............XX', 'XX............XX', 'XX............XX', 'XX............XX', 'XX............XX', 'XXX..........XXX', 'XXXXXXXXXXXXXXXX', 'XXXXXXXXXXXXXXXX'];
// one hat on a head that already has its face and hair
export function wearHat(s, hat, H) { const k = new Kit(s, H); hat.art(k, H); k.done(s, H, hat); }
