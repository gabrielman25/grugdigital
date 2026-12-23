// Skin canvas for hard pixels. No canvas API, no blending: every pixel is one material at one tone.
// S = 1 is a 64 x 64 skin (Java), S = 2 is a 128 x 128 skin (Bedrock). Sizes below are in skin units.
export const PARTS = {
  head: { w: 8, h: 8, d: 8, uv: [[0, 0], [32, 0]] },
  body: { w: 8, h: 12, d: 4, uv: [[16, 16], [16, 32]] },
  armR: { w: 4, h: 12, d: 4, uv: [[40, 16], [40, 32]] },
  armL: { w: 4, h: 12, d: 4, uv: [[32, 48], [48, 48]] },
  legR: { w: 4, h: 12, d: 4, uv: [[0, 16], [0, 32]] },
  legL: { w: 4, h: 12, d: 4, uv: [[16, 48], [0, 48]] },
};
// The six rectangles of a box, as [x, y, w, h] in units. R and L are the wearer's right and left.
// Top and bottom both have the back edge on their first row and the front edge on their last row.
export function faces(part, layer, slim) {
  const P = PARTS[part], w = slim && part.startsWith('arm') ? 3 : P.w, { h, d } = P, [u, v] = P.uv[layer];
  return {
    T: [u + d, v, w, d], D: [u + d + w, v, w, d],
    R: [u, v + d, d, h], F: [u + d, v + d, w, h], L: [u + d + w, v + d, d, h], B: [u + d + w + d, v + d, w, h],
  };
}

