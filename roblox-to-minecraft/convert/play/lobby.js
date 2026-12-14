/* =====================================================================
   THE LOBBY (Grug Digital, December 2026): the Roblox to Minecraft converter's world. Loaded before the Blockbase engine
   in play/index.html; everything here runs inside the engine's own functions (its globals: W, P, gl, MB, setBlock...).

   A Minecraft-looking minigames lobby floating in the void (the owner's call: a comfortable place to be while you make
   your skin, and a marriage of Roblox and Minecraft):
     - the spawn island (grass, two trees) where your character stands in the editor, with two pads ahead of you:
       JOIN (play the minigames) and AFK (sit them out);
     - the arena in the middle, where a round runs every half minute or so: Tag, Hot Potato or a short Obby built over
       the arena floor; a walkway with glass rails rings it, for watching;
     - the obby that goes round the whole lobby, with checkpoints, for anyone who wants it;
     - other players walking about, in all three kinds of avatar the site makes: Minecraft skins, blocky (R6) Grug
       characters and Kenney characters, in Grug Wardrobe clothes. They wander, run the obby, go AFK and play the rounds.
   Characters move the Roblox way (instant speed, a fixed jump height, the same push in the air, arms up when jumping):
   the player's physics are in playerTick (engine), the same numbers as here (RBX).
   The world is built by build() through the engine's queueEdit, so it is ordinary blocks: debug mode can edit it.
   ===================================================================== */
const LOBBY = (() => {
'use strict';
// Roblox's defaults (WalkSpeed 16, JumpHeight 7.2, Gravity 196.2 studs) at a character's height: 5 studs = 1.8 blocks.
// Per engine tick (20 a second), in blocks.
const STUD = 1.8 / 5, TICK = 1 / 20;
const RBX = {
  speed: 16 * STUD * TICK,                       // 0.288 blocks a tick
  grav: 196.2 * STUD * TICK * TICK,              // taken off the fall speed every tick
  jump: Math.sqrt(2 * 196.2 * 7.2) * STUD * TICK, // the launch speed that peaks at 7.2 studs (2.6 blocks)
  accel: 1 - Math.exp(-40 * TICK),               // how much of the way to the wanted speed each tick: near instant, ground and air
  step: 0.6, maxFall: 3,
};
const Y = 72;                    // the lobby's floor: feet stand at y = 72 (the top blocks are at y = 71)
const FALL_Y = 40;               // below this you're back at spawn (or the last checkpoint)
const SPAWN = [0.5, Y, 34.5];
const ARENA_R = 11, RING_IN = 16.5, RING_OUT = 21.5;
const OBBY_Y = 79;               // the round's obby, over the arena
const B = k => { const id = ID_OF[k]; if (id === undefined) throw new Error('no block ' + k); return id; };
/* ?studio (December 14, the owner's call): the converter's editor before you choose to play. Only you, on a small piece of
   the spawn island under the day sky: no other players, rounds, billboards or lamps, so the whole frame goes on your
   character. The converter loads the full lobby (this page without ?studio) when you press Try in game. */
const STUDIO = new URLSearchParams(location.search).has('studio');
const rnd = mulberry32(20261213);
const pick = a => a[Math.floor(Math.random() * a.length)];
const angDelta = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };

/* ---------------- the world ---------------- */
const PADS = { join: { x0: -5, x1: -1, z0: 26, z1: 30 }, afk: { x0: 2, x1: 6, z0: 26, z1: 30 } };   // [x0, x1) x [z0, z1)
const COURSE = [];   // the outer obby: { x, z, y (top), w, d, cp (checkpoint), fin }
let ROUND_OBBY = []; // this round's obby platforms (same shape)
const onLobby = (x, z) => x >= -13 && x < 14 && z >= 22 && z < 44;
const onRing = (x, z) => { const r = Math.hypot(x, z); return r >= RING_IN && r < RING_OUT; };
const onArena = (x, z) => Math.hypot(x, z) < ARENA_R + 0.5;

/* ---------------- coloured lamps (December 2026, the owner's call: colour, a long reach, a lively night) ----------------
   Every lamp is a point of coloured light (the shader adds up to 32 near the camera: index.html, lamps()). A lamp post's
   sea lantern wears a cap of stained glass in its light's colour; the outer obby and the bonus parkour have floating
   orbs that glow in their own colour. LAMPK, from the sky, is how much they show: a little by day, a lot at night. */
const LAMP_COL = [[1, 0.3, 0.85, 'magenta'], [0.2, 0.85, 1, 'light_blue'], [1, 0.55, 0.15, 'orange'], [0.45, 1, 0.3, 'lime'],
  [0.4, 0.45, 1, 'blue'], [1, 0.4, 0.55, 'pink'], [1, 0.85, 0.3, 'yellow'], [0.7, 0.35, 1, 'purple']];
const LIGHTS = [];   // { x, y, z, c: [r, g, b], r: reach in blocks, k: strength, orb: true for the floating ones }
let LAMPK = 0.3;
function lamp(q, x, y, z, i, reach) {   // a lamp post's head: the lantern at y, a glass cap over it, its light
  const c = LAMP_COL[i % LAMP_COL.length];
  if (q) q(x, y + 1, z, B(c[3] + '_stained_glass'));
  LIGHTS.push({ x: x + .5, y: y + .6, z: z + .5, c, r: reach || 15, k: 1.15 });
}
const orb = (x, y, z, i, reach) => LIGHTS.push({ x, y, z, c: LAMP_COL[i % LAMP_COL.length], r: reach || 12, k: 1, orb: true, ph: i * 1.7 });
const LP = new Float32Array(128), LC = new Float32Array(128), LORD = [];
function lights(mp, ex, ey, ez) {   // the 32 lamps nearest the camera, camera-relative
  LORD.length = 0;
  for (const l of LIGHTS) { const dx = l.x - ex, dy = l.y - ey, dz = l.z - ez, d = dx * dx + dy * dy + dz * dz; if (d < (l.r + 48) * (l.r + 48)) LORD.push([d, l]); }
  LORD.sort((a, b) => a[0] - b[0]);
  const n = Math.min(QA.lamps, LORD.length), t = performance.now() / 1000;
  for (let i = 0; i < n; i++) { const l = LORD[i][1], bob = l.orb ? Math.sin(t * 1.6 + l.ph) * 0.18 : 0;
    LP[i * 4] = l.x - ex; LP[i * 4 + 1] = l.y + bob - ey; LP[i * 4 + 2] = l.z - ez; LP[i * 4 + 3] = l.k;
    LC[i * 4] = l.c[0]; LC[i * 4 + 1] = l.c[1]; LC[i * 4 + 2] = l.c[2]; LC[i * 4 + 3] = l.r; }
  gl.uniform4fv(mp.u['uLP[0]'], LP); gl.uniform4fv(mp.u['uLC[0]'], LC); gl.uniform1i(mp.u.uNL, n); gl.uniform1f(mp.u.uLK, LAMPK);
}
// the floating orbs: small cubes of light, bobbing, glowing in their own colour (byte 6 = 120: see the vertex shader)
function emitOrbs(ex, ey, ez) {
  const t = performance.now() / 1000, W = T(0, 4);
  for (const l of LIGHTS) { if (!l.orb) continue;
    const dx = l.x - ex, dz = l.z - ez; if (dx * dx + dz * dz > 80 * 80) continue;
    const n0 = MBA.n, y = l.y + Math.sin(t * 1.6 + l.ph) * 0.18 - ey, s = 0.42, a = t * 0.9 + l.ph, ca = Math.cos(a) * s / 2, sa = Math.sin(a) * s / 2;
    const c = l.c, r = 255 * c[0] | 0, g = 255 * c[1] | 0, b = 255 * c[2] | 0, x = l.x - ex, z = l.z - ez;
    const P8 = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([px, py, pz]) => [x + px * ca - pz * sa, y + py * s / 2, z + px * sa + pz * ca]);
    for (const [a0, a1, a2, a3] of [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]])
      quad(MBA, ...P8[a0], ...P8[a1], ...P8[a2], ...P8[a3], W, 0, 1, 1, 1, 1, 0, 0, 0, r, g, b, 255, 15, 15);
    for (let k = n0; k < MBA.n; k++) MBA.u[(k * 7 + 5) * 4 + 6] = 120;
  }
}
function build() {
  const q = (x, y, z, id) => queueEdit(x, y, z, id, 0);
  const STONE_B = B('stone_bricks'), MOSSY_B = B('mossy_stone_bricks');
  // the spawn island: grass over dirt over stone, rough underneath like a floating island
  for (let x = -13; x < 14; x++) for (let z = 22; z < 44; z++) {
    if (onRing(x + .5, z + .5) || Math.hypot(x + .5, z + .5) < RING_IN) continue;
    const edge = Math.min(x + 13, 13 - x, z - 22, 43 - z);
    q(x, Y - 1, z, GRASS); q(x, Y - 2, z, DIRT);
    const deep = 2 + Math.floor(Math.min(edge, 6) * 0.8 + hash3(7, x, 0, z) % 3);
    for (let d = 3; d <= deep; d++) q(x, Y - d, z, d > 4 ? STONE : DIRT);
  }
  // the walkway round the arena, its glass rail on the inside, lanterns on posts
  for (let x = -22; x < 23; x++) for (let z = -22; z < 23; z++) {
    const r = Math.hypot(x + .5, z + .5);
    if (r >= RING_IN && r < RING_OUT) {
      const a = Math.atan2(z + .5, x + .5), stripe = Math.floor((a + PI) / TAU * 48) % 2;
      q(x, Y - 1, z, stripe ? B('spruce_planks') : B('dark_oak_planks')); q(x, Y - 2, z, STONE_B);
      if (r < RING_IN + 1) q(x, Y, z, B('white_stained_glass'));
      if (r > RING_OUT - 1.6) q(x, Y - 3, z, MOSSY_B);
    }
  }
  for (const [x, z, i] of [[-11, 24, 3], [12, 24, 6], [-11, 41, 1], [12, 41, 7]]) {   // lamp posts at the spawn island's corners
    q(x, Y, z, B('stripped_spruce_log')); q(x, Y + 1, z, B('stripped_spruce_log')); q(x, Y + 2, z, B('sea_lantern')); lamp(q, x, Y + 2, z, i, 16);
  }
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; orb(Math.cos(a) * 9 + .5, Y + 7, Math.sin(a) * 9 + .5, i * 2 + 1, 14); }   // over the arena
  for (let i = 0; i < 12; i++) {   // lantern posts on the outer edge (not where the island and the obby meet the ring)
    const a = i / 12 * TAU + PI / 12, x = Math.floor(Math.cos(a) * (RING_OUT - 1.2)), z = Math.floor(Math.sin(a) * (RING_OUT - 1.2));
    if (onLobby(x, z) || z > 14) continue;
    q(x, Y, z, B('stripped_spruce_log')); q(x, Y + 1, z, B('stripped_spruce_log')); q(x, Y + 2, z, B('sea_lantern'));
    lamp(q, x, Y + 2, z, i);
  }
  // the arena: a smooth round floor with a target in the middle, a stone underside tapering away
  const ACOL = [B('white_concrete'), B('light_gray_concrete')];
  for (let x = -12; x < 13; x++) for (let z = -12; z < 13; z++) {
    const r = Math.hypot(x + .5, z + .5);
    if (r >= ARENA_R + 0.5) continue;
    let id = ACOL[(Math.floor(r / 2)) % 2];
    if (r < 2.2) id = B('yellow_concrete'); else if (r > ARENA_R - 0.6) id = B('cyan_terracotta');
    q(x, Y - 1, z, id); q(x, Y - 2, z, STONE_B);
    for (let d = 3; d < 3 + Math.max(0, Math.floor((ARENA_R - r) * 0.7)); d++) q(x, Y - d, z, d % 3 ? STONE : MOSSY_B);
  }
  // JOIN and AFK: two pads ahead of the spawn, a darker frame round each
  const pad = (p, top, rim) => { for (let x = p.x0 - 1; x <= p.x1; x++) for (let z = p.z0 - 1; z <= p.z1; z++) q(x, Y - 1, z, x < p.x0 || x >= p.x1 || z < p.z0 || z >= p.z1 ? rim : top); };
  pad(PADS.join, B('lime_concrete'), B('green_concrete'));
  pad(PADS.afk, B('light_gray_concrete'), B('gray_concrete'));
  // a stone path from the spawn to the walkway
  for (let z = 20; z < 26; z++) for (let x = -1; x < 2; x++) if (!onRing(x + .5, z + .5) && Math.hypot(x + .5, z + .5) >= RING_IN) q(x, Y - 1, z, B('coarse_dirt'));
  for (let z = 31; z < 38; z++) for (let x = -1; x < 2; x++) q(x, Y - 1, z, B('coarse_dirt'));
  // trees and flowers on the island
  const tree = (x, z, h) => {
    for (let y = 0; y < h; y++) q(x, Y + y, z, LOG);
    for (let dy = h - 3; dy <= h + 1; dy++) { const rr = dy >= h ? 1 : 2;
      for (let dx = -rr; dx <= rr; dx++) for (let dz = -rr; dz <= rr; dz++) { if ((dx || dz || dy >= h) && !(Math.abs(dx) === rr && Math.abs(dz) === rr && dy !== h - 2)) q(x + dx, Y + dy, z + dz, LEAVES); } }
  };
  tree(-10, 40, 5); tree(10, 39, 6);
  const FLOWERS = [FLOWER, ROSE, B('cornflower'), B('oxeye_daisy'), B('pink_tulip'), B('allium'), B('red_tulip'), B('azure_bluet')];
  for (let i = 0; i < 70; i++) {
    const x = -12 + Math.floor(rnd() * 25), z = 23 + Math.floor(rnd() * 20);
    if (Math.abs(x) < 3 || (z >= 25 && z <= 31 && x >= -6 && x <= 6) || Math.hypot(x, z) < RING_OUT + 1) continue;
    if ((x === -10 && z === 40) || (x === 10 && z === 39)) continue;
    q(x, Y, z, FLOWERS[i % FLOWERS.length]);
  }
  buildCourse(q);
  buildBonus(q);
}

// ?studio: the spawn's piece of the island alone (clear of the Join and AFK pads), grass over dirt, rough underneath, a few flowers at the edge
function buildStudio() {
  const q = (x, y, z, id) => queueEdit(x, y, z, id, 0);
  const X0 = -6, X1 = 7, Z0 = 30, Z1 = 40;
  for (let x = X0; x < X1; x++) for (let z = Z0; z < Z1; z++) {
    const edge = Math.min(x - X0, X1 - 1 - x, z - Z0, Z1 - 1 - z);
    q(x, Y - 1, z, GRASS); q(x, Y - 2, z, DIRT);
    const deep = 2 + Math.floor(Math.min(edge, 4) * 0.8 + hash3(7, x, 0, z) % 3);
    for (let d = 3; d <= deep; d++) q(x, Y - d, z, d > 4 ? STONE : DIRT);
  }
  const FLOWERS = [FLOWER, ROSE, B('cornflower'), B('oxeye_daisy'), B('pink_tulip'), B('allium')];
  for (let i = 0; i < 18; i++) {
    const x = X0 + Math.floor(rnd() * (X1 - X0)), z = Z0 + Math.floor(rnd() * (Z1 - Z0));
    if (Math.abs(x + 0.5 - SPAWN[0]) < 3.5 && Math.abs(z + 0.5 - SPAWN[2]) < 3.5) continue;   // nothing at your feet
    q(x, Y, z, FLOWERS[i % FLOWERS.length]);
  }
}

// platforms on the block grid, spaced by the gap between their edges (what a jump has to clear), not their centres:
// a Roblox jump clears about 3 blocks on the level, so gaps are kept to about 2 (1.5 going up a block, 2.2 going down)
const rectGap = (a, b) => Math.hypot(Math.max(0, Math.abs(a.x - b.x) - (a.w + b.w) / 2), Math.max(0, Math.abs(a.z - b.z) - (a.d + b.d) / 2));
const snap = (v, w) => w % 2 ? Math.floor(v) + .5 : Math.round(v);
const GAP = dh => dh > 0 ? 1.4 : dh < 0 ? 2.1 : 1.8;
function nextPlat(prev, at, w, d, y, want) {   // at(s) → [x, z], s growing away from prev; the first spot whose gap is about want
  let best = null;
  for (let s = 0.3; s < 9; s += 0.05) {
    const [x, z] = at(s), c = { x: snap(x, w), z: snap(z, d), w, d, y, s }, g = rectGap(prev, c);
    if (g >= want - 0.25 && g <= want + 0.35) return c;
    if (g > want && (!best || g < best.g)) best = Object.assign(c, { g });
  }
  return best;
}
// the obby round the lobby: from the island's east edge, clockwise round the north, back to the island's west edge
function buildCourse(q) {
  const COL = ['red_concrete', 'orange_concrete', 'yellow_concrete', 'lime_concrete', 'light_blue_concrete', 'blue_concrete', 'purple_concrete', 'magenta_concrete'].map(B);
  const R = 31, START = { x: 14.5, z: 31.5, w: 3, d: 3, y: Y, cp: true }, FIN = { x: -14.5, z: 31.5, w: 3, d: 3, y: Y, fin: true, cp: true };
  const a0 = Math.atan2(START.z, START.x), aEnd = Math.atan2(FIN.z, FIN.x) - TAU;
  const put = (c, id) => { for (let dx = 0; dx < c.w; dx++) for (let dz = 0; dz < c.d; dz++) q(Math.floor(c.x - c.w / 2 + .5) + dx, c.y - 1, Math.floor(c.z - c.d / 2 + .5) + dz, id); COURSE.push(c); return c; };
  COURSE.length = 0;
  let prev = put(START, B('stone_bricks')), a = a0, i = 0;
  for (; i < 80; i++) {
    const t = (a0 - a) / (a0 - aEnd);
    if (t > 0.86 && prev.y === Y) break;                                    // the last stretch: straight to the finish
    const want = Y + Math.round(Math.sin(Math.min(1, t / 0.84) * PI) * 7), dh = Math.max(-1, Math.min(1, want - prev.y));
    const kind = i % 12 === 11 ? 'cp' : i % 5 === 3 ? 'wide' : i % 7 === 5 ? 'beam' : 'one';
    const along = Math.abs(Math.sin(a)) > .7;
    const [w, d] = kind === 'cp' ? [3, 3] : kind === 'wide' ? [2, 2] : kind === 'beam' ? (along ? [2, 1] : [1, 2]) : [1, 1];
    const r = R + Math.sin(i * 1.7) * 1.2, c = nextPlat(prev, s => [Math.cos(a - s / r) * r, Math.sin(a - s / r) * r], w, d, prev.y + dh, GAP(dh) + (rnd() - .5) * 0.2);
    if (!c) break;
    a -= c.s / r;
    prev = put(c, COL[i % COL.length]);
  }
  for (; rectGap(prev, FIN) > 2.2 && i < 120; i++) {   // stepping stones on the level, along a line to the finish
    const dx = FIN.x - prev.x, dz = FIN.z - prev.z, l = Math.hypot(dx, dz);
    const c = nextPlat(prev, s => [prev.x + dx / l * s, prev.z + dz / l * s], 1, 1, Y, GAP(0));
    if (!c) break; prev = put(c, COL[i % COL.length]);
  }
  put(FIN, GOLD_B);
  COURSE.forEach((c, k) => { if (k % 3 === 1) orb(c.x, c.y + 2.4, c.z, k); });   // orbs over every third platform
}

/* ---------------- the round's obby (built over the arena, taken away after) ---------------- */
function buildRoundObby() {
  clearRoundObby();
  const COL = ['pink_concrete', 'light_blue_concrete', 'lime_concrete', 'orange_concrete', 'purple_concrete'].map(B);
  // a ring that climbs over the arena: from the west edge, round and up (one turn: a second would pass overhead and
  // catch heads mid-jump), a different set of platforms each round
  const plats = [{ x: -9.5, z: .5, y: OBBY_Y, w: 3, d: 3, id: B('stone_bricks'), start: true }];
  let ang = PI, k = 0;
  const dir = Math.random() < .5 ? 1 : -1;
  while ((ang - PI) * dir < TAU * 0.9 && k++ < 40) {
    const p = plats[plats.length - 1], t = (ang - PI) * dir / (TAU * 0.9), r = 8.4 - t * 2.4;
    const dh = k % 2 === 0 ? 1 : Math.random() < .12 ? -1 : 0, y = clamp(p.y + dh, OBBY_Y, OBBY_Y + 8);
    const w = k % 6 === 4 ? 2 : 1, a0 = ang;
    const c = nextPlat(p, s => [Math.cos(a0 + dir * s / r) * r, Math.sin(a0 + dir * s / r) * r], w, w, y, GAP(y - p.y) + (Math.random() - .5) * .3);
    if (!c) break;
    ang = Math.atan2(c.z, c.x); while ((ang - a0) * dir < 0) ang += TAU * dir;
    c.id = COL[plats.length % COL.length]; plats.push(c);
  }
  const last = plats[plats.length - 1], ta = Math.atan2(last.z, last.x) + dir * PI / 2;
  const fin = nextPlat(last, s => [last.x + Math.cos(ta) * s, last.z + Math.sin(ta) * s], 3, 3, last.y, GAP(0));
  fin.id = GOLD_B; fin.fin = true; plats.push(fin);
  for (const p of plats) for (let dx = 0; dx < p.w; dx++) for (let dz = 0; dz < p.d; dz++) setBlock(Math.floor(p.x - p.w / 2 + .5) + dx, p.y - 1, Math.floor(p.z - p.d / 2 + .5) + dz, p.id, 0);
  ROUND_OBBY = plats;
}
function clearRoundObby() {
  for (const p of ROUND_OBBY) for (let dx = 0; dx < p.w; dx++) for (let dz = 0; dz < p.d; dz++) setBlock(Math.floor(p.x - p.w / 2 + .5) + dx, p.y - 1, Math.floor(p.z - p.d / 2 + .5) + dz, AIR, 0);
  ROUND_OBBY = [];
}
const onPlat = (e, p) => e.onGround && Math.abs(e.y - p.y) < 0.2 && Math.abs(e.x - p.x) < p.w / 2 + 0.3 && Math.abs(e.z - p.z) < p.d / 2 + 0.3;

