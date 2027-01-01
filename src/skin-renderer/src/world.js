/* WORLD: a small box of blocks, built with the template's tools, and everything worked out from it:
   the faces to draw (mesh), how far the nearest block is from every cell (dist), and the light that reaches each cell (bake).
   Blocks, tiles and materials come from Gabe's game template as plain data (blocks.json, atlas.png). One unit is one block. y 0 is the floor the character stands on. */
SR.world = (() => {
'use strict';
const K = { CUBE: 0, CUT: 1, CROSS: 2, OCT: 3, WATER: 4, FLAT: 5, LAYER: 6, POST: 7 };   // the shapes a block can have here (all of them the template's own)
const DX = [-1, 1, 0, 0, 0, 0], DY = [0, 0, -1, 1, 0, 0], DZ = [0, 0, 0, 0, -1, 1];
const lin = v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
// how shiny a block is in a picture (0: matt with a soft sheen), and how much of its own colour the shine has
const GLOSS = { marble: .35, white_marble: .4, rose_marble: .4, lilac_marble: .4, sage_marble: .4, sky_marble: .4, butter_marble: .4, nero: .75, obsidian: .6, ice: .8, diamond_block: .7, emerald_block: .7, gold_block: .8, iron_block: .5, chrome: .9, chrome_flute: .9, brass: .8, rose_gold: .7, pearl_panel: .5, quartz_pillar: .35, chiseled_quartz_block: .35, old_pillar: .2, glass: .6, polished_andesite: .35, polished_diorite: .35, polished_granite: .35, prismarine: .3, prismarine_bricks: .35, dark_prismarine: .4, black_terracotta: .3, sea_lantern: .3, purpur_block: .3 };
const GLOW = { lava: [1, .46, .16], torch: [1, .66, .34], glowstone: [1, .74, .42], jack_o_lantern: [1, .6, .26], warm_lamp: [1, .76, .48], butter_lamp: [1, .78, .46], diamond_lamp: [.5, .9, 1] };   // the colour of light some blocks give, where their picture is darker than their glow
const METAL = { gold_block: 1, chrome: 1, chrome_flute: 1, brass: 1, rose_gold: 1, iron_block: .6 };
let DATA = null, AT = null, AVG = null;
/* the tiles' pixels, and each tile's average colour (linear) for light that bounces off it */
function init(data, atlasRGBA) {
  DATA = data; AT = atlasRGBA; AVG = new Float32Array(512 * 4);
  for (let t = 0; t < 512; t++) { let r = 0, g = 0, b = 0, n = 0; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const i = (((t >> 4) * 16 + y) * 256 + (t & 15) * 16 + x) * 4; if (AT[i + 3] > 127) { r += lin(AT[i] / 255); g += lin(AT[i + 1] / 255); b += lin(AT[i + 2] / 255); n++; } }
    AVG[t * 4] = n ? r / n : 0; AVG[t * 4 + 1] = n ? g / n : 0; AVG[t * 4 + 2] = n ? b / n : 0; AVG[t * 4 + 3] = n / 256; }
}
const hash3 = (s, a, b, c) => { let h = (s | 0) ^ Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(((c | 0) ^ (c | 0) >>> 15), 0x9e3779b1); h = Math.imul(h ^ h >>> 15, 0x85ebca6b); h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); return (h ^ h >>> 16) >>> 0; };
const hash = (a, b, c) => hash3(41, a, b, c) / 4294967296;
const lerp = (a, b, t) => a + (b - a) * t;
const vnoise = (x, z, s) => { const i = Math.floor(x), k = Math.floor(z), f = x - i, g = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(hash(i, s, k), hash(i + 1, s, k), u), lerp(hash(i, s, k + 1), hash(i + 1, s, k + 1), u), v); };
const fbm = (x, z, s) => vnoise(x, z, s) * .6 + vnoise(x * 2.1, z * 2.1, s + 1) * .28 + vnoise(x * 4.3, z * 4.3, s + 2) * .12;