// ---- colour: one base colour becomes six flat tones, darker ones a little cooler, lighter ones a little warmer
const lin = c => (c /= 255, c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = c => Math.max(0, Math.min(255, Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055))));
export function toLch(hex) {
  const [r, g, b] = [1, 3, 5].map(i => lin(parseInt(hex.slice(i, i + 2), 16)));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
const fits = v => raw(v).every(c => c > -0.004 && c < 1.004);
export const fromLch = v => raw(v).map(gam);
function raw([L, C, H]) {
  const A = C * Math.cos(H), B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
const toward = (h, to, a) => { let d = ((to - h + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return h + Math.max(-a, Math.min(a, d)); };
export function ramp(hex, k = 1) {
  const [L, C, H] = toLch(hex), step = 0.052 * k;
  return [-3, -2, -1, 0, 1, 2].map(t => {
    const l = L + t * step * (t > 0 ? (L > 0.88 ? 0.45 : 0.9) : 1);
    let c = C * (t < 0 ? 1 - 0.03 * -t : 1 - 0.05 * t) + (C < 0.03 && t < 0 ? 0.004 * -t : 0);
    const h = C < 0.012 ? 4.7 : t < 0 ? toward(H, 4.9, 0.05 * -t) : toward(H, 1.75, 0.045 * t);
    while (c > 0.01 && !fits([Math.min(0.99, l), c, h])) c *= 0.97; // keep the hue when a tone would leave the screen's colours
    return fromLch([Math.min(0.99, l), c, h]);
  });
}

const lim = t => Math.max(-3, Math.min(2, t));
export class Skin {
  constructor(S, slim = false) {
    this.S = S; this.slim = slim; this.W = 64 * S;
    this.m = new Uint8Array(this.W * this.W); this.t = new Int8Array(this.W * this.W);
    this.ramps = [null]; this.names = {}; this.shade = 1; this.folds = 2;
    // mode: 0 draws where it says; 'stick' also repaints the raised pixel on top, if there is one; 'over' always raises
    this.mode = 0; this.twin = new Int32Array(this.W * this.W).fill(-1);
    for (const part in PARTS) { const a = faces(part, 0, slim), b = faces(part, 1, slim); for (const f in a) { const [ax, ay, w, h] = a[f].map(v => v * S), [bx, by] = b[f].map(v => v * S); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) this.twin[(ay + y) * this.W + ax + x] = (by + y) * this.W + bx + x; } }
  }
  with(mode, fn) { const m = this.mode; this.mode = mode; try { return fn(); } finally { this.mode = m; } }
  put(i, m, t) { this.m[i] = m; this.t[i] = t; if (this.mode) { const j = this.twin[i]; if (j >= 0 && (this.mode === 'over' || this.m[j])) { this.m[j] = m; this.t[j] = t; } } }
  add(i, d) { if (this.m[i]) this.t[i] = lim(this.t[i] + d); if (this.mode) { const j = this.twin[i]; if (j >= 0 && this.m[j]) this.t[j] = lim(this.t[j] + d); } }
  mat(name, hex, k = 1) { this.names[name] = this.ramps.length; this.ramps.push(ramp(hex, k * this.shade)); return this; }
  mats(o) { for (const k in o) if (o[k]) Array.isArray(o[k]) ? this.mat(k, ...o[k]) : this.mat(k, o[k]); return this; }
  // One face. x runs left to right as you look at it. `flip` mirrors it, `cols` maps drawn columns to real ones (thin arms).
  pane(part, layer, face, { flip = false, wide = 0 } = {}) {
    const S = this.S, [x0, y0, w, h] = faces(part, layer, this.slim)[face].map(v => v * S);
    let cols = [...Array(w).keys()];
    if (wide && wide * S > w) { // thin arm: the drawing is made 4 wide, one unit next to the body side is left out
      const out = S === 1 ? [2] : [5, 6]; cols = []; let k = 0;
      for (let i = 0; i < wide * S; i++) cols.push(out.includes(i) ? -1 : k++);
    }
    const W = this.W;
    return new Pane(this, cols.length, h, (x, y) => { if (y < 0 || y >= h || x < 0 || x >= cols.length) return -1; const c = cols[x]; return c < 0 ? -1 : (y0 + y) * W + x0 + (flip ? w - 1 - c : c); });
  }
  // Panes side by side as one strip that closes on itself.
  strip(panes) {
    const n = panes.reduce((a, p) => a + p.w, 0);
    return new Pane(this, n, panes[0].h, (x, y) => { x = ((x % n) + n) % n; for (const p of panes) { if (x < p.w) return p.at(x, y); x -= p.w; } });
  }
  // Head or body: R F L B T D and `ring` (R F L B).
  box(part, layer = 0) {
    const o = {}; for (const f of 'RFLBTD') o[f] = this.pane(part, layer, f);
    o.ring = this.strip([o.R, o.F, o.L, o.B]); return o;
  }
  // Arm or leg, drawn as the wearer's right one: O outer side, F front (x 0 = outer edge), I inner side, B back (x 0 = inner edge).
  // The left one is its mirror image.
  limb(kind, side, layer = 0) {
    const part = kind + side, flip = side === 'L', wide = kind === 'arm' ? 4 : 0, o = { side, flip };
    const from = flip ? { O: 'L', F: 'F', I: 'R', B: 'B', T: 'T', D: 'D' } : { O: 'R', F: 'F', I: 'L', B: 'B', T: 'T', D: 'D' };
    for (const k in from) o[k] = this.pane(part, layer, from[k], { flip, wide: 'FBTD'.includes(k) ? wide : 0 });
    // B runs from the inner to the outer edge, so its left-out columns are on the other end
    if (wide && this.slim) {
      const p = o.B, raw = this.pane(part, layer, 'B', { flip }), S = this.S, out = S === 1 ? [1] : [1, 2];
      let k = 0; const cols = []; for (let i = 0; i < 4 * S; i++) cols.push(out.includes(i) ? -1 : k++);
      o.B = new Pane(this, 4 * S, p.h, (x, y) => x < 0 || x >= cols.length || cols[x] < 0 ? -1 : raw.at(cols[x], y));
    }
    o.ring = this.strip([o.O, o.F, o.I, o.B]);
    // the same strip at its real width, for patterns that run on round the corners
    o.real = this.strip(['O', 'F', 'I', 'B'].map(k => this.pane(part, layer, from[k], { flip })));
    return o;
  }
  // Copy drawn base pixels to the outer layer where test(face, x, y, w, h) says so. Drawn faces keep their place.
  lift(part, test) {
    const a = faces(part, 0, this.slim), b = faces(part, 1, this.slim), S = this.S, W = this.W;
    const mirror = part.endsWith('L');
    for (const f in a) {
      const [ax, ay, w, h] = a[f].map(v => v * S), [bx, by] = b[f].map(v => v * S);
      const name = part === 'body' || part === 'head' ? f : { R: mirror ? 'I' : 'O', L: mirror ? 'O' : 'I' }[f] || f;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const lx = mirror ? w - 1 - x : x;
        if (!test(name, lx, y, w, h)) continue;
        const i = (ay + y) * W + ax + x, j = (by + y) * W + bx + x; this.m[j] = this.m[i]; this.t[j] = this.t[i];
      }
    }
  }
  rgba() {
    const out = new Uint8ClampedArray(this.W * this.W * 4);
    for (let i = 0; i < this.m.length; i++) if (this.m[i]) { const c = this.ramps[this.m[i]][Math.max(-3, Math.min(2, this.t[i])) + 3]; out.set(c, i * 4); out[i * 4 + 3] = 255; }
    return out;
  }
}

const TONE = { '-': -1, '=': -2, '~': -3, '+': 1, '#': 2 };
export class Pane {
  constructor(skin, w, h, at) { this.skin = skin; this.w = w; this.h = h; this.at = at; }
  id(m) { const k = this.skin.names[m]; if (!k) throw new Error('no material ' + m); return k; }
  set(x, y, m, t = 0) { const i = this.at(x, y); if (i >= 0) this.skin.put(i, this.id(m), t); return this; }
  clear(x, y) { const i = this.at(x, y); if (i >= 0) { this.skin.m[i] = 0; this.skin.t[i] = 0; } }
  get(x, y) { const i = this.at(x, y); return i < 0 ? null : this.skin.m[i]; }
  is(x, y, m) { return this.get(x, y) === this.id(m); }
  tone(x, y, d) { const i = this.at(x, y); if (i >= 0) this.skin.add(i, d); return this; }
  rect(x, y, w, h, m, t = 0) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, m, typeof t === 'function' ? t(x + i, y + j) : t); return this; }
  fill(m, t = 0) { return this.rect(0, 0, this.w, this.h, m, t); }
  shade(x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.tone(x + i, y + j, d); return this; }
  // rows of tone changes: . none, - darker, = darker still, + lighter, # lightest
  tones(x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => TONE[c] && this.tone(x + i, y + j, TONE[c]))); return this; }
  // rows of letters, key says which material (and tone) a letter is
  art(x, y, rows, key) { rows.forEach((r, j) => [...r].forEach((c, i) => { const k = key[c]; if (k) Array.isArray(k) ? this.set(x + i, y + j, k[0], k[1]) : this.set(x + i, y + j, k); })); return this; }
  // a fold: dark steps along the points, light just under (or beside) them
  fold(pts, { d = -1, l = 1, side = [0, 1] } = {}) {
    const seen = new Set();
    for (let k = 0; k + 1 < pts.length || k === 0; k++) {
      const [x0, y0] = pts[k], [x1, y1] = pts[k + 1] || pts[k], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) seen.add(Math.round(x0 + (x1 - x0) * i / n) + ',' + Math.round(y0 + (y1 - y0) * i / n));
    }
    const p = [...seen].map(s => s.split(',').map(Number));
    for (const [x, y] of p) this.tone(x, y, d);
    if (l) for (const [x, y] of p) if (!seen.has((x + side[0]) + ',' + (y + side[1]))) this.tone(x + side[0], y + side[1], l);
    return this;
  }
}
export const hash = (a, b = 0, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// smooth noise that closes on itself after n cells across
export function noise(x, y, seed, n) {
  const X = Math.floor(x), Y = Math.floor(y), f = v => v * v * (3 - 2 * v), a = f(x - X), b = f(y - Y), q = (i, j) => hash(((i % n) + n) % n, j, seed);
  return (q(X, Y) * (1 - a) + q(X + 1, Y) * a) * (1 - b) + (q(X, Y + 1) * (1 - a) + q(X + 1, Y + 1) * a) * b;
}