/* ---------------- moving the Roblox way (NPCs; the player's copy is in playerTick) ---------------- */
function rbxMove(e, wx, wz, jump) {
  const l = Math.hypot(wx, wz); if (l > 1) { wx /= l; wz /= l; }
  e.px = e.x; e.py = e.y; e.pz = e.z; e.pwalk = e.walk; e.pbob = e.bob; e.pyaw = e.yaw;
  if (e.kbt > 0) { e.kbt--; e.mx = e.kbx; e.mz = e.kbz; e.kbx *= 0.82; e.kbz *= 0.82; }   // bumped: carried off for a moment
  else { e.mx += (wx * RBX.speed - e.mx) * RBX.accel; e.mz += (wz * RBX.speed - e.mz) * RBX.accel; }
  if (jump && e.onGround) { e.my = RBX.jump; e.onGround = false; }
  const dy = e.my - RBX.grav / 2, oy = e.y;
  moveEntity(e, e.mx, dy, e.mz, RBX.step);
  if (Math.abs((e.y - oy) - dy) > 1e-7) e.my = 0; else e.my = Math.max(-RBX.maxFall, e.my - RBX.grav);
  const d = Math.hypot(e.x - e.px, e.z - e.pz);
  e.walk += d * 0.6; e.bob += ((e.onGround ? Math.min(0.1, Math.hypot(e.mx, e.mz)) : 0) - e.bob) * 0.4;
  if (l > 0.1) e.yaw += angDelta(e.yaw, Math.atan2(-wx, -wz)) * 0.45;   // turn to face the way you go (AutoRotate)
}
// is there floor to walk on in a straight line from a to b (lobby level)?
function clearPath(ax, az, bx, bz) {
  const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5);
  for (let i = 0; i <= n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n;
    if (!SOL[getB(Math.floor(x), Y - 1, Math.floor(z))]) return false;
    const w = getB(Math.floor(x), Y, Math.floor(z)); if (w && SOL[w]) return false; }
  return true;
}
const groundAhead = (e, dx, dz) => {   // floor under the spot just ahead (a little below the feet)
  const l = Math.hypot(dx, dz) || 1, x = e.x + dx / l * 0.45, z = e.z + dz / l * 0.45;
  for (let y = Math.floor(e.y - 0.01); y >= Math.floor(e.y) - 1; y--) if (SOL[getB(Math.floor(x), y, Math.floor(z))]) return true;
  return false;
};

/* ---------------- the other players ---------------- */
const NAMES = ['PixelPip', 'BlockyBo', 'NovaNugget', 'TacoTurtle', 'SkyHopper', 'Mintyy', 'CraftyCam', 'JellyJam', 'BuilderBea', 'ZoomZed',
  'CocoaCube', 'RubyRun', 'Sproutling', 'MossyMax', 'LunaLeap', 'DinoDash'];
// the Grug Wardrobe (character/wardrobe/<id>/: shirt.webp and pants.webp templates, top.webp and bottom.webp pictures)
const OUTFITS = ["aerobics", "breton-stripe", "builder", "business", "camo-hoodie", "chef", "cyberpunk", "festive", "firefighter", "football", "hiker", "karate", "linen-suit", "look-flannel", "look-grug", "look-medic", "look-racer", "look-ranger", "look-scavenger", "look-skater", "look-snow-rider", "mechanic", "mummy", "pirate", "police", "pumpkin", "royal", "scientist", "skeleton", "star-captain", "techwear", "tie-dye", "tuxedo", "vampire", "velvet-blazer", "viking", "witch", "wizard", "zombie"];
const TONES = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac', '#d4a07a', '#a1665e', '#f5d0b0'];
const HAIR = ['#2b1d14', '#4a3020', '#8a5a2b', '#d8b26a', '#1b1b1b', '#b5462e', '#e9e0c8', '#5a3b8c'];
const KINDS = ['mc', 'r6', 'kn', 'mc', 'r6', 'mc', 'kn', 'r6', 'mc', 'r6', 'kn', 'mc', 'r6', 'mc'];
const NPCS = [];
const ACC_N = { eyewear: 15, earrings: 10, sound: 10, necklaces: 10, purses: 8, back: 8 };   // how many of each the bake made (acc/index.json)
const HEADK = new Set(['eyewear', 'earrings', 'sound']);
// a look of a player's own: Blockwear on a Minecraft character (a hat, sometimes hair), Clothing tab pieces on the others
function randomPieces(kind, round) {
  // the other players with the round head (most of them) always wear glasses, shades or goggles, and sometimes one
  // more head piece (earrings, headphones); a Blocky one may add a body piece too
  if (round) { const acc = { eyewear: Math.floor(Math.random() * ACC_N.eyewear) };
    if (Math.random() < .35) { const k = pick(['earrings', 'sound']); acc[k] = Math.floor(Math.random() * ACC_N[k]); }
    if (kind === 'r6' && Math.random() < .35) { const k = pick(['necklaces', 'purses', 'back']); acc[k] = Math.floor(Math.random() * ACC_N[k]); }
    return { acc }; }
  if (kind === 'mc') { const l = PIECES.hats || []; const hats = l.filter(h => h.kind === 'hat'), hair = l.filter(h => h.kind === 'hair');
    return { bw: { hat: Math.random() < .65 && hats.length ? pick(hats).id : null, hair: Math.random() < .3 && hair.length ? pick(hair).id : null } }; }
  const acc = {}, kinds = Object.keys(ACC_N).sort(() => Math.random() - .5).slice(0, 1 + (Math.random() < .5 ? 1 : 0));
  for (const k of kinds) acc[k] = Math.floor(Math.random() * ACC_N[k]);
  return { acc };
}
function randomLook(e) {
  return Object.assign({ outfit: pick(OUTFITS), shirt: pick(OUTFITS), pants: pick(OUTFITS), tone: e.look.tone, hair: Math.random() < .3 ? pick(HAIR) : e.look.hair }, randomPieces(e.kind, e.round));
}
function makeNpc(i) {
  const kind = KINDS[i % KINDS.length], o = OUTFITS[(i * 7) % OUTFITS.length];
  // roles: customizing (standing still, trying on looks), the obby, or wandering (and playing the rounds)
  const role = i % 7 === 3 || i === 12 ? 'custom' : i % 4 === 1 ? 'obby' : 'wander';
  const e = { id: i, name: NAMES[i % NAMES.length], kind,
    look: { outfit: o, shirt: o, pants: o, tone: TONES[i % TONES.length], hair: HAIR[(i * 3) % HAIR.length] },
    x: 0, y: Y, z: 0, px: 0, py: Y, pz: 0, mx: 0, my: 0, mz: 0, w: 0.6, h: 1.8, onGround: false, fall: 0, yaw: rnd() * TAU, pyaw: 0,
    walk: 0, pwalk: 0, bob: 0, pbob: 0, tex: null, ready: false, kn: null, t: 0, j: null, cyc: 30 + i * 9,
    role, joined: role === 'wander', goal: null, wait: rnd() * 60 | 0, cp: 0, at: 0, stuck: 0, frozen: 0, clipT: 0 };
  e.knBody = ['medium', 'feminine', 'large', 'small'][i % 4];
  e.round = (kind === 'mc' || kind === 'r6') && i % 4 !== 0;   // about three in four: the studio's round head (asked for once the world starts: askHeads)
  setPos(e, 0.5, Y, 38);
  return e;
}
function placeNpc(e) {
  const still = e.role === 'custom' || e.role === 'afk';
  for (let k = 0; k < 40; k++) {
    const x = still ? -12 + rnd() * 25 : -20 + rnd() * 40, z = still ? 35 + rnd() * 7 : -20 + rnd() * 62;
    if ((onLobby(x, z) || onRing(x, z)) && clearPath(x, z, x, z) && !(still && Math.abs(x) < 3)) { setPos(e, x, Y, z); return; }
  }
  setPos(e, 0.5 + (rnd() - .5) * 6, Y, 38);
}
function setPos(e, x, y, z) { e.x = e.px = x; e.y = e.py = y; e.z = e.pz = z; e.mx = e.my = e.mz = 0; e.fall = 0; }
// a customizing player tries on another look: a puff, and the new clothes (and hat) on
function restyle(e) {
  const look = randomLook(e);
  texFor(e.kind, look).then(t => { e.look = look; e.tex = t; smokePuff(e.x, e.y + 1.1, e.z, 5, 0.9); }).catch(() => {});
}

/* ---------------- the minigames ----------------
   A round about every half minute, in turn (December 2026, the owner's call: Spleef and four of our own, none a reskin):
   Tag (whoever's IT at the end loses), Spleef (break the snow under the others), Hot Potato (it goes off: you're out),
   Block Party (a colour is called: stand on it before the rest of the floor goes), the Obby (first three over a ring
   climbing round the arena), Rising Lava (climb a tower before the lava gets you), Musical Blocks (walk; when it's time,
   get onto one of the gold blocks: there's one too few) and King of the Hill (time on the top of a pyramid; everyone
   bumps everyone). Each game builds its pieces over the arena with setBlock and takes them away after (PLACED). */
const GAMES = ['tag', 'spleef', 'potato', 'party', 'obby', 'lava', 'chairs', 'koth'];
const TITLE = { tag: 'Tag', potato: 'Hot Potato', obby: 'Obby', spleef: 'Spleef', party: 'Block Party', lava: 'Rising Lava', chairs: 'Musical Blocks', koth: 'King of the Hill' };
const G = { phase: 'wait', t: 8, game: null, next: 0, list: [], it: null, cd: 0, fuse: 0, fin: [], out: [], banner: '', win: [], seq: 0, stun: 0 };
const me = { status: 'lobby', cp: -1, padAt: null, stun: 0 };   // 'lobby' | 'join' | 'afk'
const isMe = a => a === P;
const nameOf2 = a => isMe(a) ? 'You' : a.name;
function setStatus(st, quiet) {
  if (st === me.status) return;
  me.status = st;
  if (st !== 'join' && G.list.includes(P)) leaveRound(P);
  if (!quiet) { playSound('click'); }
  try { parent.postMessage({ type: 'grug-status', status: st }, '*'); } catch (e) {}
}
function participants() {
  const l = NPCS.filter(n => n.joined && n.ready);
  if (me.status === 'join' && mode === 'game') l.push(P);
  return l;
}
function arenaSpot(i, n) { const a = i / n * TAU + rnd(), r = 4 + rnd() * 4; return [Math.cos(a) * r, Y, Math.sin(a) * r]; }
const moveTo = (a, x, y, z) => { if (isMe(a)) { P.x = P.px = x; P.y = P.py = y; P.z = P.pz = z; P.mx = P.my = P.mz = 0; } else setPos(a, x, y, z); };

// blocks a round puts down (and what was there), put back after
const PLACED = [];
function put(x, y, z, id) { const old = getB(x, y, z); if (old === id) return; PLACED.push([x, y, z, old]); setBlock(x, y, z, id, 0); }
function clearPlaced() { for (let i = PLACED.length - 1; i >= 0; i--) { const [x, y, z, old] = PLACED[i]; setBlock(x, y, z, old, 0); } PLACED.length = 0; }
const DISK = r => { const o = []; for (let x = -12; x <= 12; x++) for (let z = -12; z <= 12; z++) if (Math.hypot(x + .5, z + .5) < r) o.push([x, z]); return o; };
const FLOOR_Y = 78, FLOOR = DISK(8.5);   // Spleef and Block Party: a floor over the arena (blocks at y 77); fall through and you're out
const floorSpot = () => { const c = pick(FLOOR); return [c[0] + .5, FLOOR_Y, c[1] + .5]; };
function out(a, how) {   // knocked out of the round
  if (!G.list.includes(a)) return;
  smokePuff(a.x, a.y + 1, a.z, how === 'lava' ? 24 : 12, 1); playSound(how === 'lava' ? 'fizz' : 'pop', a.x, a.y, a.z, 0.5);
  G.out.push(a); G.list = G.list.filter(x => x !== a); backToLobby(a);
}

/* Block Party's colours: wool, a name for the call, and how the call is coloured */
const PARTY = [['red_wool', 'Red', '#ff5a4a'], ['orange_wool', 'Orange', '#ff9a3a'], ['yellow_wool', 'Yellow', '#ffe14a'], ['lime_wool', 'Lime', '#9be338'],
  ['light_blue_wool', 'Light blue', '#7ac8ff'], ['blue_wool', 'Blue', '#4a7aff'], ['purple_wool', 'Purple', '#b27aff'], ['pink_wool', 'Pink', '#ff8ad0']];
function paintParty() {
  const ids = PARTY.map(c => B(c[0])), want = B(PARTY[G.pc][0]);
  const patch = {}, key = (x, z) => (x >> 1) + ',' + (z >> 1);
  for (const [x, z] of FLOOR) { const k = key(x + 20, z + 20); if (patch[k] === undefined) patch[k] = Math.random() < 0.16 ? want : pick(ids); put(x, FLOOR_Y - 1, z, patch[k]); }
}
/* Rising Lava's tower: a spiral of platforms, one block up each, round the middle, to a gold top */
let LAVA_PATH = [];
function buildLavaTower() {
  const COL = ['orange_concrete', 'yellow_concrete', 'white_concrete', 'light_gray_concrete'].map(B);
  const a0 = Math.random() * TAU, dir = Math.random() < .5 ? 1 : -1;
  const first = { x: Math.floor(Math.cos(a0) * 7.5) + .5, z: Math.floor(Math.sin(a0) * 7.5) + .5, y: Y + 1, w: 3, d: 3 };
  const plats = [first]; let ang = a0;
  for (let k = 0; k < 18; k++) {
    const p = plats[plats.length - 1], r = 7.5 - k * 0.14, a1 = ang;
    const c = nextPlat(p, s => [Math.cos(a1 + dir * s / r) * r, Math.sin(a1 + dir * s / r) * r], k % 4 === 3 ? 2 : 1, k % 4 === 3 ? 2 : 1, p.y + 1, GAP(1));
    if (!c) break; ang = Math.atan2(c.z, c.x); while ((ang - a1) * dir < 0) ang += TAU * dir; plats.push(c);
  }
  const last = plats[plats.length - 1], ta = Math.atan2(last.z, last.x) + dir * PI / 2;
  const top = nextPlat(last, s => [last.x + Math.cos(ta) * s, last.z + Math.sin(ta) * s], 3, 3, last.y + 1, GAP(1)); top.fin = true; plats.push(top);
  plats.forEach((p, i) => { for (let dx = 0; dx < p.w; dx++) for (let dz = 0; dz < p.d; dz++) put(Math.floor(p.x - p.w / 2 + .5) + dx, p.y - 1, Math.floor(p.z - p.d / 2 + .5) + dz, p.fin ? GOLD_B : COL[i % COL.length]); });
  LAVA_PATH = plats;
}
/* King of the Hill: a stepped pyramid with a gold top */
const HILL_TOP = Y + 4;
function buildHill() {
  const L = ['blue_concrete', 'cyan_concrete', 'light_blue_concrete'].map(B);
  for (let k = 0; k < 4; k++) { const h = 4 - k; for (let x = -h; x <= h; x++) for (let z = -h; z <= h; z++) put(x, Y + k, z, k === 3 ? GOLD_B : L[k]); }
}
const onHill = a => a.onGround && a.y >= HILL_TOP - 0.1 && Math.abs(a.x - .5) < 1.8 && Math.abs(a.z - .5) < 1.8;
function knock(a, nx, nz, k) {   // a bump: pushed away for a few ticks, a little hop
  if (isMe(a)) { P.kbx = nx * k; P.kbz = nz * k; P.kbt = 7; if (P.onGround) P.my = 0.3; }
  else { a.kbx = nx * k; a.kbz = nz * k; a.kbt = 7; if (a.onGround) a.my = 0.3; }
}

function startRound() {
  G.game = GAMES[G.next++ % GAMES.length]; G.list = participants(); G.meIn = G.list.includes(P); G.fin = []; G.out = []; G.win = []; G.it = null; G.cd = 0; G.stun = 0; G.seq++;
  if (G.list.length < 3) { G.phase = 'wait'; G.t = 5; return; }
  G.phase = 'round';
  const gm = G.game;
  if (gm === 'obby') { buildRoundObby(); G.t = 45; }
  else if (gm === 'spleef') { for (const [x, z] of FLOOR) put(x, FLOOR_Y - 1, z, SNOW_B); G.t = 60; }
  else if (gm === 'party') { G.pc = Math.random() * PARTY.length | 0; G.bp = { stage: 'show', t: 4.5, beat: 0 }; paintParty(); G.t = 90; }
  else if (gm === 'lava') { buildLavaTower(); G.lavaY = Y - 0.2; G.grace = 4; G.t = 80; }
  else if (gm === 'chairs') { G.mc = { stage: 'walk', t: 3 + Math.random() * 4 }; G.pads = []; G.t = 120; }
  else if (gm === 'koth') { buildHill(); G.score = new Map(); G.t = 45; }
  else G.t = gm === 'tag' ? 45 : 70;
  G.list.forEach((a, i) => toRound(a, i));
  if (gm === 'tag' || gm === 'potato') { G.it = pick(G.list); stun(G.it); }
  if (gm === 'potato') G.fuse = 9 + Math.random() * 5;
  playSound('click');
}
function toRound(a, i) {
  a.onPath = G.game === 'obby'; a.at = 0; a.cp = 0; a.goal = null;
  const n = G.list.length || 1, ang = i / n * TAU;
  let x, z, y;
  if (G.game === 'obby') { const s = ROUND_OBBY[0]; x = s.x + (Math.random() - .5) * 2; z = s.z + (Math.random() - .5) * 2; y = s.y; }
  else if (G.game === 'spleef' || G.game === 'party') [x, y, z] = floorSpot();
  else if (G.game === 'chairs') [x, y, z] = [Math.cos(ang) * 6, Y, Math.sin(ang) * 6];
  else if (G.game === 'koth') [x, y, z] = [Math.cos(ang) * 8.5, Y, Math.sin(ang) * 8.5];
  else if (G.game === 'lava') [x, y, z] = [Math.cos(ang) * 3, Y, Math.sin(ang) * 3];
  else [x, y, z] = arenaSpot(i, n);
  if (isMe(a)) { P.x = P.px = x; P.y = P.py = y; P.z = P.pz = z; P.mx = P.my = P.mz = 0; P.yaw = Math.atan2(x, z); P.byaw = P.pbyaw = P.yaw; }
  else { setPos(a, x, y, z); a.at = 0; a.stuck = 0; }
}
function backToLobby(a) {
  const x = -6 + Math.random() * 13, z = 24 + Math.random() * 3;
  a.onPath = false; a.at = 0; a.cp = 0;
  if (isMe(a)) { P.x = P.px = x; P.y = P.py = Y; P.z = P.pz = z; P.mx = P.my = P.mz = 0; }
  else { setPos(a, x, Y, z); a.goal = null; a.frozen = 0; }
}
function leaveRound(a) { G.list = G.list.filter(x => x !== a); if (G.it === a) G.it = G.list.length ? pick(G.list) : null; backToLobby(a); }
function endRound(win) {
  G.phase = 'results'; G.t = 5; G.win = win;
  if (G.game === 'obby') clearRoundObby();
  clearPlaced(); LAVA_PATH = []; G.lavaY = null; G.pads = [];
  const iWon = win.includes(P);
  G.banner = !win.length ? 'Nobody won' : iWon ? 'You win!' : win.length > 2 ? 'Winners!' : (win.map(nameOf2).join(' & ') + (win.length > 1 ? ' win!' : ' wins!'));
  if (iWon) playSound('pop');
  if (G.meIn && GR()) pay(GR().EARN.played + (iWon ? GR().EARN.won : 0), iWon ? 'won' : 'played');
}
/* becoming it stuns you for STUN ticks (2 seconds): you can't move, nobody can be tagged, and the round's clock and the
   potato's fuse wait (the owner's call) */