class World {
  constructor(nx, ny, nz, oy) { this.nx = nx; this.ny = ny; this.nz = nz; this.ox = nx >> 1; this.oy = oy || 8; this.oz = nz >> 1; this.N = nx * ny * nz;
    this.V = new Uint8Array(this.N); this.states = [null]; this.key = new Map(); this.lamps = []; this.X = 0; this.Z = 0; this.R = 0; this.plane = null; }
  i(x, y, z) { if (this.R) { const a = this.R === 1 ? -z : this.R === 2 ? -x : z; z = this.R === 1 ? x : this.R === 2 ? -z : -x; x = a; } x += this.X + this.ox; y += this.oy; z += this.Z + this.oz; return x < 0 || y < 0 || z < 0 || x >= this.nx || y >= this.ny || z >= this.nz ? -1 : (z * this.ny + y) * this.nx + x; }
  // put(x, z, f, turn): write a part round its own middle and place it, turned by quarter turns (as the template's place)
  put(x, z, f, turn) { const k = [this.X, this.Z, this.R], a = this.R === 1 ? -z : this.R === 2 ? -x : this.R === 3 ? z : x, b = this.R === 1 ? x : this.R === 2 ? -z : this.R === 3 ? -x : z; this.X += a; this.Z += b; this.R = (this.R + (turn || 0)) & 3; try { f(); } finally { [this.X, this.Z, this.R] = k; } }
  state(key, o) {   // one entry per kind of block (and way round) there is in this world; 255 at most
    const k = key + (o ? '|' + o : ''), had = this.key.get(k); if (had) return had; const d = DATA.blocks[key]; if (!d && key[0] !== '#') throw new Error('no block ' + key);
    let s; if (key[0] === '#') {   // stairs and slabs: '#material|octants', the eight half-size cubes that are there
      const m = key.slice(1), M = DATA.mats[m], b = DATA.blocks[m]; if (!M && !b) throw new Error('no material ' + m); const side = M ? M.side : b.tex[5], top = M ? M.top : b.tex[3];
      s = { kind: K.OCT, tex: [side, side, top, top, side, side], rgb: (M ? M.rgb : b.rgb) || [1, 1, 1], oct: +o, gloss: GLOSS[m] || GLOSS[m + '_marble'] || 0, metal: METAL[m] || (m === 'gold' || m === 'chrome' ? 1 : 0) }; }
    else { const sh = d.shape || 0; s = { kind: sh === 1 ? K.CROSS : sh === 2 || sh === 22 ? K.WATER : sh === 9 ? K.FLAT : sh === 5 ? K.LAYER : sh === 3 ? K.POST : sh === 4 ? K.OCT : d.cut || d.trans ? K.CUT : K.CUBE, tex: d.tex.slice(), rgb: d.rgb || [1, 1, 1], light: d.light || 0, self: d.self ? 1 : 0, leaf: d.cull === 'half' || key === 'leaves' ? 1 : 0, gloss: GLOSS[key] || 0, metal: METAL[key] || 0, side: +o || 0, oct: 15 };
      if (sh === 2 && key === 'lava') { s.kind = K.CUBE; s.light = 15; } if (d.front !== undefined) s.tex[5] = d.front; if (key === 'grass') s.topRgb = DATA.grass; if (key === 'leaves') s.rgb = DATA.leaves; }
    s.key = key; s.opaque = s.kind === K.CUBE; if (this.states.length > 254) throw new Error('too many kinds of block'); this.states.push(s); this.key.set(k, this.states.length - 1); return this.states.length - 1; }
  q(x, y, z, key, o) { const i = this.i(x, y, z); if (i >= 0) this.V[i] = key ? this.state(key, o) : 0; }
  at(x, y, z) { const i = this.i(x, y, z); return i < 0 ? null : this.states[this.V[i]]; }
  get(x, y, z) { const s = this.at(x, y, z); return s ? s.key : ''; }
  soft(x, y, z, key, o) { const i = this.i(x, y, z); if (i >= 0 && !this.V[i]) this.V[i] = this.state(key, o); }
  fill(x0, y0, z0, x1, y1, z1, key) { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) this.q(x, y, z, typeof key === 'function' ? key(x, y, z) : key); }
  // stairs: dir the side that is high (w e n s), inv upside down. slab: top half or bottom. octants: bit x + 2z + 4y
  st(x, y, z, dir, mat, inv) { const T = 'wnes', d = T[(T.indexOf(dir) + this.R) & 3], hi = { w: 5, e: 10, n: 3, s: 12 }[d]; this.q(x, y, z, '#' + mat, String(inv ? 15 << 4 | hi : 15 | hi << 4)); }
  sl(x, y, z, mat, top) { this.q(x, y, z, '#' + mat, String(top ? 240 : 15)); }
  flat(x, y, z, key, dir) { const T = 'wnes', d = T[(T.indexOf(dir) + this.R) & 3]; this.soft(x, y, z, key, String({ w: 1, e: 2, n: 3, s: 4 }[d])); }   // ivy, a ladder: on the block to that side
  // a lamp nobody sees or an extra glow: light of a colour from the middle of a cell
  glow(x, y, z, rgb, k) { const i = this.i(x, y, z); if (i < 0) return; const cx = i % this.nx, cy = (i / this.nx | 0) % this.ny, cz = i / (this.nx * this.ny) | 0; this.lamps.push({ x: cx - this.ox + .5, y: cy - this.oy + .5, z: cz - this.oz + .5, c: rgb.map(v => v * (k || 1)), r: .2 }); }

  /* ---- the template's trees and plants ---- */
  canopy(cx, cy, cz, rx, ry, id) { for (let y = Math.floor(-ry); y <= ry; y++) for (let z = Math.floor(-rx); z <= rx; z++) for (let x = Math.floor(-rx); x <= rx; x++) { const d = Math.sqrt((x * x + z * z) / (rx * rx) + y * y / (ry * ry)) + (hash(cx + x, cy + y, cz + z) - .5) * .28; if (d > 1 || (d < .55 && y > -ry + 1) || (y < -ry * .55 && d > .8)) continue; this.soft(cx + x, cy + y, cz + z, id); } }
  tree(x, z, h, r, leaf, log, y0) { const y = y0 || 0, big = r > 4; log = log || 'log';
    for (let i = 0; i < h + 1; i++) { this.q(x, y + i, z, log); if (big && i < h - 1) { this.q(x + 1, y + i, z, log); this.q(x, y + i, z + 1, log); this.q(x + 1, y + i, z + 1, log); } }
    const a0 = hash(x, 1, z) * 6.283, n = big ? 5 : 3; for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283, d = r * .62, bx = Math.round(x + Math.cos(a) * d), bz = Math.round(z + Math.sin(a) * d), by = y + h + (i % 2); for (let k = 1; k < d - .8; k++) this.soft(Math.round(x + Math.cos(a) * k), y + h - 1 + Math.round(k / d), Math.round(z + Math.sin(a) * k), log); this.canopy(bx, by, bz, r * .62, r * .46, leaf); }
    this.canopy(x, y + h + Math.round(r * .35), z, r * .72, r * .55, leaf); }
  pine(x, z, h, y0, leaf, snow) { const y = y0 || 0; leaf = leaf || 'spruce_leaves'; for (let i = 0; i < h; i++) this.q(x, y + i, z, 'spruce_log'); for (let i = 2; i <= h; i++) { const r = Math.min(3, Math.floor((h - i) * .45) + ((h - i) & 1)); for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.abs(a) + Math.abs(b) <= r + (r > 1 ? 1 : 0)) this.soft(x + a, y + i, z + b, leaf); } this.soft(x, y + h + 1, z, leaf);
    if (snow) for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let i = h + 3; i > 1; i--) { const g = this.get(x + a, y + i - 1, z + b); if (g === leaf) { if (!this.get(x + a, y + i, z + b)) this.q(x + a, y + i, z + b, 'snow_layer'); if (hash(x + a, i, z + b) < .6) break; } } }
  // an archway: w wide, h high, its top corners stepped with upside-down stairs; along x at z (deep blocks thick)
  arch(a0, z, y, w, h, steps, id, mat, deep) { for (let d = 0; d < (deep || 1); d++) { for (let k = 0; k < w; k++) for (let yy = 0; yy < h; yy++) this.q(a0 + k, y + yy, z + d, '');
    for (let s = 0; s < steps; s++) { const yy = y + h - 1 - s, n = steps - 1 - s; for (let i = 0; i < n; i++) { this.q(a0 + i, yy, z + d, id); this.q(a0 + w - 1 - i, yy, z + d, id); } this.st(a0 + n, yy, z + d, 'w', mat, true); this.st(a0 + w - 1 - n, yy, z + d, 'e', mat, true); } } }
  hang(x, y, z, n, key) { for (let i = 0; i < n; i++) { if (this.get(x, y - i, z)) break; this.q(x, y - i, z, key); } }

  /* ---- after building ---- */
  finish() {
    const { V, nx, ny, nz, N, states } = this;
    for (let i = 0; i < N; i++) { const s = states[V[i]]; if (s && s.light >= 10) { const x = i % nx, y = (i / nx | 0) % ny, z = i / (nx * ny) | 0; let open = false; for (let f = 0; f < 6; f++) { const X = x + DX[f], Y = y + DY[f], Z = z + DZ[f]; if (X < 0 || Y < 0 || Z < 0 || X >= nx || Y >= ny || Z >= nz) continue; const t = states[V[(Z * ny + Y) * nx + X]]; if (!t || !t.opaque) { open = true; break; } } if (open) { const t = s.tex[5], m = Math.max(AVG[t * 4], AVG[t * 4 + 1], AVG[t * 4 + 2]) || 1, k = (s.light / 15) * (s.key === 'lava' ? 1.5 : 1); const a = GLOW[s.key] || [0, 1, 2].map(c => Math.pow(AVG[t * 4 + c] * s.rgb[c] / m, 1.35)); this.lamps.push({ x: x - this.ox + .5, y: y - this.oy + (s.kind === K.POST ? .62 : .5), z: z - this.oz + .5, c: a.map(v => v * k * (s.kind === K.POST ? .8 : 1)), r: s.kind === K.POST ? .07 : .5, block: 1 }); } } }
    // many lamps side by side (lava) share: keep 60 at most, each standing for its neighbours
    if (this.lamps.length > 60) { const L = this.lamps, out = []; while (L.length) { const a = L.shift(); let n = 1, sx = a.x, sy = a.y, sz = a.z; for (let i = L.length - 1; i >= 0; i--) { const b = L[i]; if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) < (this.merge || 3.5)) { n++; sx += b.x; sy += b.y; sz += b.z; L.splice(i, 1); } } if (n > 1) { a.x = sx / n; a.y = sy / n + .6; a.z = sz / n; a.c = a.c.map(v => v * n * .6); a.r = 1; } out.push(a); } this.lamps = out.slice(0, 60); }
    // dist: how many cells to the nearest block, so that a ray can leap over air
    const D = this.D = new Uint8Array(N), W = nx * ny; for (let i = 0; i < N; i++) D[i] = V[i] ? 0 : 12;
    const pass = (i, a, b, c, d, e, f, g) => { let m = D[i]; if (!m) return; for (const j of [a, b, c, d, e, f, g]) if (D[j] + 1 < m) m = D[j] + 1; D[i] = m; };
    // chebyshev distance, one axis at a time
    for (const [st, len, other] of [[1, nx, null], [nx, ny, null], [W, nz, null]]) { const line = new Uint8Array(len); const starts = []; for (let z = 0; z < (st === W ? 1 : nz); z++) for (let y = 0; y < (st === nx ? 1 : ny); y++) for (let x = 0; x < (st === 1 ? 1 : nx); x++) starts.push((z * ny + y) * nx + x);
      for (const s0 of starts) { for (let k = 0; k < len; k++) line[k] = D[s0 + k * st]; for (let k = 0; k < len; k++) { let m = line[k]; for (let r = 1; r < m; r++) { if (k - r >= 0) { const v = Math.max(line[k - r], r); if (v < m) m = v; } if (k + r < len) { const v = Math.max(line[k + r], r); if (v < m) m = v; } } D[s0 + k * st] = m; } } }
    return this; }

  /* a ray through the blocks, for the light: → true when it hits. hit: [cell, face, distance] (whole blocks; plants let light by) */
  cast(ox, oy, oz, dx, dy, dz, far) {
    const { nx, ny, nz, V, D, states } = this; ox += this.ox; oy += this.oy; oz += this.oz; let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz), t = 0, f = -1; const e = 1e-4, ix = 1 / (Math.abs(dx) < 1e-7 ? 1e-7 : dx), iy = 1 / (Math.abs(dy) < 1e-7 ? 1e-7 : dy), iz = 1 / (Math.abs(dz) < 1e-7 ? 1e-7 : dz);
    for (let n = 0; n < 300; n++) { if (x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz) return false; const i = (z * ny + y) * nx + x, v = V[i]; if (v && n) { const s = states[v]; if (s.opaque || s.kind === K.OCT || (s.leaf && (hash3(7, x, y, z) & 3))) { HIT.i = i; HIT.f = f; HIT.t = t; HIT.s = s; return true; } }
      const r = v ? 0 : D[i] - 1, tx = ((ix > 0 ? x + r + 1 : x - r) - ox) * ix, ty = ((iy > 0 ? y + r + 1 : y - r) - oy) * iy, tz = ((iz > 0 ? z + r + 1 : z - r) - oz) * iz;
      if (tx < ty && tx < tz) { t = tx; f = ix > 0 ? 0 : 1; } else if (ty < tz) { t = ty; f = iy > 0 ? 2 : 3; } else { t = tz; f = iz > 0 ? 4 : 5; } if (t > far) return false;
      const X = Math.floor(ox + dx * (t + (f > 1 ? 0 : 0))), Y = Math.floor(oy + dy * t), Z = Math.floor(oz + dz * t);
      if (f < 2) { x = ix > 0 ? Math.round(ox + dx * t) : Math.round(ox + dx * t) - 1; y = Y; z = Z; } else if (f < 4) { y = iy > 0 ? Math.round(oy + dy * t) : Math.round(oy + dy * t) - 1; x = X; z = Z; } else { z = iz > 0 ? Math.round(oz + dz * t) : Math.round(oz + dz * t) - 1; x = X; y = Y; } }
    return false; }

  /* bake(light): what light reaches each cell near a block or the character, for the live view. Two pictures of the box: light from above and from below
     (the sky, and the sun and lamps off other blocks), and one of the lamps themselves. light: { dir, sun, sky(dx, dy, dz, out), lamp } */
  // both bake and mesh can be done in short pieces (bakeG, meshG: call next() until done), so that the page never stands still
  bake(L) { return all(this.bakeG(L)); }
  *bakeG(L) {
    const { nx, ny, nz, N, V, D, states } = this, up = new Float32Array(N * 3), dn = new Float32Array(N * 3), lp = new Float32Array(N * 3), todo = [], o = [0, 0, 0], XY = nx * ny;
    for (let i = 0; i < N; i++) { const s = states[V[i]]; if (s && s.opaque) continue; const x = i % nx - this.ox, y = (i / nx | 0) % ny - this.oy, z = (i / XY | 0) - this.oz; if (D[i] <= 1 || (x >= -3 && x < 3 && z >= -3 && z < 3 && y >= 0 && y < 5)) todo.push(i); }
    const rays = [], R = L.rays || 22; for (let k = 0; k < R; k++) { const u = 1 - 2 * (k + .5) / R, a = k * 2.399963, r = Math.sqrt(1 - u * u); rays.push([r * Math.cos(a), u, r * Math.sin(a)]); }
    const sunAt = new Int8Array(N * 6), alb = (s, f) => { const t = s.tex[f] * 4, c = f === 3 && s.topRgb ? s.topRgb : s.rgb; A[0] = AVG[t] * lin(c[0]); A[1] = AVG[t + 1] * lin(c[1]); A[2] = AVG[t + 2] * lin(c[2]); }, A = [0, 0, 0], H = { };
    // the lamps, seen from each cell
    const reach = 15; for (const l of this.lamps) { yield; const X = Math.floor(l.x) + this.ox, Y = Math.floor(l.y) + this.oy, Z = Math.floor(l.z) + this.oz; for (const i of todo) { const x = i % nx, y = (i / nx | 0) % ny, z = i / XY | 0, dx = X - x, dy = Y - y, dz = Z - z, d2 = dx * dx + dy * dy + dz * dz; if (d2 > reach * reach) continue; const d = Math.sqrt(d2) || 1; if (d > 1.9) { const gx = x + .5 - this.ox, gy = y + .5 - this.oy, gz = z + .5 - this.oz, vx = l.x - gx, vy = l.y - gy, vz = l.z - gz, vd = Math.hypot(vx, vy, vz); if (this.cast(gx, gy, gz, vx / vd, vy / vd, vz / vd, vd - .9)) continue; } const e = L.lamp / (d2 + .6) * (1 - d / reach); lp[i * 3] += l.c[0] * e; lp[i * 3 + 1] += l.c[1] * e; lp[i * 3 + 2] += l.c[2] * e; } }
    for (let pass = 0; pass < 2; pass++) { const U0 = pass ? up.slice() : null, D0 = pass ? dn.slice() : null;
      let step = 0; for (const i of todo) { if (!(++step & 31)) yield; const x = i % nx - this.ox + .5, y = (i / nx | 0) % ny - this.oy + .5, z = (i / XY | 0) - this.oz + .5; let ur = 0, ug = 0, ub = 0, un = 0, dr = 0, dg = 0, db = 0, dn2 = 0;
        for (let k = 0; k < R; k++) { const r = rays[k], w = Math.abs(r[1]) + .15; let a, b, c; if (this.cast(x, y, z, r[0], r[1], r[2], 40)) { const j = HIT.i, f = HIT.f, s = HIT.s, far = HIT.t; if (s.light >= 10 && this.lamps.length) { if (r[1] > 0) un += w; else dn2 += w; continue; } alb(s, f); const ci = j + DX[f] + DY[f] * nx + DZ[f] * XY, sk = j * 6 + f; if (!sunAt[sk]) { const nl = DX[f] * L.dir[0] + DY[f] * L.dir[1] + DZ[f] * L.dir[2]; let on = 1; if (nl > 0) { const hx = j % nx - this.ox + .5 + DX[f] * .51, hy = (j / nx | 0) % ny - this.oy + .5 + DY[f] * .51, hz = (j / XY | 0) - this.oz + .5 + DZ[f] * .51; HIT.i = j; on = this.cast(hx, hy, hz, L.dir[0], L.dir[1], L.dir[2], 90) ? 1 : 2; } sunAt[sk] = on; }
              const nl = sunAt[sk] === 2 ? DX[f] * L.dir[0] + DY[f] * L.dir[1] + DZ[f] * L.dir[2] : 0, ok = ci >= 0 && ci < N, am = pass && ok ? (f === 3 ? U0 : f === 2 ? D0 : null) : null; const q = c0 => (am ? am[ci * 3 + c0] : pass && ok ? (U0[ci * 3 + c0] + D0[ci * 3 + c0]) * .5 : 0) + L.sun[c0] * nl + (ok ? lp[ci * 3 + c0] * .6 : 0); a = A[0] * q(0); b = A[1] * q(1); c = A[2] * q(2); if (s.light >= 10 && !this.lamps.length) { a += A[0]; } }
            else { const h = this.plane && r[1] < 0 ? null : L.sky(r[0], r[1], r[2], o); if (h) { a = o[0]; b = o[1]; c = o[2]; } else { const p = this.planeRGB(); const q = L.sun[1] * Math.max(0, L.dir[1]) + .4 * L.skyAvg; a = p[0] * q; b = p[1] * q; c = p[2] * q; } }
          if (r[1] > 0) { ur += a * w; ug += b * w; ub += c * w; un += w; } else { dr += a * w; dg += b * w; db += c * w; dn2 += w; } }
        up[i * 3] = ur / un; up[i * 3 + 1] = ug / un; up[i * 3 + 2] = ub / un; dn[i * 3] = dr / dn2; dn[i * 3 + 1] = dg / dn2; dn[i * 3 + 2] = db / dn2; } }
    // spread into the blocks beside them, so that reading between cells doesn't darken at a wall
    const done = new Uint8Array(N); for (const i of todo) done[i] = 1; L.sky(0, 1, 0, o); const open = o.slice();
    const pack = (src, fall) => { const out = new Uint8Array(N * 4); for (let i = 0; i < N; i++) { let r, g, b; if (done[i]) { r = src[i * 3]; g = src[i * 3 + 1]; b = src[i * 3 + 2]; } else { r = g = b = 0; let n = 0; const x = i % nx, y = (i / nx | 0) % ny, z = i / XY | 0; if (D[i] <= 2) for (let f = 0; f < 6; f++) { const X = x + DX[f], Y = y + DY[f], Z = z + DZ[f]; if (X < 0 || Y < 0 || Z < 0 || X >= nx || Y >= ny || Z >= nz) continue; const j = (Z * ny + Y) * nx + X; if (done[j]) { r += src[j * 3]; g += src[j * 3 + 1]; b += src[j * 3 + 2]; n++; } } if (n) { r /= n; g /= n; b /= n; } else { r = fall[0]; g = fall[1]; b = fall[2]; } }
      out[i * 4] = Math.min(255, Math.sqrt(r / 4) * 255 + .5); out[i * 4 + 1] = Math.min(255, Math.sqrt(g / 4) * 255 + .5); out[i * 4 + 2] = Math.min(255, Math.sqrt(b / 4) * 255 + .5); out[i * 4 + 3] = 255; } return out; };
    return { up: pack(up, open), dn: pack(dn, open.map(v => v * .4)), lp: pack(lp, [0, 0, 0]) }; }
  planeRGB() { const s = this.states[this.plane.state], t = s.tex[3] * 4, c = s.topRgb || s.rgb; return [AVG[t] * lin(c[0]), AVG[t + 1] * lin(c[1]), AVG[t + 2] * lin(c[2])]; }

  /* the faces to draw. A corner is 24 bytes: place (3 floats), picture (2 shorts, in sixteenths of a pixel), tint and glow (4 bytes), then face, soft edges, corners' shade, and which corner + what it is (4 bytes) */
  mesh() { return all(this.meshG()); }
  *meshG() {
    const { nx, ny, nz, V, states } = this, XY = nx * ny; let cap = 40000, n = 0, buf = new ArrayBuffer(cap * 96), F = new Float32Array(buf), S = new Uint16Array(buf), B = new Uint8Array(buf);
    const grow = () => { cap *= 2; const b = new ArrayBuffer(cap * 96); new Uint8Array(b).set(B); buf = b; F = new Float32Array(b); S = new Uint16Array(b); B = new Uint8Array(b); };
    const P = new Float32Array(12), UVQ = new Float32Array(8);
    const quad = (tile, c, em, face, edge, ao, kind) => { if (n === cap) grow(); const u0 = (tile & 15) * 16, v0 = (tile >> 4) * 16; for (let k = 0; k < 4; k++) { const o = (n * 4 + k) * 24, f = o >> 2, s = (o + 12) >> 1; F[f] = P[k * 3]; F[f + 1] = P[k * 3 + 1]; F[f + 2] = P[k * 3 + 2]; S[s] = (u0 + UVQ[k * 2] * 16) * 16; S[s + 1] = (v0 + UVQ[k * 2 + 1] * 16) * 16; B[o + 16] = c[0] * 255; B[o + 17] = c[1] * 255; B[o + 18] = c[2] * 255; B[o + 19] = em; B[o + 20] = face; B[o + 21] = edge; B[o + 22] = ao; B[o + 23] = k | kind << 2; } n++; };
    // one face of a box, pictures laid on as the template's cubeFace does
    const face = (f, x, y, z, x0, y0, z0, x1, y1, z1, tile, c, em, edge, ao, kind) => { const X0 = x + x0, X1 = x + x1, Y0 = y + y0, Y1 = y + y1, Z0 = z + z0, Z1 = z + z1, p = (...a) => P.set(a), t = (...a) => UVQ.set(a);
      if (f === 0) { p(X0, Y0, Z0, X0, Y0, Z1, X0, Y1, Z1, X0, Y1, Z0); t(z0, 1 - y0, z1, 1 - y0, z1, 1 - y1, z0, 1 - y1); } else if (f === 1) { p(X1, Y0, Z1, X1, Y0, Z0, X1, Y1, Z0, X1, Y1, Z1); t(1 - z1, 1 - y0, 1 - z0, 1 - y0, 1 - z0, 1 - y1, 1 - z1, 1 - y1); }
      else if (f === 2) { p(X0, Y0, Z1, X0, Y0, Z0, X1, Y0, Z0, X1, Y0, Z1); t(x0, z1, x0, z0, x1, z0, x1, z1); } else if (f === 3) { p(X0, Y1, Z0, X0, Y1, Z1, X1, Y1, Z1, X1, Y1, Z0); t(x0, z0, x0, z1, x1, z1, x1, z0); }
      else if (f === 4) { p(X1, Y0, Z0, X0, Y0, Z0, X0, Y1, Z0, X1, Y1, Z0); t(1 - x1, 1 - y0, 1 - x0, 1 - y0, 1 - x0, 1 - y1, 1 - x1, 1 - y1); } else { p(X0, Y0, Z1, X1, Y0, Z1, X1, Y1, Z1, X0, Y1, Z1); t(x0, 1 - y0, x1, 1 - y0, x1, 1 - y1, x0, 1 - y1); }
      quad(tile, c, em, f, edge, ao, kind); };
    const E = [[[0, -1, 0], [0, 0, 1], [0, 1, 0], [0, 0, -1]], [[0, -1, 0], [0, 0, -1], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, -1], [1, 0, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, 1], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [-1, 0, 0], [0, 1, 0], [1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]];   // the four edges of a face, in corner order (0-1, 1-2, 2-3, 3-0)
    const g = (x, y, z) => x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz ? null : states[V[(z * ny + y) * nx + x]], op = s => s && s.opaque ? 1 : 0, out = [[], []], ranges = [0, 0];
    const solidAt = (x, y, z) => op(g(x, y, z));
    for (let pass = 0; pass < 3; pass++) { ranges[pass] = n;   // whole blocks first, then what has holes, then water
      for (let z = 0; z < nz; z++, yield) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const s = states[V[(z * ny + y) * nx + x]]; if (!s) continue; const mine = s.kind === K.WATER ? 2 : s.opaque || s.kind === K.OCT || s.kind === K.LAYER ? 0 : 1; if (mine !== pass) continue;
        const wx = x - this.ox, wy = y - this.oy, wz = z - this.oz, em = s.light >= 10 ? 255 : s.self ? 120 : 0;
        if (s.opaque || s.kind === K.CUT) { for (let f = 0; f < 6; f++) { const X = x + DX[f], Y = y + DY[f], Z = z + DZ[f], b = g(X, Y, Z); if (op(b) || (b === s && (!s.leaf || !(f & 1))) || ((X < 0 || X >= nx || Z < 0 || Z >= nz || Y < 0) && !(f === 3))) continue;
            let edge = 0, ao = 0; const e = E[f], oc = [0, 1, 2, 3].map(k => solidAt(X + e[k][0], Y + e[k][1], Z + e[k][2])); for (let k = 0; k < 4; k++) { const a = e[k], n2 = g(x + a[0], y + a[1], z + a[2]); if (!op(n2) && n2 !== s && !(n2 && n2.kind === K.OCT)) edge |= 1 << k; const j = (k + 3) & 3, cn = oc[k] && oc[j] ? 3 : oc[k] + oc[j] + solidAt(X + e[k][0] + e[j][0], Y + e[k][1] + e[j][1], Z + e[k][2] + e[j][2]); ao |= cn << (k * 2); }
            const c = s.topRgb ? (f === 3 ? s.topRgb : [1, 1, 1]) : s.rgb; let tile = s.tex[f]; if (s.key === 'grass' && f !== 3 && f !== 2) { const a = g(x, y + 1, z); if (a && (a.key === 'snow_layer' || a.key === 'snow_block')) tile = 68; }
            face(f, wx, wy, wz, 0, 0, 0, 1, 1, 1, tile, c, em, edge, ao, s.leaf ? 1 : s.kind === K.CUT ? 5 : 0); } }
        else if (s.kind === K.OCT) { const O = s.oct; for (let k = 0; k < 8; k++) if (O >> k & 1) { const a = k & 1, b = k >> 1 & 1, h = k >> 2, x0 = a * .5, z0 = b * .5, y0 = h * .5; for (let f = 0; f < 6; f++) { const ia = a + DX[f], ib = b + DZ[f], ih = h + DY[f], inside = ia >= 0 && ia < 2 && ib >= 0 && ib < 2 && ih >= 0 && ih < 2; if (inside ? O >> (ia + ib * 2 + ih * 4) & 1 : (() => { const t = g(x + DX[f], y + DY[f], z + DZ[f]); return op(t) || (t && t.kind === K.OCT && t.oct >> ((ia & 1) + (ib & 1) * 2 + (ih & 1) * 4) & 1); })()) continue;
              let edge = 0; for (let m = 0; m < 4; m++) { const e = E[f][m], ja = a + e[0], jb = b + e[2], jh = h + e[1], ins = ja >= 0 && ja < 2 && jb >= 0 && jb < 2 && jh >= 0 && jh < 2; let on; if (ins) on = O >> (ja + jb * 2 + jh * 4) & 1; else { const t = g(x + e[0], y + e[1], z + e[2]); on = op(t) || (t && t.kind === K.OCT && t.oct >> ((ja & 1) + (jb & 1) * 2 + (jh & 1) * 4) & 1); } if (!on) edge |= 1 << m; }
              let ao = 0; const oc = E[f].map(e => { const qa = ia + e[0], qb = ib + e[2], qh = ih + e[1]; if (qa >= 0 && qa < 2 && qb >= 0 && qb < 2 && qh >= 0 && qh < 2) return O >> (qa + qb * 2 + qh * 4) & 1; return solidAt(x + (qa < 0 ? -1 : qa > 1 ? 1 : 0), y + (qh < 0 ? -1 : qh > 1 ? 1 : 0), z + (qb < 0 ? -1 : qb > 1 ? 1 : 0)); }); for (let m = 0; m < 4; m++) ao |= (oc[m] && oc[(m + 3) & 3] ? 3 : (oc[m] + oc[(m + 3) & 3]) * 1.5) << (m * 2);
              face(f, wx, wy, wz, x0, y0, z0, x0 + .5, y0 + .5, z0 + .5, s.tex[f], s.rgb, em, edge, ao, 4); } } }
        else if (s.kind === K.LAYER) for (let f = 0; f < 6; f++) { if (f === 2 || (f !== 3 && (() => { const t = g(x + DX[f], y, z + DZ[f]); return op(t) || (t && t.kind === K.LAYER); })())) continue; face(f, wx, wy, wz, 0, 0, 0, 1, .125, 1, s.tex[f], s.rgb, 0, 0, 0, 0); }
        else if (s.kind === K.CROSS) { const a = .5 - .45, b = .5 + .45, t = s.tex[0], lo = 0; for (const [xa, za, xb, zb] of [[a, a, b, b], [a, b, b, a]]) { P.set([wx + xa, wy + lo, wz + za, wx + xb, wy + lo, wz + zb, wx + xb, wy + 1, wz + zb, wx + xa, wy + 1, wz + za]); UVQ.set([0, 1, 1, 1, 1, 0, 0, 0]); quad(t, s.rgb, em, 6, 0, 0, 2); } }
        else if (s.kind === K.FLAT) { const f = [4, 1, 0, 5, 4][s.side]; for (const g2 of [f, f ^ 1]) { const e = .05; const b = s.side === 1 ? [0, 0, 0, e, 1, 1] : s.side === 2 ? [1 - e, 0, 0, 1, 1, 1] : s.side === 3 ? [0, 0, 0, 1, 1, e] : [0, 0, 1 - e, 1, 1, 1]; if (g2 !== f) continue; face(f, wx, wy, wz, ...b, s.tex[0], s.rgb, 0, 0, 0, 2); } }
        else if (s.kind === K.POST) { const a = 7 / 16, b = 9 / 16, h = 10 / 16; for (let f = 0; f < 6; f++) { if (f === 2) continue; if (f === 3) { P.set([wx + a, wy + h, wz + a, wx + a, wy + h, wz + b, wx + b, wy + h, wz + b, wx + b, wy + h, wz + a]); UVQ.set([a, 6 / 16, a, .5, b, .5, b, 6 / 16]); quad(s.tex[0], s.rgb, 255, 3, 0, 0, 0); } else face(f, wx, wy, wz, a, 0, a, b, h, b, s.tex[0], s.rgb, 190, 0, 0, 0); } }
        else if (s.kind === K.WATER) { const top = g(x, y + 1, z), h = top === s || op(top) || (top && top.kind === K.WATER) ? 1 : 8 / 9; for (let f = 0; f < 6; f++) { const b = g(x + DX[f], y + DY[f], z + DZ[f]); if (b === s || (b && b.kind === K.WATER) || (f !== 3 && op(b)) || (f === 3 && h === 1) || ((x + DX[f] < 0 || x + DX[f] >= nx || z + DZ[f] < 0 || z + DZ[f] >= nz) && f !== 3)) continue; face(f, wx, wy, wz, 0, 0, 0, 1, h, 1, s.tex[f], s.rgb, 0, 0, 0, 3); } } } }
    return { data: new Uint8Array(buf, 0, n * 96), quads: n, solid: ranges[1], cut: ranges[2] - ranges[1], water: n - ranges[2] }; }
}
const all = g => { let r; do r = g.next(); while (!r.done); return r.value; };
const HIT = { i: 0, f: 0, t: 0, s: null };
return { World, K, init, hash, hash3, fbm, vnoise, lin, avg: () => AVG, get data() { return DATA; } };
})();