const STUN = 40;
function stun(a) { G.stun = STUN; if (isMe(a)) me.stun = STUN; else a.frozen = STUN; }
const stunned = () => me.stun > 0;
function breakSnow(x, z) {   // Spleef: a block of the snow floor goes
  if (getB(x, FLOOR_Y - 1, z) !== SNOW_B) return false;
  setBlock(x, FLOOR_Y - 1, z, AIR, 0); breakParticles(x, FLOOR_Y - 1, z, SNOW_B, 0); playSound('dig:cloth', x, FLOOR_Y, z, 0.6);
  return true;
}
function roundTick() {
  const dt = TICK;
  if (me.stun > 0) me.stun--;
  if (G.phase === 'round' && G.stun > 0) G.stun--; else G.t -= dt;
  if (G.phase === 'wait' || G.phase === 'intermission') {
    if (G.t <= 0) startRound();
    return;
  }
  if (G.phase === 'results') {
    if (G.t <= 0) { G.list.forEach(backToLobby); G.list = []; G.it = null; G.phase = 'intermission'; G.t = 14; }
    return;
  }
  const gm = G.game;
  // falling: out in Spleef, Block Party and Rising Lava; back in anywhere else
  for (const a of G.list.slice()) {
    if (gm === 'spleef' || gm === 'party') { if (a.y < FLOOR_Y - 1.6) out(a); continue; }
    if (gm === 'lava') { if (G.lavaY != null && a.y < G.lavaY - 0.1) out(a, 'lava'); continue; }
    if (a.y > FALL_Y + 10 && !(gm === 'obby' && a.y < OBBY_Y - 3 && a.onGround)) continue;
    if (gm === 'obby') toRound(a, 0); else { const s = arenaSpot(Math.random() * 8 | 0, 8); moveTo(a, s[0], s[1], s[2]); }
  }
  if (G.cd > 0) G.cd -= dt;
  if ((gm === 'tag' || gm === 'potato') && G.it) {
    for (const a of G.list) {
      if (a === G.it || G.cd > 0 || G.stun > 0) continue;
      if (Math.hypot(a.x - G.it.x, a.z - G.it.z) < 0.95 && Math.abs(a.y - G.it.y) < 1.6) {
        G.it = a; G.cd = 1; stun(a); playSound('pop', a.x, a.y, a.z, 0.6);
        smokePuff(a.x, a.y + 1, a.z, 6, 0.6); break;
      }
    }
  }
  if (gm === 'potato' && G.it && !(G.stun > 0)) {
    G.fuse -= dt;
    if (G.fuse <= 0) {
      const h = G.it; smokePuff(h.x, h.y + 1.2, h.z, 30, 1.4); playSound('explode', h.x, h.y, h.z, 0.5);
      G.out.push(h); G.list = G.list.filter(x => x !== h); backToLobby(h);
      if (G.list.length <= 1) return endRound(G.list.slice());
      G.it = pick(G.list); G.fuse = 7 + Math.random() * 5; G.cd = 1; stun(G.it);
    }
  }
  if (gm === 'obby') {
    const fin = ROUND_OBBY[ROUND_OBBY.length - 1];
    for (const a of G.list) if (!G.fin.includes(a) && fin && onPlat(a, fin)) { G.fin.push(a); playSound('pop', a.x, a.y, a.z, 0.5); }
    if (G.fin.length >= Math.min(3, G.list.length)) return endRound(G.fin.slice());
  }
  if (gm === 'spleef') {
    if (G.t < 35 && W.tick % 6 === 0) { const c = pick(FLOOR); breakSnow(c[0], c[1]); }   // after a while the snow starts to go by itself
    if (G.list.length <= 1) return endRound(G.list.slice());
  }
  if (gm === 'party') {
    const bp = G.bp; bp.t -= dt;
    if (bp.t <= 0) {
      if (bp.stage === 'show') {   // everything but the called colour goes
        const want = B(PARTY[G.pc][0]);
        for (const [x, z] of FLOOR) if (getB(x, FLOOR_Y - 1, z) !== want) setBlock(x, FLOOR_Y - 1, z, AIR, 0);
        bp.stage = 'drop'; bp.t = 2.2; playSound('pop');
      } else {                     // a new floor and a new colour, a little faster each time
        if (G.list.length <= 1 || bp.beat >= 9) return endRound(G.list.slice());
        bp.beat++; G.pc = Math.random() * PARTY.length | 0; paintParty(); bp.stage = 'show'; bp.t = Math.max(1.7, 4.5 - bp.beat * 0.35);
      }
    }
    if (G.list.length === 0) return endRound([]);
  }
  if (gm === 'lava') {
    if (G.grace > 0) G.grace -= dt; else G.lavaY += dt / 1.45;   // a block every 1.45 seconds
    const top = LAVA_PATH[LAVA_PATH.length - 1];
    if (!G.list.length) return endRound([]);
    if (top && G.lavaY >= top.y - 1.5) return endRound(G.list.filter(a => a.y >= top.y - 0.2));
  }
  if (gm === 'chairs') {
    const mc = G.mc; mc.t -= dt;
    if (mc.stage === 'sit') for (const a of G.list) {
      if (!a.onGround) continue;
      const pad = G.pads.find(p => p.x === Math.floor(a.x) && p.z === Math.floor(a.z));
      if (pad && !pad.who && !G.pads.some(p => p.who === a)) { pad.who = a; playSound('click', a.x, a.y, a.z, 0.5); }
    }
    if (mc.t <= 0) {
      if (mc.stage === 'walk') {   // the music stops: one gold block fewer than players
        const cells = DISK(9).filter(([x, z]) => Math.hypot(x + .5, z + .5) > 2.5).sort(() => Math.random() - .5);
        G.pads = cells.slice(0, Math.max(1, G.list.length - 1)).map(([x, z]) => ({ x, z, who: null }));
        for (const p of G.pads) put(p.x, Y - 1, p.z, GOLD_B);
        mc.stage = 'sit'; mc.t = 3.2; playSound('pop');
      } else {                     // whoever has no block is out
        for (const a of G.list.slice()) if (!G.pads.some(p => p.who === a)) out(a);
        clearPlaced(); G.pads = [];
        if (G.list.length <= 1) return endRound(G.list.slice());
        mc.stage = 'walk'; mc.t = 3 + Math.random() * 4;
      }
    }
  }
  if (gm === 'koth') {
    for (const a of G.list) if (onHill(a)) G.score.set(a, (G.score.get(a) || 0) + dt);
    // bumps: two players who run into each other both get knocked back
    for (let i = 0; i < G.list.length; i++) for (let j = i + 1; j < G.list.length; j++) {
      const a = G.list[i], b = G.list[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
      if (d < 0.7 && d > 1e-4 && Math.abs(a.y - b.y) < 1.4 && !(a.kbt > 0) && !(b.kbt > 0)) { knock(a, -dx / d, -dz / d, 0.42); knock(b, dx / d, dz / d, 0.42); playSound('pop', a.x, a.y, a.z, 0.4); }
    }
  }
  if (G.t <= 0) {
    if (gm === 'tag' || gm === 'potato') endRound(G.list.filter(a => a !== G.it));
    else if (gm === 'koth') { let best = 0; for (const v of G.score.values()) best = Math.max(best, v); endRound(best > 0 ? G.list.filter(a => (G.score.get(a) || 0) >= best - 0.01) : []); }
    else if (gm === 'obby') endRound(G.fin.slice());
    else endRound(G.list.slice());
  }
}
// what the other players do in each round: [wx, wz, jump]
function roundAI(e) {
  const gm = G.game;
  if (gm === 'tag' || gm === 'potato') {
    let wx = 0, wz = 0, jump = false;
    const it = G.it;
    if (it === e) {
      if (!e.tgt || e.tgt === e || !G.list.includes(e.tgt) || --e.tgtT <= 0) { e.tgt = chooseTarget(e); e.tgtT = 50 + (Math.random() * 50 | 0); }
      const best = e.tgt;
      if (best) { wx = best.x + best.mx * 6 - e.x; wz = best.z + best.mz * 6 - e.z; } }
    else if (it) { const dx = e.x - it.x, dz = e.z - it.z, d = Math.hypot(dx, dz) || 1;
      if (d < 7) { wx = dx / d + Math.sin(e.id + W.tick * 0.05) * 0.6; wz = dz / d + Math.cos(e.id + W.tick * 0.05) * 0.6; } else { wx = Math.sin(e.id * 3 + W.tick * 0.02); wz = Math.cos(e.id * 3 + W.tick * 0.02); } }
    const r = Math.hypot(e.x, e.z); if (r > ARENA_R - 2.2) { const k = (r - (ARENA_R - 2.2)) * 1.4; wx -= e.x / r * k; wz -= e.z / r * k; }
    if (e.onGround && Math.random() < 0.02) jump = true;
    return [wx, wz, jump];
  }
  if (gm === 'obby') return followPath(e, ROUND_OBBY, 0.92);
  if (gm === 'lava') return followPath(e, LAVA_PATH, 0.8 + (e.id % 4) * 0.04);
  const goTo = (x, z) => [x - e.x, z - e.z, !!(e.collidedH && e.onGround)];
  if (gm === 'spleef') {
    // dig under someone nearby now and then; otherwise wander the snow (the edge guard keeps them out of the holes)
    if (--e.dig <= 0 || !(e.dig > -1)) {
      e.dig = 22 + (Math.random() * 30 | 0);
      let near = null, bd = 5; for (const a of G.list) { if (a === e) continue; const d = Math.hypot(a.x - e.x, a.z - e.z); if (d < bd) { bd = d; near = a; } }
      if (near && (near !== P || Math.random() < 0.5)) breakSnow(Math.floor(near.x + near.mx * 4), Math.floor(near.z + near.mz * 4));
    }
    if (!e.goal || Math.hypot(e.goal[0] - e.x, e.goal[1] - e.z) < 0.6 || getB(Math.floor(e.goal[0]), FLOOR_Y - 1, Math.floor(e.goal[1])) !== SNOW_B) {
      const c = pick(FLOOR); e.goal = getB(c[0], FLOOR_Y - 1, c[1]) === SNOW_B ? [c[0] + .5, c[1] + .5] : null; }
    return e.goal ? [e.goal[0] - e.x, e.goal[1] - e.z, false] : [0, 0, false];
  }
  if (gm === 'party') {
    if (G.bp.stage !== 'show') return [0, 0, false];
    if (e.bpSeq !== G.bp.beat) { e.bpSeq = G.bp.beat; e.react = 4 + (Math.random() * 18 | 0); e.goal = null; }
    if (e.react > 0) { e.react--; return [0, 0, false]; }
    if (!e.goal) {
      const want = Math.random() < 0.08 ? B(pick(PARTY)[0]) : B(PARTY[G.pc][0]);   // now and then, the wrong colour
      let best = null, bd = 1e9;
      for (const [x, z] of FLOOR) if (getB(x, FLOOR_Y - 1, z) === want) { const d = Math.hypot(x + .5 - e.x, z + .5 - e.z); if (d < bd) { bd = d; best = [x + .5, z + .5]; } }
      e.goal = best || [e.x, e.z];
    }
    const d = Math.hypot(e.goal[0] - e.x, e.goal[1] - e.z);
    return d < 0.25 ? [0, 0, false] : [e.goal[0] - e.x, e.goal[1] - e.z, false];
  }
  if (gm === 'chairs') {
    if (G.mc.stage === 'walk') { const a = Math.atan2(e.z, e.x) + 0.35; return goTo(Math.cos(a) * 6, Math.sin(a) * 6); }
    const mine = G.pads.find(p => p.who === e); if (mine) return goTo(mine.x + .5, mine.z + .5).map((v, i) => i < 2 && Math.hypot(mine.x + .5 - e.x, mine.z + .5 - e.z) < 0.2 ? 0 : v);
    if (e.mcSeq !== G.seq + ':' + G.pads.length + G.out.length) { e.mcSeq = G.seq + ':' + G.pads.length + G.out.length; e.react = 3 + (Math.random() * 14 | 0); }
    if (e.react > 0) { e.react--; return [0, 0, false]; }
    let best = null, bd = 1e9; for (const p of G.pads) { if (p.who) continue; const d = Math.hypot(p.x + .5 - e.x, p.z + .5 - e.z); if (d < bd) { bd = d; best = p; } }
    return best ? goTo(best.x + .5, best.z + .5) : [0, 0, false];
  }
  if (gm === 'koth') {
    // up the hill; on top, go for whoever else is up there
    let tx = 0.5, tz = 0.5;
    if (onHill(e)) { let near = null, bd = 3; for (const a of G.list) { if (a === e || !onHill(a)) continue; const d = Math.hypot(a.x - e.x, a.z - e.z); if (d < bd) { bd = d; near = a; } } if (near) { tx = near.x; tz = near.z; } else { tx = 0.5 + Math.sin(W.tick * 0.07 + e.id) * 0.8; tz = 0.5 + Math.cos(W.tick * 0.05 + e.id) * 0.8; } }
    return [tx - e.x, tz - e.z, !!(e.collidedH && e.onGround) || (Math.random() < 0.01 && e.onGround)];
  }
  return [0, 0, false];
}
// Spleef for you: click (or tap) the snow to break it, within reach
// the ray under a point of the screen (this page's coordinates): [where it starts, its direction], in the world
function rayAt(cx, cy) {
  if (!pvRot) return null;
  const r = glCanvas.getBoundingClientRect(), nx = (cx - r.left) / r.width * 2 - 1, ny = 1 - (cy - r.top) / r.height * 2, m = m4inv(pvRot);
  const un = (z) => { const x = m[0] * nx + m[4] * ny + m[8] * z + m[12], y = m[1] * nx + m[5] * ny + m[9] * z + m[13], zz = m[2] * nx + m[6] * ny + m[10] * z + m[14], w = m[3] * nx + m[7] * ny + m[11] * z + m[15]; return [x / w, y / w, zz / w]; };
  const a = un(-1), b = un(1), l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  return [[camPos[0] + a[0], camPos[1] + a[1], camPos[2] + a[2]], [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l]];
}
function pickAt(cx, cy) {
  if (!pvRot) return null;
  const r = glCanvas.getBoundingClientRect(), nx = (cx - r.left) / r.width * 2 - 1, ny = 1 - (cy - r.top) / r.height * 2, m = m4inv(pvRot);
  const un = (z) => { const x = m[0] * nx + m[4] * ny + m[8] * z + m[12], y = m[1] * nx + m[5] * ny + m[9] * z + m[13], zz = m[2] * nx + m[6] * ny + m[10] * z + m[14], w = m[3] * nx + m[7] * ny + m[11] * z + m[15]; return [x / w, y / w, zz / w]; };
  const a = un(-1), b = un(1), l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l];
  for (let t = 0; t < 40; t += 0.04) { const x = Math.floor(camPos[0] + a[0] + d[0] * t), y = Math.floor(camPos[1] + a[1] + d[1] * t), z = Math.floor(camPos[2] + a[2] + d[2] * t), id = getB(x, y, z); if (id && SOL[id]) return [x, y, z, id]; }
  return null;
}
function spleefClick(cx, cy) {
  if (!(G.phase === 'round' && G.game === 'spleef' && G.list.includes(P))) return false;
  const hit = pickAt(cx, cy); if (!hit || hit[3] !== SNOW_B || hit[1] !== FLOOR_Y - 1) return false;
  if (Math.hypot(hit[0] + .5 - P.x, hit[2] + .5 - P.z) > 6) return false;
  return breakSnow(hit[0], hit[2]);
}
// Rising Lava: the lava itself, a sheet of the lava texture over the arena at its height, drawn in the light it gives
function emitLava(ex, ey, ez) {
  if (!(G.phase === 'round' && G.game === 'lava' && G.lavaY != null)) return;
  const t = BL[LAVA].tex[3], y = G.lavaY - ey;
  for (const [x, z] of DISK(12.2)) quad(MBA, x - ex, y, z - ez, x - ex, y, z + 1 - ez, x + 1 - ex, y, z + 1 - ez, x + 1 - ex, y, z - ez, t, 0, 0, 0, 1, 1, 1, 1, 0, 255, 255, 255, 255, 15, 15);
}

/* ---------------- what each other player does ---------------- */
function npcTick(e) {
  if (!e.ready) return;
  let wx = 0, wz = 0, jump = false;
  const inRound = G.phase === 'round' && G.list.includes(e);
  if (e.frozen > 0) { e.frozen--; }
  else if (inRound) {
    [wx, wz, jump] = roundAI(e);
  } else if (e.role === 'custom') {
    e.yaw += 0.02;   // turning round slowly, as on an editor's turntable, trying one look after another
    if (--e.cyc <= 0) { e.cyc = 44 + (Math.random() * 30 | 0); restyle(e); }
  } else if (e.role === 'afk') {
    if (W.tick % 200 === e.id) e.yaw += (Math.random() - .5);
  } else if (e.role === 'obby') {
    [wx, wz, jump] = followPath(e, COURSE, 0.86 + (e.id % 3) * 0.05);
    if (e.cp >= COURSE.length - 1) { e.role = 'wander'; e.cp = 0; e.at = 0; e.onPath = false; e.goal = null; e.wait = 100 + Math.random() * 300 | 0; }
  } else {
    // wander the island and the walkway; now and then a jump, like players do
    if (e.wait > 0) { e.wait--; if (e.wait === 0 && e.id % 4 === 1 && clearPath(e.x, e.z, COURSE[0].x - 1.2, COURSE[0].z)) { e.role = 'obby'; e.cp = 0; e.at = 0; e.onPath = false; } }
    else {
      if (!e.goal) for (let k = 0; k < 12 && !e.goal; k++) {
        const near = G.phase === 'intermission' && e.joined;
        const x = near ? -7 + Math.random() * 15 : -20 + Math.random() * 40, z = near ? 22 + Math.random() * 10 : -20 + Math.random() * 62;
        if ((onLobby(x, z) || onRing(x, z)) && clearPath(e.x, e.z, x, z)) e.goal = [x, z];
      }
      if (e.goal) { wx = e.goal[0] - e.x; wz = e.goal[1] - e.z; const d = Math.hypot(wx, wz);
        if (d < 0.6) { e.goal = null; e.wait = 20 + Math.random() * 80 | 0; wx = wz = 0; }
        if (e.collidedH && e.onGround) jump = true; }
      if (e.onGround && Math.random() < 0.006) jump = true;
    }
  }
  // don't walk off the edge by mistake (the obby is the only place for jumps into the void)
  if (!e.onPath && e.onGround && (wx || wz) && !groundAhead(e, wx, wz)) { wx = wz = 0; e.goal = null; }
  rbxMove(e, wx, wz, jump);
  if (e.y < FALL_Y) {
    if (e.role === 'obby' && !inRound) { const c = COURSE[0]; setPos(e, c.x, c.y, c.z); e.cp = 0; e.at = 0; e.onPath = true; }
    else if (!inRound) { e.role = 'wander'; e.onPath = false; placeNpc(e); }
  }
}
/* the one who's it picks someone to chase and keeps after them a few seconds: the nearest other player, or you about a
   fifth of the time (the owner's call: not you nearly every time), more the closer you are */
function chooseTarget(e) {
  let near = null, bd = 1e9;
  for (const a of G.list) { if (a === e || a === P) continue; const d = Math.hypot(a.x - e.x, a.z - e.z); if (d < bd) { bd = d; near = a; } }
  if (G.list.includes(P)) {
    const dp = Math.hypot(P.x - e.x, P.z - e.z), chance = Math.min(0.85, 0.2 + Math.max(0, 5 - dp) / 5 * 0.65);
    if (!near || Math.random() < chance) return P;
  }
  return near;
}
const cpBefore = (path, i) => { for (let k = Math.min(i, path.length - 1); k >= 0; k--) if (path[k].cp || path[k].start) return path[k]; return path[0]; };
// run a course of platforms: aim at the next one, jump off the edge (or up to a higher one), steer in the air
function followPath(e, path, skill) {
  if (!path.length) return [0, 0, false];
  if (e.at == null) e.at = 0;
  if (e.at === 0 && !onPlat(e, path[0]) && !e.onPath) return [path[0].x - e.x, path[0].z - e.z, !!(e.collidedH && e.onGround)];
  e.onPath = true;
  for (let k = Math.max(0, e.at - 1); k < Math.min(path.length, e.at + 3); k++) if (onPlat(e, path[k]) && k >= e.at) { e.at = k; e.cp = Math.max(e.cp, k); e.stuck = 0; }
  const nx = path[Math.min(e.at + 1, path.length - 1)], cur = path[e.at];
  if (e.at >= path.length - 1) return [cur.x - e.x, cur.z - e.z, false];
  let wx = nx.x - e.x, wz = nx.z - e.z;
  const d = Math.hypot(wx, wz);
  let jump = false;
  if (e.onGround && onPlat(e, cur)) {
    const edge = !groundAhead(e, wx, wz), up = nx.y > e.y + 0.5;
    if (edge || (up && d < 2.6) || e.collidedH) jump = true;
    else if (d > 2.8 && Math.random() < (1 - skill) * 0.08) jump = true;   // a slip: jumps too early now and then, and may fall short
  }
  if (++e.stuck > 240) { e.stuck = 0; const c = cpBefore(path, e.cp); setPos(e, c.x, c.y, c.z); e.at = path.indexOf(c); }
  return [wx, wz, jump];
}

/* ---------------- textures: each other player's own picture ---------------- */
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function glTex(c, smooth) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (smooth) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); }
  else { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  return t;
}
// a Wardrobe piece's Roblox template: the Looks keep theirs in character/looks/<name>/ as PNGs
const tplUrl = (id, part) => /^look-/.test(id) ? `/character/looks/${id.slice(5)}/${part}.png` : `/character/wardrobe/${id}/${part}.webp`;
// each look's picture is made once and kept: kind + clothes + skin + hair
const TEX = new Map();
function texFor(kind, look) {
  const key = kind === 'mc' ? `mc|${look.outfit}|${look.tone}|${look.hair}` : `r6|${look.shirt}|${look.pants}|${look.tone}|${look.hair}`;
  if (!TEX.has(key)) TEX.set(key, kind === 'mc' ? mcTexture(look) : r6Texture(look));
  return TEX.get(key);
}
// Minecraft: skin colour, the Wardrobe outfit converted to the skin layout, a face and hair
async function mcTexture(look) {
  const c = cnv(64, 64), x = c.getContext('2d');
  x.fillStyle = look.tone;
  for (const p of Object.values(SK_UV)) for (const f of Object.values(p)) x.fillRect(f[0], f[1], f[2], f[3]);
  try { x.drawImage(await loadImg(`/agents/minecraft/skins/${look.outfit}-64.png`), 0, 0); } catch (err) {}
  x.fillStyle = look.hair;
  x.fillRect(8, 0, 8, 8); x.fillRect(8, 8, 8, 2); x.fillRect(0, 8, 8, 4); x.fillRect(16, 8, 8, 4); x.fillRect(24, 8, 8, 7);
  x.fillStyle = '#fff'; x.fillRect(9, 12, 2, 1); x.fillRect(13, 12, 2, 1);
  x.fillStyle = '#3b2a6b'; x.fillRect(10, 12, 1, 1); x.fillRect(13, 12, 1, 1);
  x.fillStyle = 'rgba(80,30,20,.55)'; x.fillRect(11, 14, 2, 1);
  return glTex(c, false);
}
// blocky and Kenney: the shirt and pants templates (shirt over pants on the torso, skin under both), and a blocky head
const TW = 585, TH = 559, HEADY = TH * 2, HS = 96;   // the head's six faces in a row under the two templates
const TORSO = { F: [231, 74, 128, 128], B: [427, 74, 128, 128], R: [165, 74, 64, 128], L: [361, 74, 64, 128], U: [231, 8, 128, 64], D: [231, 204, 128, 64] };
const RLIMB = { L: [19, 355, 64, 128], B: [85, 355, 64, 128], R: [151, 355, 64, 128], F: [217, 355, 64, 128], U: [217, 289, 64, 64], D: [217, 485, 64, 64] };
const LLIMB = { F: [308, 355, 64, 128], L: [374, 355, 64, 128], B: [440, 355, 64, 128], R: [506, 355, 64, 128], U: [308, 289, 64, 64], D: [308, 485, 64, 64] };
const HEAD_UV = Object.fromEntries(['F', 'B', 'L', 'R', 'U', 'D'].map((f, i) => [f, [i * HS, HEADY, HS, HS]]));
const off = (uv, dy) => Object.fromEntries(Object.entries(uv).map(([k, r]) => [k, [r[0], r[1] + dy, r[2], r[3]]]));
async function r6Texture(look) {
  const c = cnv(TW, HEADY + HS), x = c.getContext('2d');
  const get = (id, part) => id ? loadImg(tplUrl(id, part)).catch(() => null) : null;
  const [shirt, pants] = await Promise.all([get(look.shirt, 'shirt'), get(look.pants, 'pants')]);
  x.fillStyle = look.tone; x.fillRect(0, 0, TW, HEADY + HS);
  if (pants) { x.drawImage(pants, 0, 0, TW, TH); x.drawImage(pants, 0, TH, TW, TH); }
  if (shirt) x.drawImage(shirt, 0, 0, TW, TH);
  // the head: skin, hair over the top and round the back, a face on the front
  for (const [f, r] of Object.entries(HEAD_UV)) {
    x.fillStyle = look.tone; x.fillRect(r[0], r[1], r[2], r[3]);
    x.fillStyle = look.hair;
    if (f === 'U') x.fillRect(r[0], r[1], r[2], r[3]);
    else if (f === 'B') x.fillRect(r[0], r[1], r[2], r[3] * 0.62);
    else if (f !== 'D') x.fillRect(r[0], r[1], r[2], r[3] * (f === 'F' ? 0.2 : 0.42));
  }
  const [fx, fy] = HEAD_UV.F;
  x.fillStyle = '#1d1d1f';
  x.beginPath(); x.ellipse(fx + 33, fy + 47, 5.5, 9, 0, 0, TAU); x.fill();
  x.beginPath(); x.ellipse(fx + 63, fy + 47, 5.5, 9, 0, 0, TAU); x.fill();
  x.strokeStyle = '#1d1d1f'; x.lineWidth = 4.5; x.lineCap = 'round';
  x.beginPath(); x.arc(fx + 48, fy + 60, 14, 0.2 * PI, 0.8 * PI); x.stroke();
  return glTex(c, true);
}

/* ---------------- Kenney characters: the rig from /character/kenney/, skinned here on the processor ---------------- */
const mMul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const mTRS = (t, q, sc) => { const [x, y, z, w] = q, o = new Float32Array(16);
  o[0] = (1 - 2 * (y * y + z * z)) * sc[0]; o[1] = 2 * (x * y + z * w) * sc[0]; o[2] = 2 * (x * z - y * w) * sc[0];
  o[4] = 2 * (x * y - z * w) * sc[1]; o[5] = (1 - 2 * (x * x + z * z)) * sc[1]; o[6] = 2 * (y * z + x * w) * sc[1];
  o[8] = 2 * (x * z + y * w) * sc[2]; o[9] = 2 * (y * z - x * w) * sc[2]; o[10] = (1 - 2 * (x * x + y * y)) * sc[2];
  o[12] = t[0]; o[13] = t[1]; o[14] = t[2]; o[15] = 1; return o; };
const mInv = m => { const a = m[0], b = m[1], c = m[2], d = m[4], e = m[5], f = m[6], g = m[8], h = m[9], i = m[10], A = e * i - f * h, Bq = -(b * i - c * h), Cc = b * f - c * e, det = a * A + d * Bq + g * Cc || 1e-12, o = new Float32Array(16);
  o[0] = A / det; o[1] = Bq / det; o[2] = Cc / det; o[4] = -(d * i - f * g) / det; o[5] = (a * i - c * g) / det; o[6] = -(a * f - c * d) / det; o[8] = (d * h - e * g) / det; o[9] = -(a * h - b * g) / det; o[10] = (a * e - b * d) / det;
  o[12] = -(o[0] * m[12] + o[4] * m[13] + o[8] * m[14]); o[13] = -(o[1] * m[12] + o[5] * m[13] + o[9] * m[14]); o[14] = -(o[2] * m[12] + o[6] * m[13] + o[10] * m[14]); o[15] = 1; return o; };
const KN = { bodies: {}, anims: null };
async function knRig(body) {
  if (!KN.bodies[body]) KN.bodies[body] = (async () => {
    const [j, a] = await Promise.all([fetch(`/character/kenney/${body}.json`).then(r => r.json()), KN.anims || (KN.anims = fetch('/character/kenney/anims.json').then(r => r.json()))]);
    KN.anims = Promise.resolve(a); KN.A = a;
    const G2 = j.joints, nj = G2.names.length, W0 = [];
    for (let i = 0; i < nj; i++) { const m = mTRS(G2.t[i], G2.r[i], G2.s[i]); W0[i] = G2.parent[i] >= 0 ? mMul(W0[G2.parent[i]], m) : m; }
    // the three groups as one list of triangles: [vertex, u, v] in the combined picture (shirt on top, pants under, skin in the head row)
    const tris = [];
    const grp = (g, dv) => { for (let c = 0; c < g.i.length; c++) tris.push(g.i[c], g.t[c * 2] * TW / TW, (g.t[c * 2 + 1] * TH + dv) / (HEADY + HS)); };
    grp(j.upper, 0); grp(j.legs, TH);
    const sk = HEAD_UV.D; for (const v of j.skin.i) tris.push(v, (sk[0] + sk[2] / 2) / TW, (sk[1] + sk[3] / 2) / (HEADY + HS));
    const chest = ['UpperChest', 'Spine2', 'Chest', 'Spine1', 'Spine', 'Hips'].map(n => G2.names.indexOf(n)).find(i => i >= 0);   // where the studio hangs body pieces
    return { j, G: G2, nj, IB: W0.map(mInv), head: G2.names.indexOf('Head'), chest: chest == null ? -1 : chest, tris, sp: new Float32Array(j.v.p.length), sn: new Float32Array(j.v.n.length) };
  })();
  return KN.bodies[body];
}
function knSkin(R, clip, sec) {
  const G2 = R.G, A = KN.A, c = A && A.clips[clip], j = R.j;
  let rot = G2.r, hips = null, hj = -1;
  if (c) {
    const n = c.frames, dur = (n - 1) / c.fps, u = c.loop ? (sec % dur) / dur * (n - 1) : Math.min(n - 1, sec * c.fps);
    const f0 = Math.floor(u), f1 = c.loop ? (f0 + 1) % (n - 1 || 1) : Math.min(n - 1, f0 + 1), k = u - f0;
    rot = G2.names.map((nm, i) => { const q = c.rot[nm]; if (!q) return G2.r[i]; const a = f0 * 4, b = f1 * 4, s = q[a] * q[b] + q[a + 1] * q[b + 1] + q[a + 2] * q[b + 2] + q[a + 3] * q[b + 3] < 0 ? -1 : 1;
      const o = [0, 1, 2, 3].map(e2 => q[a + e2] + (s * q[b + e2] - q[a + e2]) * k), l = Math.hypot(o[0], o[1], o[2], o[3]) || 1; return o.map(v => v / l); });
    if (c.hips) { hj = G2.names.indexOf(c.hipsJoint); hips = [0, 1, 2].map(e2 => (c.hips[f0 * 3 + e2] + (c.hips[f1 * 3 + e2] - c.hips[f0 * 3 + e2]) * k) * j.hip); }
  }
  const Wm = [], Sk = [];
  for (let i = 0; i < R.nj; i++) { const t = i === hj ? [G2.t[i][0] + hips[0], G2.t[i][1] + hips[1], G2.t[i][2] + hips[2]] : G2.t[i], m = mTRS(t, rot[i], G2.s[i]); Wm[i] = G2.parent[i] >= 0 ? mMul(Wm[G2.parent[i]], m) : m; Sk[i] = mMul(Wm[i], R.IB[i]); }
  const v = j.v, sp = R.sp, sn = R.sn, nv = v.p.length / 3;
  for (let i = 0; i < nv; i++) { const x = v.p[i * 3], y = v.p[i * 3 + 1], z = v.p[i * 3 + 2], nx = v.n[i * 3], ny = v.n[i * 3 + 1], nz = v.n[i * 3 + 2]; let px = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0;
    for (let cc = 0; cc < 4; cc++) { const w = v.w[i * 4 + cc]; if (!(w > 0)) continue; const m = Sk[v.j[i * 4 + cc]];
      px += w * (m[0] * x + m[4] * y + m[8] * z + m[12]); py += w * (m[1] * x + m[5] * y + m[9] * z + m[13]); pz += w * (m[2] * x + m[6] * y + m[10] * z + m[14]);
      qx += w * (m[0] * nx + m[4] * ny + m[8] * nz); qy += w * (m[1] * nx + m[5] * ny + m[9] * nz); qz += w * (m[2] * nx + m[6] * ny + m[10] * nz); }
    sp[i * 3] = px; sp[i * 3 + 1] = py; sp[i * 3 + 2] = pz; sn[i * 3] = qx; sn[i * 3 + 1] = qy; sn[i * 3 + 2] = qz; }
  R.Sk = Sk; return Sk[R.head];
}

/* ---------------- drawing ---------------- */
const MBN = new MB(8192), MBA = new MB(4096);
let npcMesh = null, FD = 1 / 60;   // FD: this frame's length (seconds), set by the camera
const SKN = { F: [0, 0, 1], B: [0, 0, -1], R: [-1, 0, 0], L: [1, 0, 0], U: [0, 1, 0], D: [0, -1, 0] };
const shadeOf = (nw) => clamp(0.8 + 0.2 * nw[1] - 0.15 * Math.abs(nw[0]), 0.5, 1) * 255 | 0;
// one box: g its corners, uv its six faces (pixels of a texW x texH picture), turned by rot round piv (on x)
/* SOFT EDGES ON THE BOXY BODIES (December 13, the owner's call: the blocks' rounded edges on the Minecraft and Blocky
   characters too). The block shader bends a face's normal near its outside edges; a character's faces turn with it,
   so here each face is cut into a 4 x 4 grid (a thin rim strip along each edge, about 0.045 blocks) and the rim's
   vertices get the blocks' formula on the processor: the bent normal's extra sunlight (x 0.55, never darker) plus a
   little plastic sheen. The amount rides in the vertex's spare edge byte (aE.y with aE.x 0); the vertex shader
   brightens by it. Positions and picture coordinates are interpolated from the face's four corners, so it costs no
   extra transforms. */
/* AUTOMATIC QUALITY (December 13, the owner's call: hold 60 frames a second): a frame clock of its own counts the frames
   the browser shows. Two seconds under 54 a second and the next level down is taken (each lower: the world drawn at
   fewer pixels, fewer coloured lamps, then the characters' soft edges off); eight seconds steady at 58 or more and the
   level above is tried, and if that one can't hold, it isn't tried again for a while (a minute, then two, then four).
   Nothing counts while the tab is away, or for a few seconds after it comes back or the page loads.
   RESOLUTION (December 14, the owner's call: people come to see their character's detail): the top is 0.9 of the
   screen's own pixels, just under native. The first step down drops lamps, not pixels, and the world stays at 0.6 or
   more, with the characters' soft edges, until the last two levels. */
const QA_LEVELS = [{ res: 0.9, lamps: 32, rim: true }, { res: 0.9, lamps: 12, rim: true }, { res: 0.8, lamps: 8, rim: true }, { res: 0.7, lamps: 4, rim: true }, { res: 0.6, lamps: 4, rim: true }, { res: 0.45, lamps: 4, rim: false }, { res: 0.3, lamps: 4, rim: false }];
const TOUCHY = matchMedia('(pointer: coarse)').matches;   // a phone or tablet
const QA = { pin: -1, level: 0, lamps: 32, rim: true, n: 0, t0: 0, good: 0, last: 0, trial: -1, hold: 0, wait: 60000, skip: 0 };
/* EFFECTS (the owner's call, December 13): the blocks' soft edges and shine, the characters' soft rims and the coloured
   lamps, all at once. Off on phones and tablets unless the visitor turns them on (the converter's Settings tab sends
   grug-fx); on everywhere else. */
let FX_ON = true;
function fxSet(on) {
  FX_ON = !!on; qaSet(QA.level);
  try { const mp = progMain; gl.useProgram(mp.p); if (mp.u.uFlat) gl.uniform1f(mp.u.uFlat, FX_ON ? 0 : 1); } catch (e) {}
}
function qaSet(l) {
  QA.level = l; const L = QA_LEVELS[l]; QA.lamps = FX_ON ? L.lamps : 0; QA.rim = L.rim && FX_ON;
  if (typeof LOBBY !== 'undefined' && LOBBY.RES !== L.res) { LOBBY.RES = L.res; if (typeof resize === 'function' && typeof glCanvas !== 'undefined' && glCanvas) resize(); }
}
function qaFrame(now) {
  requestAnimationFrame(qaFrame);
  if (QA.pin >= 0) return;   // pinned (for filming: LOBBY.qualityPin)
  if (document.hidden) { QA.skip = now + 3000; QA.n = 0; QA.t0 = 0; return; }
  if (now < QA.skip || now < 6000) return;
  if (!QA.t0) { QA.t0 = now; QA.n = 0; return; }
  QA.n++; const span = now - QA.t0; if (span < 2000) return;
  const fps = QA.n * 1000 / span; QA.t0 = now; QA.n = 0;
  if (fps < 54) {
    QA.good = 0;
    if (QA.trial >= 0 && now - QA.trial < 6000) { QA.hold = now + QA.wait; QA.wait = Math.min(QA.wait * 2, 240000); }   // the level tried just now can't hold
    QA.trial = -1;
    if (QA.level < QA_LEVELS.length - 1) qaSet(QA.level + 1);
  } else if (fps >= 58) {
    QA.good += span;
    if (QA.good >= 8000 && QA.level > 0 && now > QA.hold) { qaSet(QA.level - 1); QA.trial = now; QA.good = 0; }
  } else QA.good = 0;
}
requestAnimationFrame(qaFrame);
if (TOUCHY && !STUDIO) setTimeout(() => { if (QA.pin < 0 && QA.level === 0) qaSet(2); }, 0);   // phones start at 0.8 in the lobby (the studio is light enough for the top); the clock climbs if there's room
let SUN_NOW = [-0.56, 0.77, 0.31];
const RIM = { width: 0.045, bend: 1.5, light: 0.55, sheen: 0.09 };
/* one flat face with soft edges: Q its four corners (world, in order round the face), UV their picture coordinates,
   N its outward normal (world, unit), col its colour (0..255 each) */
function rimQuad(mb, Q, UV, N, cr, cg, cb, sl, bl) {
  if (!QA.rim) { for (let c = 0; c < 4; c++) mb.v(Q[c][0], Q[c][1], Q[c][2], UV[c][0], UV[c][1], cr, cg, cb, 255, sl, bl); return; }   // the lowest quality levels
  const L = SUN_NOW, ll = Math.hypot(L[0], L[1], L[2]) || 1, Lx = L[0] / ll, Ly = L[1] / ll, Lz = L[2] / ll;
  const ax = [Q[1][0] - Q[0][0], Q[1][1] - Q[0][1], Q[1][2] - Q[0][2]], ay = [Q[3][0] - Q[0][0], Q[3][1] - Q[0][1], Q[3][2] - Q[0][2]];
  const lx = Math.hypot(ax[0], ax[1], ax[2]) || 1, ly = Math.hypot(ay[0], ay[1], ay[2]) || 1;
  const wx = Math.min(0.3, RIM.width / lx), wy = Math.min(0.3, RIM.width / ly), SX = [0, wx, 1 - wx, 1], SY = [0, wy, 1 - wy, 1];
  const Nx = N[0], Ny = N[1], Nz = N[2], base = Math.max(Nx * Lx + Ny * Ly + Nz * Lz, 0), B = RIM.bend;
  const rim = (i, j) => {
    if (i > 0 && i < 3 && j > 0 && j < 3) return 0;
    let bx = Nx, by = Ny, bz = Nz;
    if (i === 0) { bx -= ax[0] / lx * B; by -= ax[1] / lx * B; bz -= ax[2] / lx * B; }
    if (i === 3) { bx += ax[0] / lx * B; by += ax[1] / lx * B; bz += ax[2] / lx * B; }
    if (j === 0) { bx -= ay[0] / ly * B; by -= ay[1] / ly * B; bz -= ay[2] / ly * B; }
    if (j === 3) { bx += ay[0] / ly * B; by += ay[1] / ly * B; bz += ay[2] / ly * B; }
    const bn = Math.hypot(bx, by, bz) || 1, lit = Math.max((bx * Lx + by * Ly + bz * Lz) / bn, 0);
    return Math.min(255, Math.round((Math.max(lit - base, 0) * RIM.light + RIM.sheen) / 0.8 * 255)); };
  const put = (i, j) => { const fx = SX[i], fy = SY[j], a = (1 - fx) * (1 - fy), b = fx * (1 - fy), c = fx * fy, d = (1 - fx) * fy;
    mb.v(Q[0][0] * a + Q[1][0] * b + Q[2][0] * c + Q[3][0] * d, Q[0][1] * a + Q[1][1] * b + Q[2][1] * c + Q[3][1] * d, Q[0][2] * a + Q[1][2] * b + Q[2][2] * c + Q[3][2] * d,
      UV[0][0] * a + UV[1][0] * b + UV[2][0] * c + UV[3][0] * d, UV[0][1] * a + UV[1][1] * b + UV[2][1] * c + UV[3][1] * d, cr, cg, cb, 255, sl, bl);
    const r = rim(i, j); if (r) mb.u[((mb.n - 1) * 7 + 5) * 4 + 7] = r; };
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { put(i, j); put(i + 1, j); put(i + 1, j + 1); put(i, j + 1); }
}
function box(mb, g, uv, tw, th, piv, rot, xf, sl, bl) {
  const C = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (const f of ['F', 'B', 'R', 'L', 'U', 'D']) {
    const [u0, v0, w, h] = uv[f], e = 0.01;
    let n = SKN[f]; if (piv && rot) n = rotX(n, rot, [0, 0, 0]);
    const nw = xf(n, 0), sh = shadeOf(nw), nl = Math.hypot(nw[0], nw[1], nw[2]) || 1, Q = [], UV = [];
    for (let c = 0; c < 4; c++) { let p = skPoint(g, f, C[c][0], C[c][1]); if (piv && rot) p = rotX(p, rot, piv); Q[c] = xf(p, 1);
      UV[c] = [(u0 + e + C[c][0] * (w - 2 * e)) / tw, (v0 + e + C[c][1] * (h - 2 * e)) / th]; }
    rimQuad(mb, Q, UV, [nw[0] / nl, nw[1] / nl, nw[2] / nl], sh, sh, sh, sl, bl);
  }
}
const R6_GEO = { head: [[-0.6, 4, -0.6], [0.6, 5.2, 0.6]], body: [[-1, 2, -0.5], [1, 4, 0.5]], rarm: [[-2, 2, -0.5], [-1, 4, 0.5]], larm: [[1, 2, -0.5], [2, 4, 0.5]], rleg: [[-1, 0, -0.5], [0, 2, 0.5]], lleg: [[0, 0, -0.5], [1, 2, 0.5]] };
const R6_PIV = { rarm: [-1.5, 3.5, 0], larm: [1.5, 3.5, 0], rleg: [-0.5, 2, 0], lleg: [0.5, 2, 0] };
const R6_UV = { head: HEAD_UV, body: TORSO, rarm: RLIMB, larm: LLIMB, rleg: off(RLIMB, TH), lleg: off(LLIMB, TH) };
/* R6's Animate (the owner's R6 baseplate, December 2026): walking swings the arms and legs 1 radian at 9 radians a
   second, arms against legs; in the air both arms go straight up; standing, everything comes back to rest. Each joint
   turns toward its pose at a set rate (30 in the air, 12 walking, 9 coming to rest), so poses blend the R6 way. */
function animate(e, dt) {
  const j = e.j || (e.j = { rs: 0, ls: 0, rh: 0, lh: 0, wt: 0 });
  const sp = Math.hypot(e.mx, e.mz) / TICK / STUD;   // studs a second
  let tg, rate;
  if (!e.onGround && e.my !== 0) { tg = [PI, PI, 0, 0]; rate = 30; j.wt = 0; }
  else if (sp > 0.5) { j.wt += dt; const s = Math.sin(j.wt * 9); tg = [s, -s, -s, s]; rate = 12; }
  else { tg = [0, 0, 0, 0]; rate = 9; j.wt = 0; }
  ['rs', 'ls', 'rh', 'lh'].forEach((k, i) => { j[k] += clamp(tg[i] - j[k], -rate * dt, rate * dt); });
  // R6 turns a limb forward with a positive angle, this model backward: the same swing with the other sign
  return { rarm: -j.rs, larm: -j.ls, rleg: -j.rh, lleg: -j.lh };
}
function xfFor(x, y, z, yaw, s) {
  const Rx = Math.cos(yaw), Rz = -Math.sin(yaw), Fx = -Math.sin(yaw), Fz = -Math.cos(yaw);
  return (p, w) => [(-p[0] * Rx + p[2] * Fx) * (w ? s : 1) + (w ? x : 0), p[1] * (w ? s : 1) + (w ? y : 0), (-p[0] * Rz + p[2] * Fz) * (w ? s : 1) + (w ? z : 0)];
}
/* ---------------- accessories (December 2026, the owner's call) ----------------
   The Minecraft character wears Blockwear's hats and hairstyles (hats/: Blockwear's own hats.json, with their colours,
   by src/minecraft/lobby/blockwear_hats.py); Blocky and Kenney wear the Character Studio's Clothing tab pieces (acc/:
   glasses, earrings, headphones, necklaces, bags and swords, each fitted by the studio's own engines and baked there by
   src/minecraft/lobby/bake_acc.py: head pieces once, body pieces once per body). A piece is loaded the first time
   someone wears it, and drawn with its own picture after the character it is on. */
const PIECES = { hats: null, acc: null };
const idxP = {};
function pieceIndex(which) { return idxP[which] || (idxP[which] = fetch(`${which}/index.json`).then(r => r.json()).then(l => (PIECES[which] = l)).catch(() => [])); }
const BWD = new Map(), ACD = new Map();
/* which of a Blockwear piece's faces are fully solid (no see-through pixel in any frame): only those get soft edges
   (the owner's call: a face with holes, a cut-out brim or a lace, stays as drawn) */
function bwSolid(h, im) {
  const F = h.F || 1, out = new Uint8Array(h.q.length);
  let D; try { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); D = x.getImageData(0, 0, c.width, c.height); } catch (e) { return out; }
  const sx = im.width / h.tw, sy = im.height / (h.th * F);
  h.q.forEach((a, i) => {
    const us = [a[12], a[14], a[16], a[18]], vs = [a[13], a[15], a[17], a[19]];
    const u0 = Math.floor(Math.min(...us) * sx), u1 = Math.ceil(Math.max(...us) * sx), v0 = Math.floor(Math.min(...vs) * sy), v1 = Math.ceil(Math.max(...vs) * sy);
    let ok = u1 > u0 && v1 > v0;
    for (let f = 0; f < F && ok; f++) for (let y = v0; y < v1 && ok; y++) for (let x = u0; x < u1; x++) {
      const yy = y + Math.round(f * h.th * sy); if (x < 0 || yy < 0 || x >= D.width || yy >= D.height || D.data[(yy * D.width + x) * 4 + 3] < 250) { ok = false; break; } }
    out[i] = ok ? 1 : 0; });
  return out;
}
function bwPiece(id) {
  if (!id || !PIECES.hats) return null; let r = BWD.get(id); if (r) return r.tex ? r : null;
  const h = PIECES.hats.find(x => x.id === id); if (!h) return null;
  r = { h, tex: null }; BWD.set(id, r); loadImg(`hats/${id}.png`).then(im => { r.solid = bwSolid(h, im); r.tex = glTex(im, false); }).catch(() => {}); return null;
}
function accPiece(kind, n, body) {
  if (!PIECES.acc || n == null) return null;
  const id = kind + '-' + n + (HEADK.has(kind) ? '' : '-' + (body || 'blocky')); let r = ACD.get(id); if (r) return r.ready ? r : null;
  const meta = PIECES.acc.find(x => x.id === id); if (!meta) return null;
  r = { meta, ready: false }; ACD.set(id, r);
  Promise.all([fetch(`acc/${id}.bin`).then(x => x.arrayBuffer()), loadImg(`acc/${id}.webp`)]).then(([buf, im]) => {
    const dv = new DataView(buf), nv = dv.getUint32(0, true), nt = dv.getUint32(4, true), lo = [], hi = []; let o = 8;
    for (let k = 0; k < 3; k++, o += 4) lo.push(dv.getFloat32(o, true)); for (let k = 0; k < 3; k++, o += 4) hi.push(dv.getFloat32(o, true));
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), T = new Float32Array(nv * 2), I = new Uint16Array(nt * 3);
    for (let i = 0; i < nv; i++) {
      for (let k = 0; k < 3; k++, o += 2) P[i * 3 + k] = lo[k] + dv.getUint16(o, true) / 65535 * (hi[k] - lo[k]);
      for (let k = 0; k < 3; k++) N[i * 3 + k] = dv.getInt8(o + k) / 127; o += 4;
      T[i * 2] = dv.getUint16(o, true) / 65535; T[i * 2 + 1] = dv.getUint16(o + 2, true) / 65535; o += 4;
    }
    for (let i = 0; i < nt * 3; i++, o += 2) I[i] = dv.getUint16(o, true);
    Object.assign(r, { P, N, T, I, nv, W: new Float32Array(nv * 4), tex: glTex(im, true), ready: true });
  }).catch(() => {});
  return null;
}
const T0W = () => T(0, 4);   // the white wool tile, for things drawn in one colour (hair)
/* the other players' round heads: the converter's head maker makes each (its second queue, after yours) from their tone
   and hair colour, with a head shape, hair style and face of its choosing, and sends it back (grug-npchead) */
function askHeads() {
  for (const e of NPCS) if (e.round && !e.headAsked) { e.headAsked = true;
    try { parent.postMessage({ type: 'grug-npchead-req', id: e.id, name: e.name, tone: e.look.tone, hair: e.look.hair }, '*'); } catch (err) {} }
}
function setNpcHead(d) {
  const e = NPCS.find(x => x.id === d.id); if (!e || !d.head) return;
  const mk = g => g && g.p && g.p.length ? { P: g.p, N: g.n, T: g.t || null, I: g.i, nv: g.p.length / 3, W: new Float32Array(g.p.length / 3 * 4) } : null;
  if (e.headTex) try { gl.deleteTexture(e.headTex); } catch (err) {}
  e.headMesh = mk(d.head); e.hairMesh = mk(d.hair); e.headTex = d.tex ? glTex(d.tex, true) : null;
  const h = String(d.color || '#5a3a22').replace('#', ''); e.hairRGB = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255 || 0);
  if (!e.look.acc || e.look.acc.eyewear == null) e.look = Object.assign({}, e.look, randomPieces(e.kind, true));
}
// the round head on a Minecraft body: the R6 head (1.2 across, its base 4 up) at 80% of the Minecraft head's 8 pixels
// (the owner's call: 20% smaller than a full-size match), its base on the shoulders (24 pixels up)
const RH_K = 8 / 1.2 * 0.8;
// your Minecraft character wears the studio's round head (grug-mchead: the converter's Round head / Minecraft head switch)
const mcRound = () => ME.kind === 'mc' && ME.mcRound && !!ME.headMesh && !!ME.headTex;
// you, with the studio's head: its mesh, its face picture and its hair in one colour (from the converter's head maker)
function setHead(d) {
  const mk = g => g && g.p && g.p.length ? { P: g.p, N: g.n, T: g.t || null, I: g.i, nv: g.p.length / 3, W: new Float32Array(g.p.length / 3 * 4) } : null;
  if (ME.headTex) try { gl.deleteTexture(ME.headTex); } catch (e) {}
  ME.headMesh = mk(d.head); ME.hairMesh = mk(d.hair); ME.headTex = d.tex ? glTex(d.tex, true) : null;
  const h = String(d.color || '#5a3a22').replace('#', ''); ME.hairRGB = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255 || 0);
}
// a character's frame as a matrix: what xfFor does (model units to the world, camera-relative), for whole meshes
function xfMat(x, y, z, yaw, s) {
  const Rx = Math.cos(yaw), Rz = -Math.sin(yaw), Fx = -Math.sin(yaw), Fz = -Math.cos(yaw), m = new Float32Array(16);
  m[0] = -Rx * s; m[2] = -Rz * s; m[5] = s; m[8] = Fx * s; m[10] = Fz * s; m[12] = x; m[13] = y; m[14] = z; m[15] = 1; return m;
}
const mScaleT = (tx, ty, tz, sx, sy, sz) => { const m = new Float32Array(16); m[0] = sx; m[5] = sy; m[10] = sz; m[12] = tx; m[13] = ty; m[14] = tz; m[15] = 1; return m; };
// a studio piece: every corner moved by M (and its normal turned for the shading), then its triangles
function emitMesh(mb, r, M, L, rgb) {
  const { P, N, T, I, nv, W } = r, WT = T0W(), wu = tu(WT, 0.5), wv = tv(WT, 0.5), cr = rgb ? rgb[0] : 1, cg = rgb ? rgb[1] : 1, cb = rgb ? rgb[2] : 1;
  for (let i = 0; i < nv; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], nx = N[i * 3], ny = N[i * 3 + 1], nz = N[i * 3 + 2];
    W[i * 4] = M[0] * x + M[4] * y + M[8] * z + M[12]; W[i * 4 + 1] = M[1] * x + M[5] * y + M[9] * z + M[13]; W[i * 4 + 2] = M[2] * x + M[6] * y + M[10] * z + M[14];
    const qx = M[0] * nx + M[4] * ny + M[8] * nz, qy = M[1] * nx + M[5] * ny + M[9] * nz, qz = M[2] * nx + M[6] * ny + M[10] * nz, l = Math.hypot(qx, qy, qz) || 1;
    W[i * 4 + 3] = clamp(0.8 + 0.2 * qy / l - 0.15 * Math.abs(qx / l), 0.5, 1) * 255 | 0;
  }
  for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 4; k++) { const v = I[t + (k > 2 ? 2 : k)], sh = W[v * 4 + 3];
    mb.v(W[v * 4], W[v * 4 + 1], W[v * 4 + 2], T ? T[v * 2] : wu, T ? T[v * 2 + 1] : wv, sh * cr, sh * cg, sh * cb, 255, L[0], L[1]); }
}
// a Blockwear piece: its quads, from its texels (an animated one shows its frame for now). Blockwear's head units (the front
// at -z, 0 at the middle of the head, 1 = the head's 8 pixels) become the Minecraft model's pixels (the head at 24 to 32, the front at +z)
function emitBW(mb, r, M, L) {
  const h = r.h, F = h.F || 1, fr = F > 1 ? Math.floor(performance.now() / (h.ft * 50)) % F : 0, TH2 = h.th * F;
  const W = (x, y, z) => { const X = -8 * x, Yy = 28 + 8 * y, Z = -8 * z; return [M[0] * X + M[4] * Yy + M[8] * Z + M[12], M[1] * X + M[5] * Yy + M[9] * Z + M[13], M[2] * X + M[6] * Yy + M[10] * Z + M[14]]; };
  // the piece's middle (world), so each face's normal can be turned outwards
  let mx = 0, my = 0, mz = 0; for (const a of h.q) { mx += a[0] + a[3] + a[6] + a[9]; my += a[1] + a[4] + a[7] + a[10]; mz += a[2] + a[5] + a[8] + a[11]; }
  const nq = h.q.length * 4 || 1, MID = W(mx / nq, my / nq, mz / nq);
  h.q.forEach((a, qi) => {   // soft edges like the blocks (rimQuad), on the fully solid faces
    const cu = (a[12] + a[14] + a[16] + a[18]) / 4, cv = (a[13] + a[15] + a[17] + a[19]) / 4, sh = clamp(a[20], 0, 1) * 255 | 0, Q = [], UV = [];
    for (let c = 0; c < 4; c++) { Q[c] = W(a[c * 3], a[c * 3 + 1], a[c * 3 + 2]); const u = a[12 + c * 2], v = a[13 + c * 2];
      UV[c] = [(u + Math.sign(cu - u) * 0.01) / h.tw, (v + Math.sign(cv - v) * 0.01 + fr * h.th) / TH2]; }
    const e1 = [Q[1][0] - Q[0][0], Q[1][1] - Q[0][1], Q[1][2] - Q[0][2]], e2 = [Q[3][0] - Q[0][0], Q[3][1] - Q[0][1], Q[3][2] - Q[0][2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const nl = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map(v => v / nl);
    const ctr = [(Q[0][0] + Q[2][0]) / 2 - MID[0], (Q[0][1] + Q[2][1]) / 2 - MID[1], (Q[0][2] + Q[2][2]) / 2 - MID[2]];
    if (n[0] * ctr[0] + n[1] * ctr[1] + n[2] * ctr[2] < 0) n = n.map(v => -v);
    if (r.solid && r.solid[qi]) rimQuad(mb, Q, UV, n, sh, sh, sh, L[0], L[1]);
    else for (let c = 0; c < 4; c++) mb.v(Q[c][0], Q[c][1], Q[c][2], UV[c][0], UV[c][1], sh, sh, sh, 255, L[0], L[1]);
  });
}
// everything a character wears, after the character (e._f: its frame, set by emitChar)
const ACC_ORDER = ['eyewear', 'earrings', 'sound', 'necklaces', 'purses', 'back'];
function drawPieces(e, near, light) {
  const f = e._f; if (!f) return;
  if (e.kind === 'mc' && e.headMesh && e.headTex) {   // the round head on a Minecraft body (the R6 head made the head's 8 pixels), and what's worn on it
    const k = RH_K, M = mMul(f.M, mScaleT(0, 24 - 4 * k, 0, k, k, k));
    MBN.n = 0; emitMesh(MBN, e.headMesh, M, f.L); drawMB(npcMesh, MBN, e.headTex);
    if (e.hairMesh) { MBN.n = 0; emitMesh(MBN, e.hairMesh, M, f.L, e.hairRGB); drawMB(npcMesh, MBN, atlasTex); }
    const acc = e.look && e.look.acc; if (!acc) return;
    for (const kk of ACC_ORDER) { if (acc[kk] == null || !HEADK.has(kk)) continue; const r = accPiece(kk, acc[kk], 'blocky'); if (!r) continue;
      if (light && r.meta.tris > 3000) continue; MBN.n = 0; emitMesh(MBN, r, M, f.L); drawMB(npcMesh, MBN, r.tex); }
    return;
  }
  if (e.kind === 'mc') {
    const bw = e.look && e.look.bw; if (!bw) return;
    for (const id of [bw.hair, bw.hat]) { const r = bwPiece(id); if (!r) continue; MBN.n = 0; emitBW(MBN, r, f.M, f.L); drawMB(npcMesh, MBN, r.tex); }
    return;
  }
  if (e.headMesh && e.headTex) {   // the Character Studio's head (its shape and painted face) and hair: see headmaker.js
    const M = e.kind === 'r6' ? f.M : mMul(f.XF, mMul(f.HM, f.HB));
    MBN.n = 0; emitMesh(MBN, e.headMesh, M, f.L); drawMB(npcMesh, MBN, e.headTex);
    if (e.hairMesh) { MBN.n = 0; emitMesh(MBN, e.hairMesh, M, f.L, e.hairRGB); drawMB(npcMesh, MBN, atlasTex); }
  }
  const acc = e.look && e.look.acc; if (!acc) return;
  for (const k of ACC_ORDER) {
    if (acc[k] == null) continue;
    const r = accPiece(k, acc[k], e.kind === 'kn' ? e.knBody : 'blocky'); if (!r) continue;
    if (light && r.meta.tris > 3000) continue;   // other players: the lighter pieces only
    let M;
    if (e.kind === 'r6') M = f.M;
    else if (HEADK.has(k)) M = mMul(f.XF, mMul(f.HM, f.HB));   // the studio's head (4 to 5.25 high) onto the Kenney's blocky head
    else { const R = e.kn; if (!R || !R.Sk || R.chest < 0) continue; M = mMul(f.XF, R.Sk[R.chest]); }   // the chest joint, as posed now
    MBN.n = 0; emitMesh(MBN, r, M, f.L); drawMB(npcMesh, MBN, r.tex);
  }
}
// a character (another player, or you as a blocky or Kenney character): its own picture in MBN, its accessories in MBA
function emitChar(e, partial, ex, ey, ez) {
  const x = lerp(e.px, e.x, partial) - ex, y = lerp(e.py, e.y, partial) - ey, z = lerp(e.pz, e.z, partial) - ez;
  const yaw = e.pyaw + angDelta(e.pyaw, e.yaw) * partial, L = entLight(e.x, e.y + 1.2, e.z), rot = animate(e, FD);
  if (e.kind === 'mc') { const xf = xfFor(x, y, z, yaw, 1.8 / 32), rh = e.headMesh && e.headTex;
    for (const p of ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg']) if (p !== 'head' || !rh) box(MBN, SK_GEO[p], SK_UV[p], 64, 64, SK_PIV[p], rot[p] || 0, xf, L[0], L[1]);
    e._f = { M: xfMat(x, y, z, yaw, 1.8 / 32), L }; return; }
  if (e.kind === 'r6') {
    const xf = xfFor(x, y, z, yaw, 1.8 / 5.2);
    for (const p of ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg']) if (p !== 'head' || !e.headMesh) box(MBN, R6_GEO[p], R6_UV[p], TW, HEADY + HS, R6_PIV[p], rot[p] || 0, xf, L[0], L[1]);
    e._f = { M: xfMat(x, y, z, yaw, 1.8 / 5.2), L };
    return;
  }
  // Kenney: skinned triangles (each as a quad with its last corner twice), and the blocky head on the head joint
  const R = e.kn; if (!R) return;
  const clip = !e.onGround && e.my !== 0 ? 'jump' : Math.hypot(e.mx, e.mz) > 0.05 ? 'run' : 'idle';
  if (clip !== e.clip) { e.clip = clip; e.clipT = performance.now(); }
  const HM = knSkin(R, clip, (performance.now() - e.clipT) / 1000 + (clip === 'jump' ? 0.12 : e.id * 0.37));
  const s = 1.8 / 5.25, xf = xfFor(x, y, z, yaw, s), sp = R.sp, sn = R.sn, T3 = R.tris;
  for (let i = 0; i < T3.length; i += 9) {
    const ia = T3[i], ib = T3[i + 3], ic = T3[i + 6];
    const nw = xf([(sn[ia * 3] + sn[ib * 3] + sn[ic * 3]), (sn[ia * 3 + 1] + sn[ib * 3 + 1] + sn[ic * 3 + 1]), (sn[ia * 3 + 2] + sn[ib * 3 + 2] + sn[ic * 3 + 2])], 0), l = Math.hypot(nw[0], nw[1], nw[2]) || 1;
    const sh = shadeOf([nw[0] / l, nw[1] / l, nw[2] / l]);
    for (const k of [0, 3, 6, 6]) { const v = T3[i + k], q = xf([sp[v * 3], sp[v * 3 + 1], sp[v * 3 + 2]], 1); MBN.v(q[0], q[1], q[2], T3[i + k + 1], T3[i + k + 2], sh, sh, sh, 255, L[0], L[1]); }
  }
  const j = R.j, hw = 0.6, hb = j.neck - 0.22, ht = hb + 1.18, hz = j.headZ;
  const hxf = (p, w) => { if (!w) { const q = [HM[0] * p[0] + HM[4] * p[1] + HM[8] * p[2], HM[1] * p[0] + HM[5] * p[1] + HM[9] * p[2], HM[2] * p[0] + HM[6] * p[1] + HM[10] * p[2]]; return xf(q, 0); }
    return xf([HM[0] * p[0] + HM[4] * p[1] + HM[8] * p[2] + HM[12], HM[1] * p[0] + HM[5] * p[1] + HM[9] * p[2] + HM[13], HM[2] * p[0] + HM[6] * p[1] + HM[10] * p[2] + HM[14]], 1); };
  if (!e.headMesh) box(MBN, [[-hw, hb, hz - hw], [hw, ht, hz + hw]], HEAD_UV, TW, HEADY + HS, null, 0, hxf, L[0], L[1]);
  const ky = (ht - hb) / 1.25;
  e._f = { XF: xfMat(x, y, z, yaw, s), HM, HB: mScaleT(0, hb - 4 * ky, hz, 1, ky, 1), L };
}
// the potato over its holder's head: a block of TNT, flashing faster as the fuse runs down
function emitPotato(partial, ex, ey, ez) {
  const h = G.it; if (!h || G.phase !== 'round' || G.game !== 'potato') return;
  const px = isMe(h) ? lerp(P.px, P.x, partial) : lerp(h.px, h.x, partial), py = isMe(h) ? lerp(P.py, P.y, partial) : lerp(h.py, h.y, partial), pz = isMe(h) ? lerp(P.pz, P.z, partial) : lerp(h.pz, h.z, partial);
  const flash = G.fuse < 3 ? ((performance.now() / 120) | 0) % 2 === 0 : ((performance.now() / 400) | 0) % 2 === 0;
  itemCube(MBA, TNT, 0, px - ex, py + 2.45 - ey + Math.sin(performance.now() / 150) * 0.05, pz - ez, 0.6, 15, 0, flash);
}
// you, when you're a blocky or Kenney character (a Minecraft skin is drawn by the engine's own player model)
function meAsChar() {
  return Object.assign(ME, { x: P.x, y: P.y, z: P.z, px: P.px, py: P.py, pz: P.pz, mx: P.mx, my: P.my, mz: P.mz, onGround: P.onGround,
    yaw: faceCam() || P.byaw == null ? P.yaw : P.byaw, pyaw: faceCam() || P.pbyaw == null ? P.yaw : P.pbyaw });   // shift lock: glued to the camera
}
function drawMB(mesh, mb, tex) { if (tex) gl.bindTexture(gl.TEXTURE_2D, tex); uploadDyn(mesh, mb); gl.bindVertexArray(mesh.vao); gl.drawElements(gl.TRIANGLES, (mb.n >> 2) * 6, gl.UNSIGNED_INT, 0); }
/* A PLAYER'S PORTRAIT (for their invites: the converter asks with grug-portrait-req): drawn once, after the world, into a
   256 x 256 picture of its own: head, shoulders and chest, the camera a little to one side so they aren't looking
   straight out, on a clear background; sent back as grug-portrait. */
const PORTRAIT_Q = []; let pFBO = null;
function portraitPass() {
  const id = PORTRAIT_Q.shift(), e = NPCS.find(x => x.id === id); if (!e || !e.ready || !e.tex) return;
  const S = 256, mp = progMain;
  if (!pFBO) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, S, S);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
    pFBO = { f, t }; }
  const keepPV = gl.getUniform(mp.p, mp.u.uPV), keepFog = gl.getUniform(mp.p, mp.u.uFog);
  // where they look (their model's +z) and a point on their upper chest; the camera in front, turned 28 degrees
  const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw), a = 0.5, cx = fx * Math.cos(a) - fz * Math.sin(a), cz = fx * Math.sin(a) + fz * Math.cos(a);
  const T = [e.x, e.y + 1.47, e.z], D = 1.95, C = [T[0] + cx * D, T[1] + 0.1, T[2] + cz * D];
  const dx = T[0] - C[0], dy = T[1] - C[1], dz = T[2] - C[2], yaw = Math.atan2(-dx, -dz), pitch = Math.atan2(dy, Math.hypot(dx, dz));
  const pv = m4mul(m4persp(30 * PI / 180, 1, 0.05, 50), m4mul(m4rx(-pitch), m4ry(-yaw)));
  gl.bindFramebuffer(gl.FRAMEBUFFER, pFBO.f); gl.viewport(0, 0, S, S); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.useProgram(mp.p); gl.uniformMatrix4fv(mp.u.uPV, false, pv); gl.uniform2f(mp.u.uFog, 1000, 2000); gl.uniform3f(mp.u.uOff, 0, 0, 0);
  const keepYaw = [e.pyaw, e.yaw]; e.pyaw = e.yaw;
  MBN.n = 0; emitChar(e, 1, C[0], C[1], C[2]); if (MBN.n) { drawMB(npcMesh, MBN, e.tex); drawPieces(e, true, false); }
  [e.pyaw, e.yaw] = keepYaw;
  const px = new Uint8Array(S * S * 4); gl.readPixels(0, 0, S, S, gl.RGBA, gl.UNSIGNED_BYTE, px);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  gl.uniformMatrix4fv(mp.u.uPV, false, keepPV); if (keepFog) gl.uniform2f(mp.u.uFog, keepFog[0], keepFog[1]); gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), im = x.createImageData(S, S);
  for (let r = 0; r < S; r++) im.data.set(px.subarray((S - 1 - r) * S * 4, (S - r) * S * 4), r * S * 4);   // the picture comes out upside down
  x.putImageData(im, 0, 0);
  try { parent.postMessage({ type: 'grug-portrait', id: e.id, url: c.toDataURL('image/png') }, '*'); } catch (err) {}
}
function draw(partial, ex, ey, ez, pv) {
  if (!npcMesh) npcMesh = makeMesh();
  const mp = progMain; gl.useProgram(mp.p); gl.uniformMatrix4fv(mp.u.uPV, false, pv); gl.uniform3f(mp.u.uOff, 0, 0, 0); gl.uniform1f(mp.u.uCut, 0.5);
  if (mp.u.uFlat) gl.uniform1f(mp.u.uFlat, FX_ON ? 0 : 1);   // the Effects setting (kept for the next frame's world too)
  MBA.n = 0;
  const R2 = 64 * 64;
  for (const e of NPCS) {
    if (!e.ready || !e.tex) continue;
    const dx = e.x - ex, dy = e.y - ey, dz = e.z - ez; if (dx * dx + dy * dy + dz * dz > R2) continue;
    MBN.n = 0; emitChar(e, partial, ex, ey, ez); if (MBN.n) { drawMB(npcMesh, MBN, e.tex); drawPieces(e, true, dx * dx + dy * dy + dz * dz > 18 * 18); }
  }
  if (PORTRAIT_Q.length) try { portraitPass(); } catch (err) { console.warn('portrait', err); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, glCanvas.width, glCanvas.height); gl.uniformMatrix4fv(mp.u.uPV, false, pv); }
  if (ME.kind !== 'mc' && ME.tex && camState.third && (ME.kind === 'r6' || ME.kn)) { MBN.n = 0; emitChar(meAsChar(), partial, ex, ey, ez); if (MBN.n) { drawMB(npcMesh, MBN, ME.tex); drawPieces(ME, true, false); } }
  // the round head (the owner's call, December 13: the default for Minecraft characters): the Character Studio's head, face
  // and hair on your Minecraft body, the R6 head (1.2 across, its middle 4.6 up) made the Minecraft head's 8 pixels
  if (mcRound() && camState.third) {
    const x = lerp(P.px, P.x, partial) - ex, y = lerp(P.py, P.y, partial) - ey, z = lerp(P.pz, P.z, partial) - ez;
    const by = faceCam() || P.byaw == null ? P.yaw : P.pbyaw == null ? P.byaw : P.pbyaw + angDelta(P.pbyaw, P.byaw) * partial;
    const k = RH_K, M = mMul(xfMat(x, y, z, by, 1.8 / 32), mScaleT(0, 24 - 4 * k, 0, k, k, k)), L = entLight(P.x, P.y + 1.6, P.z);
    MBN.n = 0; emitMesh(MBN, ME.headMesh, M, L); drawMB(npcMesh, MBN, ME.headTex);
    if (ME.hairMesh) { MBN.n = 0; emitMesh(MBN, ME.hairMesh, M, L, ME.hairRGB); drawMB(npcMesh, MBN, atlasTex); }
  }
  if (ME.kind === 'mc' && camState.third && ME.look.bw && !mcRound()) {   // the engine draws your Minecraft model; its hat goes on here, in step with it
    const x = lerp(P.px, P.x, partial) - ex, y = lerp(P.py, P.y, partial) - ey, z = lerp(P.pz, P.z, partial) - ez;
    const by = faceCam() || P.byaw == null ? P.yaw : P.pbyaw == null ? P.byaw : P.pbyaw + angDelta(P.pbyaw, P.byaw) * partial;
    ME._f = { M: xfMat(x, y, z, by, 1.8 / 32), L: entLight(P.x, P.y + 1.2, P.z) }; drawPieces(ME, true, false);
  }
  if (ME.kind === 'mc' && camState.third && ME.faceTex && !mcRound()) {   // the studio's face on the front of your Minecraft head (the game only)
    const x = lerp(P.px, P.x, partial) - ex, y = lerp(P.py, P.y, partial) - ey, z = lerp(P.pz, P.z, partial) - ez;
    const by = faceCam() || P.byaw == null ? P.yaw : P.pbyaw == null ? P.byaw : P.pbyaw + angDelta(P.pbyaw, P.byaw) * partial;
    const M = xfMat(x, y, z, by, 1.8 / 32), L = entLight(P.x, P.y + 1.6, P.z), at = (px, py) => [M[0] * px + M[8] * 4.06 + M[12], M[5] * py + M[13], M[2] * px + M[10] * 4.06 + M[14]];
    const a = at(4, 24), b = at(-4, 24), c = at(-4, 32), d = at(4, 32), sh = 235;
    MBN.n = 0; MBN.v(...a, 0, 1, sh, sh, sh, 255, L[0], L[1]); MBN.v(...b, 1, 1, sh, sh, sh, 255, L[0], L[1]); MBN.v(...c, 1, 0, sh, sh, sh, 255, L[0], L[1]); MBN.v(...d, 0, 0, sh, sh, sh, 255, L[0], L[1]);
    drawMB(npcMesh, MBN, ME.faceTex);
  }
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  emitPotato(partial, ex, ey, ez); emitLava(ex, ey, ez); emitOrbs(ex, ey, ez); drawGear(partial, ex, ey, ez);
  if (MBA.n) drawMB(npcMesh, MBA, null);
  if (!STUDIO) drawAds(ex, ey, ez);
}

/* ---------------- gear: trails, effects and pets (December 2026, the owner's call; bought in the converter's shop,
   play/gear.js) ----------------
   A trail is a ribbon of light behind you, fading as it goes; an effect is little pixel pictures round you (sparkles,
   snow, hearts, bubbles, music, flames); a pet is a blocky animal that follows you about, hopping when you move.
   Everything glows in its own colours (byte 6 = 120), so it shows at night. Some of the other players wear gear too. */
const GR = () => window.GrugGear;
const hexRGB = h => { h = String(h).replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) || 0); };
let myGear = { trail: null, fx: null, pet: null };
const readGear = () => { try { if (GR()) myGear = Object.assign({}, GR().load().equip); } catch (e) {} };
addEventListener('grug:gear', readGear);
const GSTATE = new Map();   // a wearer → { trail: [points], parts: [particles], pet: { x, y, z, yaw, hop } }
const gs = e => { let g = GSTATE.get(e); if (!g) GSTATE.set(e, g = { trail: [], parts: [], pet: null, acc: 0 }); return g; };
function gearOf(e) { return e === ME ? myGear : e.gear || null; }
// pixel pictures for the effects, 5 x 5 ('#' is lit)
const SPR = {
  sparkle: ['..#..', '..#..', '#####', '..#..', '..#..'], snow: ['#.#.#', '.###.', '##.##', '.###.', '#.#.#'],
  heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], bubble: ['.###.', '#...#', '#...#', '#...#', '.###.'],
  note: ['..###', '..#.#', '..#..', '###..', '###..'], flame: ['..#..', '.##..', '.###.', '#####', '.###.'] };
const FX_KIND = { 'fx-sparkles': 'sparkle', 'fx-snow': 'snow', 'fx-hearts': 'heart', 'fx-bubbles': 'bubble', 'fx-notes': 'note', 'fx-flames': 'flame' };
const glowQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, rgb) => {
  const t = T(0, 4), n0 = MBA.n; quad(MBA, ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, t, .3, .3, .7, .3, .7, .7, .3, .7, rgb[0], rgb[1], rgb[2], 255, 15, 15);
  for (let k = n0; k < MBA.n; k++) MBA.u[(k * 7 + 5) * 4 + 6] = 120; };
function gearTick(e, wx, wy, wz, dt) {   // where the wearer is now (world): the trail's points, the particles, the pet
  const g = gs(e), gear = gearOf(e); if (!gear) return g;
  const now = performance.now() / 1000;
  if (gear.trail) { const l = g.trail[g.trail.length - 1], d = l ? Math.hypot(wx - l.x, wy - l.y, wz - l.z) : 0;
    if (d > 3) g.trail.length = 0;   // a teleport (into a round, back to spawn): the trail starts again there
    if (!l || d > 0.12) g.trail.push({ x: wx, y: wy, z: wz, t: now }); }
  while (g.trail.length && (now - g.trail[0].t > 0.9 || g.trail.length > 48)) g.trail.shift();
  if (gear.fx) { const k = FX_KIND[gear.fx]; g.acc += dt * (k === 'snow' ? 10 : k === 'flame' ? 14 : 7);
    while (g.acc > 1) { g.acc--; const a = Math.random() * TAU, r = 0.25 + Math.random() * 0.4;
      g.parts.push({ k, x: wx + Math.cos(a) * r, y: wy + (k === 'snow' ? 2.2 + Math.random() * 0.4 : k === 'flame' ? 0.2 : 0.6 + Math.random() * 1.2), z: wz + Math.sin(a) * r,
        vx: (Math.random() - .5) * .3, vy: k === 'snow' ? -0.8 : k === 'sparkle' ? 0 : k === 'flame' ? 1.4 : 0.6, vz: (Math.random() - .5) * .3, t: 0, life: k === 'sparkle' ? 0.7 : 1.3, c: Math.random() }); } }
  for (const q of g.parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.k === 'bubble') q.x += Math.sin(q.t * 6 + q.c * 9) * dt * 0.4; }
  g.parts = g.parts.filter(q => q.t < q.life).slice(-60);
  if (gear.pet) {
    const yaw = e === ME ? (P.byaw == null ? P.yaw : P.byaw) : e.yaw, side = e === ME ? 1 : -1;
    const tx = wx + Math.cos(yaw) * 0.85 * side + Math.sin(yaw) * 0.9, tz = wz - Math.sin(yaw) * 0.85 * side + Math.cos(yaw) * 0.9;   // beside you, a step behind
    let p = g.pet; if (!p || Math.hypot(p.x - tx, p.z - tz) > 12) p = g.pet = { x: tx, y: wy, z: tz, yaw, hop: 0, mv: 0 };
    const k = 1 - Math.exp(-6 * dt), ox = p.x, oz = p.z; p.x += (tx - p.x) * k; p.z += (tz - p.z) * k; p.y += (wy - p.y) * (1 - Math.exp(-10 * dt));
    const sp = Math.hypot(p.x - ox, p.z - oz) / Math.max(dt, 1e-3); p.mv += ((sp > 0.4 ? 1 : 0) - p.mv) * Math.min(1, dt * 8);
    if (sp > 0.3) p.yaw += angDelta(p.yaw, Math.atan2(p.x - ox, p.z - oz)) * Math.min(1, dt * 10); else p.yaw += angDelta(p.yaw, yaw + PI) * Math.min(1, dt * 2) * 0;
    p.hop += dt * 11 * Math.max(0.15, p.mv);
  } else g.pet = null;
  return g;
}
function emitGear(e, wx, wy, wz, ex, ey, ez, dt) {
  const gear = gearOf(e); if (!gear || !GR()) return;
  const g = gearTick(e, wx, wy, wz, dt), now = performance.now() / 1000;
  // the trail: a ribbon from the knees to the chest, shrinking as it fades
  const it = gear.trail && GR().byId[gear.trail];
  if (it && g.trail.length > 1) { const cols = it.cols.map(hexRGB);
    for (let i = 1; i < g.trail.length; i++) { const a = g.trail[i - 1], b = g.trail[i], fa = 1 - (now - a.t) / 0.9, fb = 1 - (now - b.t) / 0.9; if (fb <= 0) continue;
      const c = cols[(i + Math.floor(now * 6)) % cols.length], ha = 0.5 * Math.max(0, fa), hb = 0.5 * Math.max(0, fb), ma = 0.95, mb = 0.95;
      glowQuad(a.x - ex, a.y + ma - ha - ey, a.z - ez, b.x - ex, b.y + mb - hb - ey, b.z - ez, b.x - ex, b.y + mb + hb - ey, b.z - ez, a.x - ex, a.y + ma + ha - ey, a.z - ez, c); } }
  // the effect: pixel pictures facing the camera
  const fx = gear.fx && GR().byId[gear.fx];
  if (fx && g.parts.length) { const cols = fx.cols.map(hexRGB), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
    for (const q of g.parts) { const pic = SPR[q.k], life = q.t / q.life, s = (q.k === 'flame' ? 0.05 * (1 - life) : q.k === 'sparkle' ? 0.04 * Math.sin(life * PI) : 0.035) + 0.005, c = cols[Math.floor(q.c * cols.length)];
      for (let r = 0; r < 5; r++) for (let cc = 0; cc < 5; cc++) { if (pic[r][cc] !== '#') continue;
        const ox = (cc - 2.5) * s, oy = (2.5 - r) * s, x0 = q.x - ex + rx * ox, z0 = q.z - ez + rz * ox, y0 = q.y - ey + oy;
        glowQuad(x0, y0 - s, z0, x0 + rx * s, y0 - s, z0 + rz * s, x0 + rx * s, y0, z0 + rz * s, x0, y0, z0, c); } } }
  // the pet: Kenney's model, queued to be drawn with its colour map after everyone's gear (drawPets)
  if (gear.pet && g.pet) PETQ.push(g.pet.id === gear.pet ? g.pet : Object.assign(g.pet, { id: gear.pet }));
}
/* Kenney's Cube Pets (play/pets/, the owner's pack): loaded the first time someone has one. Legs swing in diagonal pairs
   while it walks, wings flap, a tail wags; the whole pet bobs a little. */
const PETM = new Map(); let petTex = null, PETQ = [];
// the colour map three ways, for the finishes (play/gear.js VARIANTS): as it is, grey (to be tinted), every colour turned round
const PTX = {};
function petTextures(im) {
  const c = cnv(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), g = new ImageData(c.width, c.height), h = new ImageData(c.width, c.height);
  for (let i = 0; i < d.data.length; i += 4) {
    const r = d.data[i], gg = d.data[i + 1], b = d.data[i + 2], l = Math.min(255, (0.3 * r + 0.59 * gg + 0.11 * b) * 1.15 + 18);
    g.data[i] = g.data[i + 1] = g.data[i + 2] = l; g.data[i + 3] = d.data[i + 3];
    const m = (r + gg + b) * 2 / 3; h.data[i] = Math.max(0, Math.min(255, m - r)); h.data[i + 1] = Math.max(0, Math.min(255, m - gg)); h.data[i + 2] = Math.max(0, Math.min(255, m - b)); h.data[i + 3] = d.data[i + 3];
  }
  const tx = data => { const k = cnv(c.width, c.height); k.getContext('2d').putImageData(data, 0, 0); return glTex(k, false); };
  PTX.base = glTex(im, false); PTX.gray = tx(g); PTX.hue = tx(h);
}
const hsv = (h, s, v) => { const f = n => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)]; };
function petTint(V, t, p) {
  if (V.anim === 'rainbow') return hsv((t * 0.25 + p.x * 0.05) % 1, 0.75, 1.35);
  if (V.anim === 'galaxy') { const k = (Math.sin(t * 1.3 + p.z) + 1) / 2; return [0.55 + 0.6 * k, 0.35 + 0.2 * (1 - k), 1.3]; }
  return V.tint || [1, 1, 1];
}
const PET_S = 0.42;   // the pack's units to blocks: a pet about two thirds of a block tall
function petModel(id) {
  const name = id.replace(/^pet-/, '').split('@')[0]; let m = PETM.get(name); if (m) return m.groups ? m : null;
  m = {}; PETM.set(name, m);
  if (!petTex) { petTex = 'loading'; loadImg('pets/colormap.png').then(im => { petTextures(im); petTex = PTX.base; }).catch(() => { petTex = null; }); }
  fetch(`pets/${name}.json`).then(r => r.json()).then(d => { m.groups = d.groups; }).catch(() => {});
  return null;
}
function drawPets(ex, ey, ez) {
  PETQ.forEach(p => petModel(p.id));   // asks for the models (and the colour map) the first time
  if (!PETQ.length || !petTex || petTex === 'loading') { PETQ = []; return; }
  const t = performance.now() / 1000;
  for (const key of ['base', 'gray', 'hue']) {
  MBN.n = 0;
  for (const p of PETQ) {
    const m = petModel(p.id); if (!m) continue;
    const info = GR() && GR().petInfo(p.id), V = info ? info.V : { tex: 'base' }; if ((V.tex || 'base') !== key) continue;
    const tint = petTint(V, t, p), n0 = MBN.n;
    const cy = Math.cos(p.yaw), sy = Math.sin(p.yaw), L = entLight(p.x, p.y + 0.3, p.z), bob = Math.abs(Math.sin(p.hop)) * 0.06 * p.mv, S = PET_S;
    const swing = Math.sin(p.hop * 0.9) * 0.7 * p.mv, flap = Math.sin(t * 16 + p.x) * 0.55, wag = Math.sin(t * 7 + p.z) * 0.45;
    for (const g of m.groups) {
      let ax = 0, ang = 0; const pv = g.piv;
      if (g.k === 'leg') { ax = 0; ang = swing * g.side * (pv[2] > 0 ? 1 : -1); }
      else if (g.k === 'wing') { ax = 2; ang = flap * (g.side || 1); }
      else if (g.k === 'tail') { ax = 1; ang = wag; }
      const ca = Math.cos(ang), sa = Math.sin(ang), P = g.p, N = g.n, T = g.t;
      for (let i = 0; i < P.length; i += 9) for (let k = 0; k < 4; k++) {
        const v = i + (k > 2 ? 6 : k * 3), w = (v / 3) * 2;
        let x = P[v] - pv[0], y = P[v + 1] - pv[1], z = P[v + 2] - pv[2], nx = N[v], ny = N[v + 1], nz = N[v + 2];
        if (ang) { if (ax === 0) { const y2 = y * ca - z * sa, z2 = y * sa + z * ca; y = y2; z = z2; const ny2 = ny * ca - nz * sa, nz2 = ny * sa + nz * ca; ny = ny2; nz = nz2; }
          else if (ax === 1) { const x2 = x * ca + z * sa, z2 = -x * sa + z * ca; x = x2; z = z2; const nx2 = nx * ca + nz * sa, nz2 = -nx * sa + nz * ca; nx = nx2; nz = nz2; }
          else { const x2 = x * ca - y * sa, y2 = x * sa + y * ca; x = x2; y = y2; const nx2 = nx * ca - ny * sa, ny2 = nx * sa + ny * ca; nx = nx2; ny = ny2; } }
        x += pv[0]; y += pv[1]; z += pv[2];
        const wx = (x * cy + z * sy) * S, wz = (-x * sy + z * cy) * S, wnx = nx * cy + nz * sy;
        const sh = clamp(0.8 + 0.2 * ny - 0.15 * Math.abs(wnx), 0.5, 1) * 255;
        MBN.v(p.x - ex + wx, p.y - ey + bob + y * S, p.z - ez + wz, T[w], 1 - T[w + 1], Math.min(255, sh * tint[0]) | 0, Math.min(255, sh * tint[1]) | 0, Math.min(255, sh * tint[2]) | 0, 255, L[0], L[1]);
      }
    }
    if (V.glow) for (let k = n0; k < MBN.n; k++) MBN.u[(k * 7 + 5) * 4 + 6] = 120;   // diamond, neon, rainbow, galaxy: glow in their own colours
  }
  if (MBN.n) drawMB(npcMesh, MBN, PTX[key]);
  }
  PETQ = [];
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
}
function drawGear(partial, ex, ey, ez) {
  const dt = FD;
  for (const e of NPCS) { if (!e.ready || !e.gear) continue; const dx = e.x - ex, dz = e.z - ez; if (dx * dx + dz * dz > 48 * 48) continue;
    emitGear(e, lerp(e.px, e.x, partial), lerp(e.py, e.y, partial), lerp(e.pz, e.z, partial), ex, ey, ez, dt); }
  emitGear(ME, lerp(P.px, P.x, partial), lerp(P.py, P.y, partial), lerp(P.pz, P.z, partial), ex, ey, ez, dt);
  drawPets(ex, ey, ez);
}
// Coins: the lobby pays them (into play/gear.js's store), and tells the converter so it can say so
function pay(n, why) { if (!GR() || !n) return; try { GR().earn(n, why); } catch (e) {} if (EMBED) try { parent.postMessage({ type: 'grug-coins', n, why }, '*'); } catch (e) {} }

/* ---------------- billboards and the bonus island (December 2026, the owner's call) ----------------
   Ads for the owner's communities and itch.io packs on eight double-sided billboards: three floating over the arena,
   four round the outer obby and one over the bonus island. Every board shows a different ad, each moving on every
   8 seconds (a slide to the next, a band of light sweeping across, a pulsing edge), and a click on one opens what it
   shows. The bonus island is up a short parkour climb behind the spawn: three pads (the Roblox group, the Discord,
   itch.io); stepping on one asks the converter (grug-reward) to offer 50 Pearls for taking a look, once each. */
const ADS = [
  { id: 'roblox', bg: '#e8372c', fg: '#ffffff', title: 'Join Grug Digital', sub: 'our Roblox group', img: '/static/grug/logo-tile.svg', url: 'https://www.roblox.com/communities/1037127693/Grug-Digital#!/about' },
  { id: 'chars', bg: '#ffd84a', fg: '#1f1a17', title: 'Grug Characters', sub: 'blocky R6 packs on itch.io', img: '/static/og/grug-characters-general-1-blocky-r6-characters.jpg', url: 'https://polysw.itch.io/grug-characters-general-1' },
  { id: 'discord', bg: '#5865f2', fg: '#ffffff', title: 'Join our Discord', sub: 'new packs and tools first', img: '/static/grug/logo-tile.svg', url: 'https://discord.gg/3ENePvNGJy' },
  { id: 'hats', bg: '#ff8ad0', fg: '#1f1a17', title: 'Blocky Hats', sub: 'hat packs on itch.io', img: '/static/og/hats-headgear-blocky-hats.jpg', url: 'https://polysw.itch.io/hats-headgear' },
  { id: 'g3d', bg: '#9be338', fg: '#1f1a17', title: 'Grug 3D 4', sub: 'make 3D games with blocks', img: '/static/grug/tools/grug-3d-4-block-coding-3d-game-engine.webp', url: 'https://polysw.itch.io/grug-3d-4' },
  { id: 'critters', bg: '#7ac8ff', fg: '#1f1a17', title: 'Kawaii Critter Hats', sub: 'on itch.io', img: '/static/og/kawaii-critter-hats-blocky-hats.jpg', url: 'https://polysw.itch.io/kawaii-critter-hats' },
  { id: 'chroma', bg: '#26c6da', fg: '#1f1a17', title: 'Grug 3D Chroma', sub: 'tiny 3D games for handhelds', img: '/static/grug/tools/grug-3d-chroma-retro-handheld-game-engine.webp', url: 'https://polysw.itch.io/grug-3d-chroma' },
  { id: 'bows', bg: '#b27aff', fg: '#ffffff', title: 'Bows, Buns & Blooms', sub: 'hair accessories on itch.io', img: '/static/og/bows-buns-blooms-blocky-hair-accessories.jpg', url: 'https://polysw.itch.io/bows-buns-blooms' },
  { id: 'wings', bg: '#ff9a3a', fg: '#1f1a17', title: 'Wings, Capes & Pet Gear', sub: 'on itch.io', img: '/static/og/wings-capes-pet-gear-blocky-avatar-accessories.jpg', url: 'https://polysw.itch.io/wings-capes-pet-gear' },
  { id: 'itch', bg: '#fa5c5c', fg: '#ffffff', title: 'Every Grug pack', sub: 'polysw on itch.io', img: '/static/grug/logo-tile.svg', url: 'https://polysw.itch.io/' },
];
const AD_MS = 8000;
const REWARDS = [   // the bonus island's pads: x from the island's middle, the colour of the pad, the words over it
  { id: 'roblox', dx: -5, block: 'red_concrete', label: 'Roblox' },
  { id: 'discord', dx: 0, block: 'blue_concrete', label: 'Discord' },
  { id: 'itch', dx: 5, block: 'pink_concrete', label: 'itch.io' },
];
const BONUS = { x: 0, z: 56, y: Y + 6 };   // the bonus island's middle and its floor (feet)
let claimed = new Set();
// the climb from the back of the spawn island, and the bonus island itself (built with everything else)
function buildBonus(q) {
  const COL = ['red_concrete', 'yellow_concrete', 'blue_concrete', 'lime_concrete', 'pink_concrete', 'orange_concrete'].map(B);
  let prev = { x: 0.5, z: 42.5, w: 3, d: 1, y: Y };
  for (let i = 0; i < 5; i++) {
    const side = i % 2 ? 1 : -1, p = prev;
    const c = nextPlat(p, s => [p.x + side * s * 0.5, p.z + s * 0.87], 1, 1, p.y + 1, GAP(1));
    for (let dx = 0; dx < c.w; dx++) for (let dz = 0; dz < c.d; dz++) q(Math.floor(c.x - c.w / 2 + .5) + dx, c.y - 1, Math.floor(c.z - c.d / 2 + .5) + dz, COL[i % COL.length]);
    prev = c; if (i % 2 === 0) orb(c.x, c.y + 2.2, c.z, i + 2);
  }
  BONUS.y = prev.y + 1;
  const z0 = Math.floor(prev.z + 2.4);   // the island's near edge: one up and a short jump from the last step
  BONUS.z = z0 + 3;
  for (let x = -8; x <= 8; x++) for (let z = z0; z < z0 + 7; z++) {
    q(x, BONUS.y - 1, z, B('white_concrete')); q(x, BONUS.y - 2, z, B('stone_bricks'));
    if (Math.abs(x) < 7 && z > z0 && z < z0 + 6) q(x, BONUS.y - 3, z, B('mossy_stone_bricks'));
  }
  for (const r of REWARDS) for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) q(r.dx + dx, BONUS.y - 1, BONUS.z + dz, B(r.block));
  for (const x of [-8, 8]) { q(x, BONUS.y, z0 + 6, B('stripped_spruce_log')); q(x, BONUS.y + 1, z0 + 6, B('sea_lantern')); lamp(q, x, BONUS.y + 1, z0 + 6, x < 0 ? 0 : 5, 16); }
}
function onReward() {   // the pad you're standing on (feet on its floor), if any
  if (!P.onGround || Math.abs(P.y - BONUS.y) > 0.1) return null;
  for (const r of REWARDS) if (Math.abs(P.x - (r.dx + .5)) < 1.5 && Math.abs(P.z - (BONUS.z + .5)) < 1.5) return r.id;
  return null;
}

// the pictures: one canvas per ad (drawn once its picture is in), and the billboard's canvas, redrawn as it animates
const AD_W = 1024, AD_H = 512, adPics = {};
function adCard(ad) {
  const c = cnv(AD_W, AD_H), x = c.getContext('2d');
  x.fillStyle = ad.bg; x.fillRect(0, 0, AD_W, AD_H);
  const im = adPics[ad.id];
  if (im) {   // the picture on the left, cut to fill, with a rounded frame
    const pw = 560, ph = AD_H - 64, s = Math.max(pw / im.width, ph / im.height), sw = pw / s, sh = ph / s;
    x.save(); x.beginPath(); x.roundRect ? x.roundRect(32, 32, pw, ph, 28) : x.rect(32, 32, pw, ph); x.clip();
    if (/svg$/.test(ad.img)) { x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(32, 32, pw, ph); x.drawImage(im, 32 + pw / 2 - 150, 32 + ph / 2 - 150, 300, 300); }
    else x.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, 32, 32, pw, ph);
    x.restore();
  }
  x.fillStyle = ad.fg; x.textAlign = 'left'; x.textBaseline = 'top';
  const tx = im ? 624 : 64, tw = AD_W - tx - 40;
  let fs = 92; x.font = `${fs}px DigitalDisco`;
  const words = ad.title.split(' '), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > tw && line) { lines.push(line); line = w; } else line = t; }
  lines.push(line);
  lines.forEach((l, i) => x.fillText(l, tx, 70 + i * fs * 1.05));
  x.font = '46px DigitalDisco'; x.globalAlpha = 0.85;
  const sy = 70 + lines.length * fs * 1.05 + 24; const sw2 = ad.sub.split(' '); let l2 = '', n = 0;
  for (const w of sw2) { const t = l2 ? l2 + ' ' + w : w; if (x.measureText(t).width > tw && l2) { x.fillText(l2, tx, sy + n++ * 52); l2 = w; } else l2 = t; }
  x.fillText(l2, tx, sy + n * 52); x.globalAlpha = 1;
  return c;
}
// the boards' pictures: one atlas, a slot per board (CW x CH), each slot repainted on its own: every frame while it
// slides to its next ad, otherwise one slot a frame in turn (so the light sweeps without repainting all eight at once)
const CW = 640, CH = 320, COLS = 2;
const BB = { canvas: null, ctx: null, tex: null, cards: [], t0: 0, turn: 0 };
function initAds() {
  BB.canvas = cnv(CW * COLS, CH * Math.ceil(BOARDS.length / COLS)); BB.ctx = BB.canvas.getContext('2d'); BB.t0 = performance.now();
  BB.cards = ADS.map(adCard);
  ADS.forEach((ad, i) => loadImg(ad.img).then(im => { adPics[ad.id] = im; BB.cards[i] = adCard(ad); }).catch(() => {}));
  BB.tex = glTex(BB.canvas, true);
  gl.bindTexture(gl.TEXTURE_2D, BB.tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.bindTexture(gl.TEXTURE_2D, atlasTex);
}
// board b's ad now, and how far it is through sliding to the next (each board is a step and a bit apart, so no two
// boards ever show the same ad, and they don't all change at once)
const adNow = (b, now) => { const t = now - BB.t0 + b * 1000, i = Math.floor(t / AD_MS), k = (t % AD_MS) / AD_MS;
  return { a: (i + b) % ADS.length, n: (i + b + 1) % ADS.length, slide: clamp((k - 0.925) / 0.075, 0, 1), t }; };
function paintSlot(b, now) {
  const { a, n, slide, t } = adNow(b, now), x = BB.ctx, ox = (b % COLS) * CW, oy = Math.floor(b / COLS) * CH, e = slide * slide * (3 - 2 * slide);
  x.save(); x.beginPath(); x.rect(ox, oy, CW, CH); x.clip(); x.translate(ox, oy);
  x.drawImage(BB.cards[a], -e * CW, 0, CW, CH); if (e > 0) x.drawImage(BB.cards[n], (1 - e) * CW, 0, CW, CH);
  const sx = ((t / 2200) % 1.6 - 0.3) * CW, g = x.createLinearGradient(sx - 80, 0, sx + 80, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.setTransform(1, 0, -0.35, 1, ox, oy); x.fillStyle = g; x.fillRect(sx - 90, 0, 180 + CH, CH); x.setTransform(1, 0, 0, 1, ox, oy);
  const pulse = 0.55 + 0.45 * Math.sin(t / 260);
  x.lineWidth = 12; x.strokeStyle = `rgba(255,255,255,${0.35 + 0.4 * pulse})`; x.strokeRect(6, 6, CW - 12, CH - 12);
  x.restore();
  gl.bindTexture(gl.TEXTURE_2D, BB.tex);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, ox, oy, gl.RGBA, gl.UNSIGNED_BYTE, x.getImageData(ox, oy, CW, CH));
}
function paintBoards(now) {
  let n = 0;
  for (let b = 0; b < BOARDS.length; b++) if (adNow(b, now).slide > 0) { paintSlot(b, now); n++; }
  if (!n) { paintSlot(BB.turn % BOARDS.length, now); BB.turn++; }
}
// where the boards are: [centre x, y, z, width, height, facing yaw] (0 faces +z); the bonus island's is placed once
// the island is built. Over the arena, then round the outer obby (high over it, facing the middle), then the island.
const BOARDS = [[0, Y + 9, -27, 12, 6, 0], [-25, Y + 7, -9, 9, 4.5, -1.2], [25, Y + 7, -9, 9, 4.5, 1.2]];
for (const a of [0, PI, -PI / 4, -3 * PI / 4]) { const x = Math.cos(a) * 40, z = Math.sin(a) * 40; BOARDS.push([x, Y + 12, z, 12, 6, Math.atan2(-x, -z)]); }
BOARDS.push(null);   // the bonus island's
const boardsNow = () => { BOARDS[BOARDS.length - 1] = [BONUS.x + .5, BONUS.y + 4.5, BONUS.z + 5.5, 9, 4.5, PI]; return BOARDS; };
// a flat board: corners from its middle, size and the way it faces (it faces along yaw: 0 is +z)
function board(mb, cx, cy, cz, w, h, yaw, ex, ey, ez, u0, u1, v0, v1) {
  const rx = Math.cos(yaw) * w / 2, rz = -Math.sin(yaw) * w / 2, fx = Math.sin(yaw) * 0.04, fz = Math.cos(yaw) * 0.04;
  const x0 = cx - rx - ex, x1 = cx + rx - ex, z0 = cz - rz - ez, z1 = cz + rz - ez, y0 = cy - h / 2 - ey, y1 = cy + h / 2 - ey;
  mb.v(x0 + fx, y0, z0 + fz, u0, v1, 255, 255, 255, 255, 15, 15); mb.v(x1 + fx, y0, z1 + fz, u1, v1, 255, 255, 255, 255, 15, 15);
  mb.v(x1 + fx, y1, z1 + fz, u1, v0, 255, 255, 255, 255, 15, 15); mb.v(x0 + fx, y1, z0 + fz, u0, v0, 255, 255, 255, 255, 15, 15);
}
// the frame each board hangs in: a dark border and two thin poles down to nothing (they float)
function boardFrame(cx, cy, cz, w, h, yaw, ex, ey, ez) {
  const rx = Math.cos(yaw), rz = -Math.sin(yaw), Tt = BL[B('black_concrete')].tex[3];
  const bar = (ax, ay, az, bx, by, bz) => { const n0 = MBA.n; itemCube(MBA, B('black_concrete'), 0, 0, 0, 0, 1, 15, 0); const c = [(ax + bx) / 2, (ay + by) / 2, (az + bz) / 2], sx = Math.abs(bx - ax) + .12, sy = Math.abs(by - ay) + .12, sz = Math.abs(bz - az) + .12;
    for (let k = n0; k < MBA.n; k++) { const q = k * 7; MBA.f[q] = c[0] - ex + MBA.f[q] * sx; MBA.f[q + 1] = c[1] - ey + MBA.f[q + 1] * sy; MBA.f[q + 2] = c[2] - ez + MBA.f[q + 2] * sz; } };
  const L = [cx - rx * w / 2, cz - rz * w / 2], R = [cx + rx * w / 2, cz + rz * w / 2], y0 = cy - h / 2, y1 = cy + h / 2;
  bar(L[0], y1, L[1], R[0], y1, R[1]); bar(L[0], y0, L[1], R[0], y0, R[1]); bar(L[0], y0, L[1], L[0], y1, L[1]); bar(R[0], y0, R[1], R[0], y1, R[1]);
}
function drawAds(ex, ey, ez) {
  if (!BB.tex) initAds();
  const now = performance.now(); paintBoards(now);
  MBN.n = 0;
  boardsNow().forEach(([x, y, z, w, h, yaw], b) => {   // both sides show the picture, the right way round from where you are
    const fy = Math.atan2(ex - x, ez - z), face = Math.cos(fy - yaw) > 0 ? yaw : yaw + PI;
    const u0 = (b % COLS) / COLS, u1 = u0 + 1 / COLS, rows = Math.ceil(BOARDS.length / COLS), v0 = Math.floor(b / COLS) / rows, v1 = v0 + 1 / rows;
    board(MBN, x, y, z, w, h, face, ex, ey, ez, u0, u1, v0, v1);
    boardFrame(x, y, z, w, h, yaw, ex, ey, ez);
  });
  drawMB(npcMesh, MBN, BB.tex);
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
}
// which board is under a point of the screen (this page's coordinates), and the ad it shows
function adAt(cx, cy) {
  if (!BB.tex) return null;
  const ray = rayAt(cx, cy); if (!ray) return null;
  const [o, d] = ray; let best = null, bt = 1e9;
  boardsNow().forEach(([x, y, z, w, h, yaw], b) => {
    const nx = Math.sin(yaw), nz = Math.cos(yaw), den = d[0] * nx + d[2] * nz; if (Math.abs(den) < 1e-4) return;
    const t = ((x - o[0]) * nx + (z - o[2]) * nz) / den; if (t <= 0 || t > 90 || t >= bt) return;
    const px = o[0] + d[0] * t - x, py = o[1] + d[1] * t - y, pz = o[2] + d[2] * t - z, along = px * Math.cos(yaw) - pz * Math.sin(yaw);
    if (Math.abs(along) <= w / 2 && Math.abs(py) <= h / 2) { bt = t; best = b; }
  });
  if (best == null) return null;
  // something solid in front of the board hides it
  for (let t = 0.3; t < bt - 0.3; t += 0.25) { const id = getB(Math.floor(o[0] + d[0] * t), Math.floor(o[1] + d[1] * t), Math.floor(o[2] + d[2] * t)); if (id && OPQ[id]) return null; }
  return ADS[adNow(best, performance.now()).a];
}
function adClick(cx, cy) {
  const ad = adAt(cx, cy); if (!ad) return false;
  try { (EMBED ? parent : window).open(ad.url, '_blank', 'noopener'); } catch (e) {}
  return true;
}

/* ---------------- words on the screen: names, the pads, the round, the shift-lock dot ---------------- */
const EMBED = window.parent !== window;   // inside the converter, whose own bar covers the top of this view
// dressing on a phone (the converter's panel open): only your character in the world, no thumbstick, Jump, names or
// round; one finger turns the camera round you. Play brings the controls back.
let panel = EMBED;
const quiet = () => panel && isTouch;
function setPanel(on) {
  panel = on; document.documentElement.classList.toggle('dressing', quiet());
  // dressing: you turn to face the camera, a step back, so your whole character is in the middle of the view
  // the camera's reach: close in the editor (CAM_FAR), far in play (PLAY_FAR, the owner's call: zoom right out to play)
  if (on) { if (!CAM.edit) CAM.playT = CAM.target; CAM.edit = true; CAM.max = CAM_FAR; }
  else if (CAM.edit) { CAM.edit = false; CAM.max = PLAY_FAR; CAM.target = clamp(CAM.playT || PLAY_START, CAM.min, CAM.max); }
  if (on && started) { P.byaw = P.pbyaw = P.yaw + PI; CAM.target = CAM_FAR; CAM.spin = null; }
}
let ownBanner = true, lastHud = '';
function overlay(ctx, s) {
  if (mode !== 'game' || !showHUD || quiet() || STUDIO) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2), fs = Math.max(11, Math.round(7 * s));
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  const label = (t, x, y, z, col, size) => {
    const p = toScreen(x, y, z); if (!p) return;
    ctx.font = `${size}px DigitalDisco`;
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(t, p[0] + Math.max(1, size / 12), p[1] + Math.max(1, size / 12));
    ctx.fillStyle = col; ctx.fillText(t, p[0], p[1]);
  };
  // the two pads
  label(me.status === 'join' ? 'JOIN ✓' : 'JOIN', (PADS.join.x0 + PADS.join.x1) / 2, Y + 1.6, (PADS.join.z0 + PADS.join.z1) / 2, '#b6f36a', fs * 2.2);
  label(me.status === 'afk' ? 'AFK ✓' : 'AFK', (PADS.afk.x0 + PADS.afk.x1) / 2, Y + 1.6, (PADS.afk.z0 + PADS.afk.z1) / 2, '#e8e8e8', fs * 2.2);
  // the bonus island's pads
  for (const r of REWARDS) { const d = Math.hypot(r.dx + .5 - P.x, BONUS.z + .5 - P.z); if (d > 30) continue;
    label(r.label, r.dx + .5, BONUS.y + 1.9, BONUS.z + .5, '#fff', fs * 1.2);
    if (!claimed.has(r.id)) label('+50 Pearls', r.dx + .5, BONUS.y + 1.3, BONUS.z + .5, '#ffe14a', fs); }
  // names over the other players' heads (near ones); IT, AFK and Customizing under the name
  for (const e of NPCS) {
    if (!e.ready) continue;
    const d = Math.hypot(e.x - P.x, e.y - P.y, e.z - P.z); if (d > 26) continue;
    ctx.globalAlpha = clamp(1.4 - d / 26, 0.3, 1);
    const top = e.y + (e.look && e.look.bw && e.look.bw.hat ? 2.6 : 2.25);
    const tag = G.phase === 'round' && G.it === e && G.game === 'tag' ? 'IT' : e.role === 'custom' ? 'Customizing' : e.role === 'afk' ? 'AFK' : '';
    if (G.phase === 'round' && G.it === e && G.stun > 0) label('Stunned', e.x, top + (tag === 'IT' ? 1.0 : 0.45), e.z, '#ffd84a', fs);
    if (tag === 'IT') label(tag, e.x, top + 0.5, e.z, '#ff5a4a', fs * 1.4);
    else if (tag) label(tag, e.x, top + 0.38, e.z, tag === 'AFK' ? '#cfcfcf' : '#ffd84a', fs * 0.9);
    label(e.name, e.x, top, e.z, '#fff', fs);
  }
  ctx.globalAlpha = 1;
  const W2 = ctx.canvas.width, H2 = ctx.canvas.height;
  // shift lock: the little ring in the middle (R6's lock dot)
  if (CAM.shift && !CAM.first) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 * dpr; ctx.beginPath(); ctx.arc(W2 / 2, H2 / 2, 7 * dpr, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = dpr; ctx.beginPath(); ctx.arc(W2 / 2, H2 / 2, 8.5 * dpr, 0, TAU); ctx.stroke(); }
  // the round, top middle (under the converter's bar when it's showing)
  let top = '', col = '#fff';
  const mmss = t => `${Math.floor(Math.max(0, t) / 60)}:${String(Math.ceil(Math.max(0, t)) % 60).padStart(2, '0')}`;
  if (G.phase === 'intermission' || G.phase === 'wait') top = `Next: ${TITLE[GAMES[G.next % GAMES.length]]}  ${Math.max(0, Math.ceil(G.t))}`;
  else if (G.phase === 'round' && G.game === 'party') { const c = PARTY[G.pc]; top = G.bp.stage === 'show' ? `${c[1]}!` : 'Block Party'; col = G.bp.stage === 'show' ? c[2] : '#fff'; }
  else if (G.phase === 'round' && G.game === 'chairs') { top = G.mc.stage === 'walk' ? 'Musical Blocks: walk!' : 'Get on a gold block!'; col = G.mc.stage === 'walk' ? '#fff' : '#ffe14a'; }
  else if (G.phase === 'round' && G.game === 'koth') { const mine = G.score.get(P); top = `King of the Hill  ${mmss(G.t)}` + (mine != null ? `  You ${Math.floor(mine)}s` : ''); }
  else if (G.phase === 'round' && (G.game === 'spleef' || G.game === 'lava')) top = `${TITLE[G.game]}  ${G.list.length} left`;
  else if (G.phase === 'round') { top = `${TITLE[G.game]}  ${mmss(G.t)}`; if (G.it === P) { top = me.stun > 0 ? 'Stunned!' : G.game === 'tag' ? "You're IT!" : 'You have the potato!'; col = '#ff6a5a'; } }
  else if (G.phase === 'results') { top = G.banner; col = G.win.includes(P) ? '#ffe14a' : '#fff'; }
  // the converter shows the round in its own top bar on most screens (it says so with grug-banner): send it there instead
  if (EMBED && !ownBanner) {
    const sub = G.phase === 'round' ? (G.it ? `IT: ${nameOf2(G.it)}` : `${G.list.length} playing`) : G.phase === 'results' ? (G.win.length ? G.win.map(nameOf2).slice(0, 4).join(', ') : '') : (me.status === 'join' ? "You're in" : 'Press Join to play');
    const msg = top + '|' + col + '|' + sub;
    if (msg !== lastHud) { lastHud = msg; try { parent.postMessage({ type: 'grug-hud', top, col, sub, phase: G.phase, game: G.game }, '*'); } catch (e) {} }
    top = '';
  }
  if (top) {
    ctx.font = `${fs * 1.6}px DigitalDisco`; ctx.textBaseline = 'top';
    const w = ctx.measureText(top).width, h = fs * 2.3, y0 = (!EMBED ? 10 : panel ? 66 : innerHeight > innerWidth ? 92 : innerHeight <= 520 ? 86 : 12) * dpr;   // under the converter's bar, or under its buttons when they're along the top
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(W2 / 2 - w / 2 - fs, y0, w + fs * 2, h);
    ctx.fillStyle = col; ctx.fillText(top, W2 / 2, y0 + fs * .4);
  }
  ctx.restore();
}

/* ---------------- the player: pads, checkpoints, falling ---------------- */
function playerTick() {
  const fx = Math.floor(P.x), fz = Math.floor(P.z), ground = P.onGround && Math.abs(P.y - Y) < 0.1;
  const inPad = p => fx >= p.x0 && fx < p.x1 && fz >= p.z0 && fz < p.z1;
  const at = ground ? (inPad(PADS.join) ? 'join' : inPad(PADS.afk) ? 'afk' : null) : null;
  if (at && at !== me.padAt) setStatus(at);
  me.padAt = at;
  const rw = onReward();
  if (rw && rw !== me.rewardAt) { playSound('pop'); if (EMBED) try { parent.postMessage({ type: 'grug-reward', id: rw }, '*'); } catch (e) {} }
  me.rewardAt = rw;
  const fin = COURSE[COURSE.length - 1];
  if (fin && onPlat(P, fin) && !me.done) { me.done = true; playSound('pop'); if (GR()) pay(GR().EARN.obby, 'obby'); } else if (me.done && !onPlat(P, fin)) me.done = false;
}
function toSpot(x, y, z) { P.x = P.px = x; P.y = P.py = y; P.z = P.pz = z; P.mx = P.my = P.mz = 0; P.fall = 0; }
function fell() {
  if (G.phase === 'round' && G.list.includes(P)) return;   // the round puts you back
  toSpot(SPAWN[0], SPAWN[1], SPAWN[2]);   // no checkpoints (the owner's call): always back to the spawn
}
function respawn() {   // R, as in R6: back to the spawn (out of a round, if you were in one)
  if (G.list.includes(P)) leaveRound(P);
  toSpot(SPAWN[0], SPAWN[1], SPAWN[2]);
}

/* ---------------- the R6 camera and controls (the owner's R6 baseplate, December 2026) ----------------
   The cursor stays free: hold the right mouse button and drag to turn the camera round your character (the pointer is
   held only while the button is down), scroll to zoom (all the way in is first person), ← → turn the camera too.
   Shift is shift lock: the pointer is held, the camera sits over your right shoulder, your character faces where it
   looks, and a ring marks the middle; Shift again or Esc lets go. WASD / ↑ ↓ move you the way the camera faces, Space
   jumps (hold it to keep jumping), R respawns. The camera looks at your head, stays above the floor and comes in
   front of any block in the way. Its yaw and pitch are the engine's own P.yaw and P.pitch (so touch and a gamepad turn
   it too); its distance is CAM. In studs: 12.5 out to start (here closer, to show your character), 0.5 to 128. */
/* the furthest the camera goes (the owner's call, December 13): 1.9 blocks, where the character fills about 70% of the
   view's height on every screen (the field of view is vertical, so the share doesn't change with the screen's shape) */
const CAM_FAR = 1.9, PLAY_FAR = 128 * STUD, PLAY_START = 3.6;   // the editor's reach; in play, out to 128 studs, starting at 3.6 blocks
const CAM = { dist: CAM_FAR, target: CAM_FAR, min: 0.5 * STUD, max: CAM_FAR, edit: true, playT: PLAY_START, shift: false, rmb: false, locked: false, first: false, turn: 0, spin: null, last: 0 };
const PITCH = 1.396;   // about 80 degrees, up or down
// Inside the converter the converter holds the mouse (its virtual cursor, vcursor.js): the lock is always on there, so
// nothing here locks or frees it. On its own, this page locks the mouse while the camera needs it.
const VC = () => { try { return EMBED && parent.GRUG_VC && parent.GRUG_VC.on ? parent.GRUG_VC : null; } catch (e) { return null; } };
function lockMouse() { const v = VC(); if (v) { v.lock(); return; } if (EMBED) return; try { const r = glCanvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
function freeMouse() { if (EMBED) return; if (document.pointerLockElement) try { document.exitPointerLock(); } catch (e) {} }
function setShift(on) {
  CAM.shift = on;
  if (on) lockMouse(); else if (!CAM.rmb && !CAM.first) freeMouse();
}
function camera(ex, ey, ez) {
  catchUp();
  const now = performance.now(), dt = CAM.last ? Math.min(0.1, (now - CAM.last) / 1000) : 1 / 60; CAM.last = now; FD = dt;
  P.yaw += CAM.turn * 2.4 * dt;
  if (CAM.spin) { const k = Math.min(1, (now - CAM.spin.at) / CAM.spin.ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; P.yaw = CAM.spin.from + e * TAU; if (k >= 1) CAM.spin = null; }
  P.pitch = clamp(P.pitch, -PITCH, PITCH);
  CAM.dist += (CAM.target - CAM.dist) * (1 - Math.exp(-14 * dt));
  CAM.first = CAM.target <= CAM.min + 0.01;
  // the subject: the head (1.5 studs above the middle of the body), over the right shoulder in shift lock
  // while you dress, the camera looks at the middle of your body, so the whole character sits in the middle of the view
  CAM.mid = (CAM.mid || 0) + ((panel ? 1 : 0) - (CAM.mid || 0)) * (1 - Math.exp(-6 * dt));
  const fx = ex, fy = ey - P.eye() + (4.5 - 1.9 * CAM.mid) * STUD, fz = ez, c = -P.pitch, cp = Math.cos(c);
  let ox = 0, oz = 0; if (CAM.shift && !CAM.first) { ox = Math.cos(P.yaw) * 1.75 * STUD; oz = -Math.sin(P.yaw) * 1.75 * STUD; }
  const dx = Math.sin(P.yaw) * cp, dy = Math.sin(c), dz = Math.cos(P.yaw) * cp, ax = fx + ox, ay = fy, az = fz + oz;
  let d = CAM.dist;
  for (let t = 0.15; t < d + 0.12; t += 0.08) { const id = getB(Math.floor(ax + dx * t), Math.floor(ay + dy * t), Math.floor(az + dz * t)); if (id && OPQ[id]) { d = Math.max(CAM.min, t - 0.12); break; } }
  camState.third = d > 1.2 * STUD;
  return { x: ax + dx * d, y: ay + dy * d, z: az + dz * d, yaw: P.yaw, pitch: P.pitch };
}
const faceCam = () => CAM.shift || CAM.first;   // otherwise your character turns to the way it walks
function zoom(deltaY) {
  const f = deltaY > 0 ? 1.18 : 1 / 1.18;
  let t = CAM.target <= CAM.min + 0.01 && deltaY > 0 ? 1.6 * STUD : CAM.target * f;
  if (t < 1.3 * STUD) t = CAM.min;
  CAM.target = clamp(t, CAM.min, CAM.max);
  if (CAM.target <= CAM.min + 0.01 && !document.pointerLockElement) lockMouse();
  else if (!CAM.first && !CAM.shift && !CAM.rmb) freeMouse();
}
function key(code, down, repeat) {
  if (code === 'ArrowLeft' || code === 'ArrowRight') { CAM.keys = CAM.keys || {}; CAM.keys[code] = down; CAM.turn = (CAM.keys.ArrowLeft ? 1 : 0) - (CAM.keys.ArrowRight ? 1 : 0); return true; }
  if (!down || repeat) return code === 'ShiftLeft' || code === 'ShiftRight';
  if (code === 'ShiftLeft' || code === 'ShiftRight') { setShift(!CAM.shift); return true; }
  if (code === 'KeyR') { respawn(); return true; }
  return false;
}
function bindControls() {
  const cv = glCanvas;
  // the mouse on the world while the converter's cursor is free (before the first click, after Esc): the converter
  // takes the press (and the lock) and does the rest with its own cursor
  addEventListener('mousedown', e => {
    const v = VC(); if (!v || e.button > 2) return;
    if (e.target && e.target.closest && e.target.closest('button')) return;
    e.preventDefault(); const r = frameElement.getBoundingClientRect(); v.press(e.button, e.clientX + r.left, e.clientY + r.top);
  }, true);
  ['mouseup', 'auxclick'].forEach(t => addEventListener(t, e => { if (e.button === 3 || e.button === 4) e.preventDefault(); }));   // the mouse's back and forward buttons never leave the game
  cv.addEventListener('mousedown', e => {
    if (VC()) return;
    if (e.button === 2) { CAM.rmb = true; lockMouse(); }
    else if ((CAM.shift || CAM.first) && !document.pointerLockElement) lockMouse();
  });
  addEventListener('mouseup', e => { if (e.button === 2) { CAM.rmb = false; if (!CAM.shift && !CAM.first) freeMouse(); } });
  document.addEventListener('pointerlockchange', () => {
    const was = CAM.locked; CAM.locked = document.pointerLockElement === glCanvas;
    if (was && !CAM.locked && !CAM.rmb) { CAM.shift = false; if (CAM.first) CAM.target = 1.6 * STUD; }   // Esc: out of shift lock (and first person)
  });
  addEventListener('mousemove', e => {
    if (VC() || !(CAM.rmb || CAM.shift || CAM.first)) return;
    if (!CAM.rmb && !CAM.locked) return;   // without the lock, the camera turns only while the right button is down
    if (Math.abs(e.movementX) > 250 || Math.abs(e.movementY) > 250) return;   // the jump some browsers give as the lock takes hold
    P.yaw -= e.movementX * 0.0055; P.pitch = clamp(P.pitch - e.movementY * 0.0055, -PITCH, PITCH); CAM.spin = null;
  });
  cv.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY); }, { passive: false });
  // dressing on a phone: the touch controls are away, so one finger on the world turns the camera
  let fing = null;
  cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && quiet()) { fing = [e.clientX, e.clientY, e.pointerId]; CAM.spin = null; } });
  addEventListener('pointermove', e => { if (!fing || e.pointerId !== fing[2] || pinch) return; P.yaw -= (e.clientX - fing[0]) * 0.008; P.pitch = clamp(P.pitch - (e.clientY - fing[1]) * 0.006, -PITCH, PITCH); fing[0] = e.clientX; fing[1] = e.clientY; });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, e => { if (fing && e.pointerId === fing[2]) fing = null; }));
  // pinch to zoom (phones): two fingers on the world, not one on the thumbstick (the left of the screen, lower down)
  const fingers = new Map(); let pinch = null;
  const spread = () => { const [p, q] = [...fingers.values()]; return Math.hypot(p[0] - q[0], p[1] - q[1]); };
  addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch' || (e.target && e.target.closest && e.target.closest('button'))) return;
    if (typeof mode !== 'undefined' && mode === 'game' && !quiet()) return;   // playing: the engine's touch layer pinches (setupTouch)
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size === 2) { pinch = { d: Math.max(20, spread()), t: CAM.target }; fing = null; }
  });
  addEventListener('pointermove', e => {
    if (!fingers.has(e.pointerId)) return; fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && fingers.size >= 2) CAM.target = clamp(pinch.t * pinch.d / Math.max(20, spread()), CAM.min, CAM.max);
  });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, e => { fingers.delete(e.pointerId); if (fingers.size < 2) pinch = null; }));
  // Spleef: a click or a tap on the snow (the touch layer covers the canvas, so listen on the window)
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && VC()) return; if (e.button === 0 && !(e.target && e.target.closest && e.target.closest('button'))) worldClick(e.clientX, e.clientY); });
  addEventListener('keydown', e => { if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return; if (key(e.code, true, e.repeat)) e.preventDefault(); });
  addEventListener('keyup', e => key(e.code, false));
  addEventListener('blur', () => { CAM.rmb = false; CAM.turn = 0; CAM.keys = {}; });
  // R6 has no arrow-key strafing (← → turn the camera) and no sneaking (Shift is shift lock)
  delete KEYMAP.ArrowLeft; delete KEYMAP.ArrowRight;
}
// a click on the world: Spleef's snow, or a billboard (it opens what it shows)
function worldClick(x, y) { return spleefClick(x, y) || adClick(x, y); }
// what the converter's cursor does to the world (it holds the mouse): x, y are this page's own coordinates
const captures = () => (CAM.shift || CAM.first) && !panel;   // the mouse turns the camera with no button held
window.GRUG_LOBBY = {
  look(dx, dy) { if (Math.abs(dx) > 250 || Math.abs(dy) > 250) return; P.yaw -= dx * 0.0055; P.pitch = clamp(P.pitch - dy * 0.0055, -PITCH, PITCH); CAM.spin = null; },
  rmb(on) { CAM.rmb = !!on; },
  click(x, y) { const r = glCanvas.getBoundingClientRect(); return captures() ? worldClick(r.left + r.width / 2, r.top + r.height / 2) : worldClick(x, y); },
  wheel(dy) { zoom(dy); },
  captures,
  hot(x, y) {   // what the converter's cursor is over: a billboard, Spleef's snow (during the round), or nothing
    if (captures()) return null; if (adAt(x, y)) return 'ad';
    if (G.phase === 'round' && G.game === 'spleef') { const h = pickAt(x, y); if (h && h[3] === SNOW_B && h[1] === FLOOR_Y - 1) return 'snow'; }
    return null; },
  unlocked() { CAM.rmb = false; if (CAM.shift) CAM.shift = false; },
};
// Esc with nothing held: back to the editor (the converter shows its panel)
function esc() { if (EMBED) try { parent.postMessage({ type: 'grug-esc' }, '*'); } catch (e) {} }   // the converter decides: the editor, or back to the game

/* ---------------- you: a Minecraft skin (the engine's own model), or a blocky or Kenney character ---------------- */
const ME = { id: 99, kind: 'mc', look: { shirt: 'look-grug', pants: 'look-grug', tone: '#eab892', hair: '#4a2c1a', acc: null, bw: null }, knBody: 'medium', tex: null, kn: null, j: null, clip: null, clipT: 0 };
let meSeq = 0;
async function setAvatar(av) {
  if (!av) return;
  const kind = av.kind === 'r6' || av.kind === 'kn' ? av.kind : 'mc', seq = ++meSeq;
  ME.kind = kind;
  ME.look.bw = av.bw ? { hat: av.bw.hat || null, hair: av.bw.hair || null } : null;   // Blockwear: the Minecraft character's
  if (kind === 'mc') return;
  ME.look = { shirt: av.shirt || null, pants: av.pants || null, tone: av.tone || '#eab892', hair: av.hair || '#4a2c1a', acc: av.acc || null, bw: ME.look.bw };
  if (av.knBody) ME.knBody = av.knBody;
  try {
    const [t, r] = await Promise.all([texFor('r6', ME.look), kind === 'kn' ? knRig(ME.knBody) : null]);
    if (seq !== meSeq) return;
    ME.tex = t; if (r) ME.kn = r;
  } catch (e) { console.warn('avatar', e); }
}
const kind = () => ME.kind;
// the player's limbs for the engine's Minecraft model: R6's Animate, in step with everyone else
const pose = () => animate(P, FD);

/* ---------------- the converter talks to the world ----------------
   → grug-key { code, down }: a key pressed while the converter's panel has the focus (so you can walk while you dress)
   → grug-avatar { av }: what you are (kind 'mc' | 'r6' | 'kn', clothes, accessories, skin, hair, Kenney body)
   → grug-status { status }: Join / AFK from its buttons; ← grug-status when the pads change it
   → grug-orbit-spin { ms }: one turn of the camera round you; grug-view { view }: 0 first person, 1 third
   ← grug-play-exit: Esc, to show the panel again */
addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'grug-key') { if (!key(d.code, !!d.down, !!d.repeat) && typeof KEYMAP !== 'undefined') {
      if (KEYMAP[d.code]) input[KEYMAP[d.code]] = d.down ? 1 : 0; else if (d.code === 'Space') input.jump = !!d.down; } }
  else if (d.type === 'grug-avatar') setAvatar(d.av);
  else if (d.type === 'grug-head') setHead(d);
  else if (d.type === 'grug-banner') { ownBanner = !!d.on; lastHud = ''; }
  else if (d.type === 'grug-mchead') ME.mcRound = !!d.round;
  else if (d.type === 'grug-fx') fxSet(d.on);
  else if (d.type === 'grug-npchead') setNpcHead(d);
  else if (d.type === 'grug-portrait-req' && PORTRAIT_Q.length < 4) PORTRAIT_Q.push(d.id);
  else if (d.type === 'grug-mcface') { if (ME.faceTex) try { gl.deleteTexture(ME.faceTex); } catch (e) {} ME.faceTex = d.tex ? glTex(d.tex, true) : null; }
  else if (d.type === 'grug-claimed') claimed = new Set(d.ids || []);
  else if (d.type === 'grug-play') setPanel(false);
  else if (d.type === 'grug-edit') setPanel(true);
  else if (d.type === 'grug-status') setStatus(d.status === 'join' || d.status === 'afk' ? d.status : 'lobby', true);
  else if (d.type === 'grug-orbit-spin') CAM.spin = { from: P.yaw, at: performance.now(), ms: d.ms || 2800 };
  else if (d.type === 'grug-view') { CAM.target = d.view === 0 ? CAM.min : Math.min(CAM.max, 12.5 * STUD); if (d.view === 0) lockMouse(); else if (!CAM.shift) freeMouse(); }
});

/* ---------------- the sky: three skyboxes in turn (the owner's pictures, December 2026) ----------------
   Midday, then sunset, night, morning (the sunset sky again) and back, crossfading; the light, the fog and Minecraft's
   flat clouds follow. Everyone starts at midday. ?sky=day | sunset | night holds one, for a look at it. */
const SKIES = {
  day:    { file: 'sky-day.webp',    sub: 0,   tint: [1, 1, 1],          fog: [174, 196, 242], br: 1, spec: [1, 0.97, 0.9, 0.32], lamp: 0.22 },
  sunset: { file: 'sky-sunset.webp', sub: 1,   tint: [1.08, 0.95, 0.87], fog: [249, 223, 196], br: 0.95, spec: [1, 0.78, 0.55, 0.3], lamp: 0.65 },
  night:  { file: 'sky-night.webp',  sub: 7.4, tint: [0.72, 0.8, 1.1],   fog: [45, 58, 104],   br: 0.3, spec: [0.65, 0.75, 1, 0.5], lamp: 1.35 },
};
const SKY_TURN = 900;   // the sun (and the moon) is at 0.92 across, 0.22 down in all three pictures
const CYCLE = [['day', 150], ['sunset', 45], ['night', 100], ['sunset', 40]];   // seconds each, the crossfade inside
const FADE = 10, CYCLE_LEN = CYCLE.reduce((a, c) => a + c[1], 0);
const HOLD = new URLSearchParams(location.search).get('sky') || (STUDIO ? 'day' : null);   // the studio is always midday
const skyTex = {};
let skyT0 = 0;
function loadSkies() {
  for (const [k, o] of Object.entries(SKIES)) loadImg(o.file).then(img => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.bindTexture(gl.TEXTURE_2D, atlasTex); skyTex[k] = t;
    if (W) W.dirtyBD = true;
  }).catch(e => console.warn('sky', k, e));
}
function sky(ss) {
  let a, b, m;
  if (HOLD && SKIES[HOLD]) { a = b = HOLD; m = 0; }
  else {
    let t = ((performance.now() - skyT0) / 1000) % CYCLE_LEN, i = 0;
    while (t >= CYCLE[i][1]) { t -= CYCLE[i][1]; i++; }
    a = CYCLE[i][0]; b = CYCLE[(i + 1) % CYCLE.length][0]; m = clamp((t - (CYCLE[i][1] - FADE)) / FADE, 0, 1);
    m = m * m * (3 - 2 * m);
  }
  if (!skyTex[a] || !skyTex[b]) return null;
  const A = SKIES[a], Bs = SKIES[b], L = (x, y) => x + (y - x) * m;
  ss.fog = A.fog.map((v, k) => L(v, Bs.fog[k]) / 255);
  ss.skySub = L(A.sub, Bs.sub); ss.br = L(A.br, Bs.br);
  ss.tint = A.tint.map((v, k) => L(v, Bs.tint[k]));
  ss.star = 0; ss.rise = [0, 0, 0, 0];
  // the sky turns slowly (one turn in SKY_TURN seconds), so its clouds drift; the sun turns with it
  const rot = ((performance.now() - skyT0) / 1000 / SKY_TURN) % 1, az = (0.42 - rot) * TAU;
  ss.sunDir = [Math.cos(az) * 0.638, 0.77, Math.sin(az) * 0.638]; SUN_NOW = ss.sunDir; ss.spec = A.spec.map((v, k) => L(v, Bs.spec[k])); LAMPK = L(A.lamp, Bs.lamp);
  return { a: skyTex[a], b: skyTex[b], mix: m, rot };
}

/* ---------------- start, tick ---------------- */
let started = false;
function start() {
  newW(-1, 'Lobby', 20261213, { type: 'void', rules: { daylight: false, randomTicks: false } });
  W.time = 6000; W.saveAfterLoad = false;
  if (STUDIO) buildStudio(); else build();
  W.spawn = SPAWN.slice();
  // you stand on the spawn facing the camera (south), the arena behind you; the camera looks north over the island
  P.x = P.px = SPAWN[0]; P.y = P.py = SPAWN[1] + 0.01; P.z = P.pz = SPAWN[2]; P.yaw = 0; P.pitch = -0.18; P.byaw = P.pbyaw = PI; P.needsTop = false; P.view = 1;
  // fewer other players on phones and tablets (the owner's call: lighter on them), the full lobby elsewhere
  const NPC_N = STUDIO ? 0 : TOUCHY ? 6 : KINDS.length;
  for (let i = 0; i < NPC_N; i++) NPCS.push(makeNpc(i));
  askHeads();
  readGear();
  NPCS.forEach(e => { if (GR() && Math.random() < .4) { const v = Math.random() < .5 ? GR().rollVariant() : 'normal'; e.gear = { pet: pick(GR().ITEMS).id + (v === 'normal' ? '' : '@' + v) }; } });   // some players have a pet
  Promise.all([pieceIndex('hats'), pieceIndex('acc')]).then(() => NPCS.forEach(e => { if (e.round || Math.random() < .8) Object.assign(e.look, randomPieces(e.kind, e.round)); }));   // most players wear something (the round-headed ones always: glasses)
  G.phase = 'intermission'; G.t = 12;
  skyT0 = performance.now(); loadSkies();
  // the engine's touch buttons the lobby has no use for (sneak, debug, blocks, pause), the F5 chip and the crosshair
  const st = document.createElement('style');
  // phones (Roblox's layout): the thumbstick always showing, resting bottom left (it jumps to your thumb when you touch the
  // left of the screen), and a big Jump button bottom right; drag anywhere else to turn the camera
  st.textContent = '#gl{image-rendering:auto!important;cursor:url(/roblox-to-minecraft/convert/cursors/open.svg) 16 14,grab}#tSneak,#tDbg,#tInv,#tPause,#camChip,#clickplay,#xhair{display:none!important}html.dressing #touch,html.dressing #hud{display:none!important}html.dressing #gl{touch-action:none}' +
    'body.touch #joy{display:block!important;left:calc(env(safe-area-inset-left) + 22px);top:calc(100% - 200px);width:120px;height:120px;border:3px solid rgba(255,255,255,.55);background:radial-gradient(rgba(0,0,0,.28),rgba(0,0,0,.12))}' +
    'body.touch #joyKnob{left:31px;top:31px;width:52px;height:52px;background:rgba(255,255,255,.7)}' +
    '#tJump{width:86px!important;height:86px!important;right:calc(env(safe-area-inset-right) + 22px)!important;bottom:calc(env(safe-area-inset-bottom) + 84px)!important;border:3px solid rgba(255,255,255,.55)!important;background:rgba(20,20,20,.35)!important;font:700 15px/1 DigitalDisco,sans-serif!important}' +
    '#tJump i{font-style:normal;font-size:26px}';
  document.head.appendChild(st);
  bindControls();
  document.documentElement.classList.add('playing');
  beginLoading('Joining the lobby');
}
async function dress() {   // the other players' pictures (and rigs), a few at a time once the world is up
  for (const e of NPCS) {
    try {
      e.tex = await texFor(e.kind, e.look);
      if (e.kind === 'kn') e.kn = await knRig(e.knBody);
      e.ready = true;
    } catch (err) { console.warn('npc', e.name, err); }
  }
}
function ready() {
  if (started) return; started = true;
  setPanel(panel);
  for (const e of NPCS) { if (e.role === 'obby') { const c = COURSE[(e.id * 7) % 20]; setPos(e, c.x, c.y, c.z); e.at = COURSE.indexOf(c); e.cp = e.at; } else placeNpc(e); }
  dress();
}
function tick() {
  if (!started) return;
  lastTick = Date.now();
  if (STUDIO) { playerTick(); return; }   // the studio: just you
  roundTick(); npcPulls();
  for (const e of NPCS) npcTick(e);
  playerTick();
}
/* while the tab is hidden the browser stops drawing and the engine stops ticking; the lobby shouldn't (the owner's call:
   the game goes on with or without you). So a hidden tab keeps the rounds, the other players and their customizing going
   on a timer, which the browser runs about once a second there (once a minute after a while in Chrome): each wake plays
   the missed ticks at once, in silence and with no particles (window.GRUG_QUIET; the engine also skips both while
   hidden), and nothing is drawn. Each wake does at most a minute of play, and a gap longer than that (a sleeping
   computer) is skipped, so a wake never takes long and nothing piles up. Back on the tab, the last second catches up. */
let lastTick = 0;
/* the other players unbox pets now and then (about one every 25 seconds across the lobby), from the same banners and
   odds as yours, and wear what they get; the converter's chat log shows it (grug-feed). Not while away (quiet). */
const NPC_BANNERS = [['meadow', 65], ['jungle', 28], ['royal', 7]];
function npcPulls() {
  const G0 = GR(); if (!G0 || !G0.roll || Math.random() > 1 / (25 * 20)) return;
  const e = pick(NPCS); if (!e) return;
  let r = Math.random() * 100, bn = 'meadow'; for (const [k, pc] of NPC_BANNERS) { if (r < pc) { bn = k; break; } r -= pc; }
  const got = G0.roll(bn); e.gear = Object.assign({}, e.gear, { pet: got.id });
  if (!window.GRUG_QUIET && !document.hidden) try { parent.postMessage({ type: 'grug-feed', kind: 'pull', who: e.name, id: got.id, rarity: got.rarity }, '*'); } catch (err) {}
}
function catchUp() {
  if (!started || !lastTick || STUDIO) return;
  const gap = Date.now() - lastTick;
  if (gap < 1000) return;
  const n = Math.min(1200, Math.floor(gap / 50));
  window.GRUG_QUIET = true;
  try { for (let i = 0; i < n; i++) { W.tick++; roundTick(); npcPulls(); for (const e of NPCS) npcTick(e); } }
  finally { window.GRUG_QUIET = false; }
  for (const e of NPCS) { e.px = e.x; e.py = e.y; e.pz = e.z; e.pyaw = e.yaw; }
  lastTick = Date.now();
}
setInterval(() => { if (document.hidden) catchUp(); }, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) catchUp(); });

return { box, zoomBy: (t0, k) => { CAM.target = clamp(t0 * k, CAM.min, CAM.max); }, camTarget: () => CAM.target, mcRound: () => mcRound(), quality: () => ({ level: QA.level, ...QA_LEVELS[QA.level] }), qualityPin: l => { QA.pin = l == null ? -1 : l; if (l != null) qaSet(l); }, RES: 0.9, RBX, Y, FALL_Y, SPAWN, sky, lights, stunned, start, startRound, GAMES, ready, tick, draw, overlay, setStatus, fell, esc, camera, faceCam, kind, pose, setAvatar,
  status: () => me.status, G, NPCS, COURSE, CAM, ME, roundObby: () => ROUND_OBBY, buildRoundObby, clearRoundObby };
})();
