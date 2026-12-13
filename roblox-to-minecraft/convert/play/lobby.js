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
  for (let i = 0; i < 12; i++) {   // lantern posts on the outer edge (not where the island and the obby meet the ring)
    const a = i / 12 * TAU + PI / 12, x = Math.floor(Math.cos(a) * (RING_OUT - 1.2)), z = Math.floor(Math.sin(a) * (RING_OUT - 1.2));
    if (onLobby(x, z) || z > 14) continue;
    q(x, Y, z, B('stripped_spruce_log')); q(x, Y + 1, z, B('stripped_spruce_log')); q(x, Y + 2, z, B('sea_lantern'));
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
  const FLOWERS = [FLOWER, ROSE, B('cornflower'), B('oxeye_daisy'), B('pink_tulip'), B('allium')];
  for (let i = 0; i < 40; i++) {
    const x = -12 + Math.floor(rnd() * 25), z = 23 + Math.floor(rnd() * 20);
    if (Math.abs(x) < 3 || (z >= 25 && z <= 31 && x >= -6 && x <= 6) || Math.hypot(x, z) < RING_OUT + 1) continue;
    if ((x === -10 && z === 40) || (x === 10 && z === 39)) continue;
    q(x, Y, z, FLOWERS[i % FLOWERS.length]);
  }
  buildCourse(q);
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
    if (kind === 'cp') c.cp = true;
    prev = put(c, kind === 'cp' ? B('sea_lantern') : COL[i % COL.length]);
  }
  for (; rectGap(prev, FIN) > 2.2 && i < 120; i++) {   // stepping stones on the level, along a line to the finish
    const dx = FIN.x - prev.x, dz = FIN.z - prev.z, l = Math.hypot(dx, dz);
    const c = nextPlat(prev, s => [prev.x + dx / l * s, prev.z + dz / l * s], 1, 1, Y, GAP(0));
    if (!c) break; prev = put(c, COL[i % COL.length]);
  }
  put(FIN, GOLD_B);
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
  e.mx += (wx * RBX.speed - e.mx) * RBX.accel; e.mz += (wz * RBX.speed - e.mz) * RBX.accel;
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
const OUTFITS = ['pirate', 'builder', 'camo-hoodie', 'chef', 'cyberpunk', 'festive', 'firefighter', 'football', 'hiker', 'karate', 'mechanic',
  'breton-stripe', 'aerobics', 'business', 'look-skater', 'look-racer'];
const TONES = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac', '#d4a07a', '#a1665e', '#f5d0b0'];
const HAIR = ['#2b1d14', '#4a3020', '#8a5a2b', '#d8b26a', '#1b1b1b', '#b5462e', '#e9e0c8', '#5a3b8c'];
const KINDS = ['mc', 'r6', 'kn', 'mc', 'r6', 'mc', 'kn', 'r6', 'mc', 'r6', 'kn', 'mc', 'r6', 'mc'];
const NPCS = [];
function makeNpc(i) {
  const kind = KINDS[i % KINDS.length];
  const e = { id: i, name: NAMES[i % NAMES.length], kind, outfit: OUTFITS[i % OUTFITS.length], tone: TONES[i % TONES.length], hair: HAIR[(i * 3) % HAIR.length],
    x: 0, y: Y, z: 0, px: 0, py: Y, pz: 0, mx: 0, my: 0, mz: 0, w: 0.6, h: 1.8, onGround: false, fall: 0, yaw: rnd() * TAU, pyaw: 0,
    walk: 0, pwalk: 0, bob: 0, pbob: 0, tex: null, ready: false, kn: null, t: 0,
    role: i % 7 === 3 ? 'afk' : i % 4 === 1 ? 'obby' : 'wander', joined: i % 7 !== 3 && i % 4 !== 1, goal: null, wait: rnd() * 60 | 0, cp: 0, at: 0, stuck: 0, frozen: 0, clipT: 0 };
  e.knBody = ['medium', 'feminine', 'large', 'small'][i % 4];
  setPos(e, 0.5, Y, 38);
  return e;
}
function placeNpc(e) {
  for (let k = 0; k < 40; k++) {
    const x = e.role === 'afk' ? -12 + rnd() * 25 : -20 + rnd() * 40, z = e.role === 'afk' ? 36 + rnd() * 6 : -20 + rnd() * 62;
    if ((onLobby(x, z) || onRing(x, z)) && clearPath(x, z, x, z)) { setPos(e, x, Y, z); return; }
  }
  setPos(e, 0.5 + (rnd() - .5) * 6, Y, 38);
}
function setPos(e, x, y, z) { e.x = e.px = x; e.y = e.py = y; e.z = e.pz = z; e.mx = e.my = e.mz = 0; e.fall = 0; }

/* ---------------- the minigames ---------------- */
const GAMES = ['tag', 'potato', 'obby'];
const TITLE = { tag: 'Tag', potato: 'Hot Potato', obby: 'Obby' };
const G = { phase: 'wait', t: 8, game: null, next: 0, list: [], it: null, cd: 0, fuse: 0, fin: [], out: [], banner: '', win: [], seq: 0 };
const me = { status: 'lobby', cp: -1, padAt: null };   // 'lobby' | 'join' | 'afk'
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
function startRound() {
  G.game = GAMES[G.next++ % GAMES.length]; G.list = participants(); G.fin = []; G.out = []; G.win = []; G.it = null; G.cd = 0; G.seq++;
  if (G.list.length < 3) { G.phase = 'wait'; G.t = 5; return; }
  G.phase = 'round';
  if (G.game === 'obby') { buildRoundObby(); G.t = 45; }
  else { G.t = G.game === 'tag' ? 45 : 70; }
  G.list.forEach((a, i) => toRound(a, i));
  if (G.game === 'tag') { G.it = pick(G.list); G.it.frozen = 40; }
  if (G.game === 'potato') { G.it = pick(G.list); G.fuse = 9 + Math.random() * 5; }
  playSound('click');
}
function toRound(a, i) {
  a.onPath = G.game === 'obby'; a.at = 0; a.cp = 0;
  let x, z, y;
  if (G.game === 'obby') { const s = ROUND_OBBY[0]; x = s.x + (Math.random() - .5) * 2; z = s.z + (Math.random() - .5) * 2; y = s.y; }
  else [x, y, z] = arenaSpot(i, G.list.length);
  if (isMe(a)) { P.x = P.px = x; P.y = P.py = y; P.z = P.pz = z; P.mx = P.my = P.mz = 0; P.yaw = Math.atan2(x, z); P.byaw = P.pbyaw = P.yaw; }
  else { setPos(a, x, y, z); a.goal = null; a.at = 0; a.stuck = 0; }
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
  const iWon = win.includes(P);
  G.banner = !win.length ? 'Nobody won' : iWon ? 'You win!' : win.length > 2 ? 'Winners!' : (win.map(nameOf2).join(' & ') + (win.length > 1 ? ' win!' : ' wins!'));
  if (iWon) playSound('pop');
  setTimeout(() => {}, 0);
}
function roundTick() {
  const dt = TICK;
  G.t -= dt;
  if (G.phase === 'wait' || G.phase === 'intermission') {
    if (G.t <= 0) startRound();
    return;
  }
  if (G.phase === 'results') {
    if (G.t <= 0) { G.list.forEach(backToLobby); G.list = []; G.it = null; G.phase = 'intermission'; G.t = 14; }
    return;
  }
  // a round: anyone who fell goes back in
  for (const a of G.list) {
    if (a.y > FALL_Y + 10 && !(G.game === 'obby' && a.y < OBBY_Y - 3 && a.onGround)) continue;
    if (G.game === 'obby') toRound(a, 0); else { const s = arenaSpot(Math.random() * 8 | 0, 8); if (isMe(a)) { P.x = P.px = s[0]; P.y = P.py = s[1]; P.z = P.pz = s[2]; P.mx = P.my = P.mz = 0; } else setPos(a, s[0], s[1], s[2]); }
  }
  if (G.cd > 0) G.cd -= dt;
  if ((G.game === 'tag' || G.game === 'potato') && G.it) {
    for (const a of G.list) {
      if (a === G.it || G.cd > 0) continue;
      if (Math.hypot(a.x - G.it.x, a.z - G.it.z) < 0.95 && Math.abs(a.y - G.it.y) < 1.6) {
        G.it = a; G.cd = 1; a.frozen = G.game === 'tag' ? 20 : 6; playSound('pop', a.x, a.y, a.z, 0.6);
        smokePuff(a.x, a.y + 1, a.z, 6, 0.6); break;
      }
    }
  }
  if (G.game === 'potato' && G.it) {
    G.fuse -= dt;
    if (G.fuse <= 0) {
      const h = G.it; smokePuff(h.x, h.y + 1.2, h.z, 30, 1.4); playSound('explode', h.x, h.y, h.z, 0.5);
      G.out.push(h); G.list = G.list.filter(x => x !== h); backToLobby(h);
      if (G.list.length <= 1) return endRound(G.list.slice());
      G.it = pick(G.list); G.fuse = 7 + Math.random() * 5; G.cd = 1;
    }
  }
  if (G.game === 'obby') {
    const fin = ROUND_OBBY[ROUND_OBBY.length - 1];
    for (const a of G.list) if (!G.fin.includes(a) && fin && onPlat(a, fin)) { G.fin.push(a); playSound('pop', a.x, a.y, a.z, 0.5); }
    if (G.fin.length >= Math.min(3, G.list.length)) return endRound(G.fin.slice());
  }
  if (G.t <= 0) {
    if (G.game === 'tag') endRound(G.list.filter(a => a !== G.it));
    else if (G.game === 'potato') endRound(G.list.filter(a => a !== G.it));
    else endRound(G.fin.slice());
  }
}

/* ---------------- what each other player does ---------------- */
function npcTick(e) {
  if (!e.ready) return;
  let wx = 0, wz = 0, jump = false;
  const inRound = G.phase === 'round' && G.list.includes(e);
  if (e.frozen > 0) { e.frozen--; }
  else if (inRound && G.game !== 'obby') {
    // tag and hot potato: the one who's it chases the nearest; everyone else keeps away from it, inside the arena
    const it = G.it;
    if (it === e) { let best = null, bd = 1e9; for (const a of G.list) { if (a === e) continue; const d = Math.hypot(a.x - e.x, a.z - e.z); if (d < bd) { bd = d; best = a; } }
      if (best) { wx = best.x + best.mx * 6 - e.x; wz = best.z + best.mz * 6 - e.z; } }
    else if (it) { const dx = e.x - it.x, dz = e.z - it.z, d = Math.hypot(dx, dz) || 1;
      if (d < 7) { wx = dx / d + Math.sin(e.id + W.tick * 0.05) * 0.6; wz = dz / d + Math.cos(e.id + W.tick * 0.05) * 0.6; } else { wx = Math.sin(e.id * 3 + W.tick * 0.02); wz = Math.cos(e.id * 3 + W.tick * 0.02); } }
    const r = Math.hypot(e.x, e.z); if (r > ARENA_R - 2.2) { const k = (r - (ARENA_R - 2.2)) * 1.4; wx -= e.x / r * k; wz -= e.z / r * k; }
    if (e.onGround && Math.random() < 0.02) jump = true;
  } else if (inRound) {
    [wx, wz, jump] = followPath(e, ROUND_OBBY, 0.92);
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
    if (e.role === 'obby' && !inRound) { const c = cpBefore(COURSE, e.cp); setPos(e, c.x, c.y, c.z); e.cp = COURSE.indexOf(c); e.at = e.cp; e.onPath = true; }
    else if (!inRound) { e.role = 'wander'; e.onPath = false; placeNpc(e); }
  }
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
// Minecraft: skin colour, the Wardrobe outfit converted to the skin layout, a face and hair
async function mcTexture(e) {
  const c = cnv(64, 64), x = c.getContext('2d');
  x.fillStyle = e.tone;
  for (const p of Object.values(SK_UV)) for (const f of Object.values(p)) x.fillRect(f[0], f[1], f[2], f[3]);
  try { x.drawImage(await loadImg(`/agents/minecraft/skins/${e.outfit}-64.png`), 0, 0); } catch (err) {}
  x.fillStyle = e.hair;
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
async function r6Texture(e) {
  const c = cnv(TW, HEADY + HS), x = c.getContext('2d');
  let shirt = null, pants = null;
  try { [shirt, pants] = await Promise.all([loadImg(`/character/wardrobe/${e.outfit}/shirt.webp`), loadImg(`/character/wardrobe/${e.outfit}/pants.webp`)]); } catch (err) {}
  x.fillStyle = e.tone; x.fillRect(0, 0, TW, HEADY + HS);
  if (pants) { x.drawImage(pants, 0, 0, TW, TH); x.drawImage(pants, 0, TH, TW, TH); }
  if (shirt) x.drawImage(shirt, 0, 0, TW, TH);
  // the head: skin, hair over the top and round the back, a face on the front
  for (const [f, r] of Object.entries(HEAD_UV)) {
    x.fillStyle = e.tone; x.fillRect(r[0], r[1], r[2], r[3]);
    x.fillStyle = e.hair;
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
    return { j, G: G2, nj, IB: W0.map(mInv), head: G2.names.indexOf('Head'), tris, sp: new Float32Array(j.v.p.length), sn: new Float32Array(j.v.n.length) };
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
  return Sk[R.head];
}

/* ---------------- drawing ---------------- */
const MBN = new MB(8192);
let npcMesh = null;
const SKN = { F: [0, 0, 1], B: [0, 0, -1], R: [-1, 0, 0], L: [1, 0, 0], U: [0, 1, 0], D: [0, -1, 0] };
const shadeOf = (nw) => clamp(0.8 + 0.2 * nw[1] - 0.15 * Math.abs(nw[0]), 0.5, 1) * 255 | 0;
// one box: g its corners, uv its six faces (pixels of a texW x texH picture), turned by rot round piv (on x)
function box(mb, g, uv, tw, th, piv, rot, xf, sl, bl) {
  for (const f of ['F', 'B', 'R', 'L', 'U', 'D']) {
    const [u0, v0, w, h] = uv[f], e = 0.01;
    let n = SKN[f]; if (piv && rot) n = rotX(n, rot, [0, 0, 0]);
    const sh = shadeOf(xf(n, 0));
    for (const [fx, fy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      let p = skPoint(g, f, fx, fy); if (piv && rot) p = rotX(p, rot, piv);
      const q = xf(p, 1);
      mb.v(q[0], q[1], q[2], (u0 + e + fx * (w - 2 * e)) / tw, (v0 + e + fy * (h - 2 * e)) / th, sh, sh, sh, 255, sl, bl);
    }
  }
}
const R6_GEO = { head: [[-0.6, 4, -0.6], [0.6, 5.2, 0.6]], body: [[-1, 2, -0.5], [1, 4, 0.5]], rarm: [[-2, 2, -0.5], [-1, 4, 0.5]], larm: [[1, 2, -0.5], [2, 4, 0.5]], rleg: [[-1, 0, -0.5], [0, 2, 0.5]], lleg: [[0, 0, -0.5], [1, 2, 0.5]] };
const R6_PIV = { rarm: [-1.5, 3.5, 0], larm: [1.5, 3.5, 0], rleg: [-0.5, 2, 0], lleg: [0.5, 2, 0] };
const R6_UV = { head: HEAD_UV, body: TORSO, rarm: RLIMB, larm: LLIMB, rleg: off(RLIMB, TH), lleg: off(LLIMB, TH) };
// the limbs' swing for a character (the Minecraft walk; arms straight up in the air, the Roblox jump)
function limbs(e, partial) {
  const wd = lerp(e.pwalk, e.walk, partial) * PI, amt = clamp(lerp(e.pbob, e.bob, partial) * 9, 0, 1), sw = Math.sin(wd) * 0.9 * amt;
  if (!e.onGround && e.my !== 0) return { rarm: PI, larm: PI, rleg: 0, lleg: 0 };
  return { rarm: sw, larm: -sw, rleg: -sw, lleg: sw };
}
function xfFor(x, y, z, yaw, s) {
  const Rx = Math.cos(yaw), Rz = -Math.sin(yaw), Fx = -Math.sin(yaw), Fz = -Math.cos(yaw);
  return (p, w) => [(-p[0] * Rx + p[2] * Fx) * (w ? s : 1) + (w ? x : 0), p[1] * (w ? s : 1) + (w ? y : 0), (-p[0] * Rz + p[2] * Fz) * (w ? s : 1) + (w ? z : 0)];
}
function emitNpc(e, partial, ex, ey, ez) {
  const x = lerp(e.px, e.x, partial) - ex, y = lerp(e.py, e.y, partial) - ey, z = lerp(e.pz, e.z, partial) - ez;
  const yaw = e.pyaw + angDelta(e.pyaw, e.yaw) * partial, L = entLight(e.x, e.y + 1.2, e.z), rot = limbs(e, partial);
  if (e.kind === 'mc') { const xf = xfFor(x, y, z, yaw, 1.8 / 32); for (const p of ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg']) box(MBN, SK_GEO[p], SK_UV[p], 64, 64, SK_PIV[p], rot[p] || 0, xf, L[0], L[1]); return; }
  if (e.kind === 'r6') { const xf = xfFor(x, y, z, yaw, 1.8 / 5.2); for (const p of ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg']) box(MBN, R6_GEO[p], R6_UV[p], TW, HEADY + HS, R6_PIV[p], rot[p] || 0, xf, L[0], L[1]); return; }
  // Kenney: skinned triangles (each as a quad with its last corner twice), and the blocky head on the head joint
  const R = e.kn; if (!R) return;
  const clip = !e.onGround && e.my !== 0 ? 'jump' : Math.hypot(e.mx, e.mz) > 0.05 ? 'run' : 'idle';
  if (clip !== e.clip) { e.clip = clip; e.clipT = performance.now(); }
  const HM = knSkin(R, clip, (performance.now() - e.clipT) / 1000 + (clip === 'jump' ? 0.12 : e.id * 0.37));
  const s = 1.8 / 5.25, xf = xfFor(x, y, z, yaw, s), sp = R.sp, sn = R.sn, T3 = R.tris, th = HEADY + HS;
  for (let i = 0; i < T3.length; i += 9) {
    const ia = T3[i], ib = T3[i + 3], ic = T3[i + 6];
    const nw = xf([(sn[ia * 3] + sn[ib * 3] + sn[ic * 3]), (sn[ia * 3 + 1] + sn[ib * 3 + 1] + sn[ic * 3 + 1]), (sn[ia * 3 + 2] + sn[ib * 3 + 2] + sn[ic * 3 + 2])], 0), l = Math.hypot(nw[0], nw[1], nw[2]) || 1;
    const sh = shadeOf([nw[0] / l, nw[1] / l, nw[2] / l]);
    for (const k of [0, 3, 6, 6]) { const v = T3[i + k], q = xf([sp[v * 3], sp[v * 3 + 1], sp[v * 3 + 2]], 1); MBN.v(q[0], q[1], q[2], T3[i + k + 1], T3[i + k + 2], sh, sh, sh, 255, L[0], L[1]); }
  }
  const j = R.j, hw = 0.6, hb = j.neck - 0.22, ht = hb + 1.18, hz = j.headZ;
  const hxf = (p, w) => { if (!w) { const q = [HM[0] * p[0] + HM[4] * p[1] + HM[8] * p[2], HM[1] * p[0] + HM[5] * p[1] + HM[9] * p[2], HM[2] * p[0] + HM[6] * p[1] + HM[10] * p[2]]; return xf(q, 0); }
    return xf([HM[0] * p[0] + HM[4] * p[1] + HM[8] * p[2] + HM[12], HM[1] * p[0] + HM[5] * p[1] + HM[9] * p[2] + HM[13], HM[2] * p[0] + HM[6] * p[1] + HM[10] * p[2] + HM[14]], 1); };
  box(MBN, [[-hw, hb, hz - hw], [hw, ht, hz + hw]], HEAD_UV, TW, th, null, 0, hxf, L[0], L[1]);
}
// the potato over its holder's head: a block of TNT, flashing faster as the fuse runs down
function emitPotato(partial, ex, ey, ez) {
  const h = G.it; if (!h || G.phase !== 'round' || G.game !== 'potato') return;
  const px = isMe(h) ? lerp(P.px, P.x, partial) : lerp(h.px, h.x, partial), py = isMe(h) ? lerp(P.py, P.y, partial) : lerp(h.py, h.y, partial), pz = isMe(h) ? lerp(P.pz, P.z, partial) : lerp(h.pz, h.z, partial);
  const flash = G.fuse < 3 ? ((performance.now() / 120) | 0) % 2 === 0 : ((performance.now() / 400) | 0) % 2 === 0;
  itemCube(MBN, TNT, 0, px - ex, py + 2.45 - ey + Math.sin(performance.now() / 150) * 0.05, pz - ez, 0.6, 15, 0, flash);
}
function draw(partial, ex, ey, ez, pv) {
  if (!npcMesh) npcMesh = makeMesh();
  const mp = progMain; gl.useProgram(mp.p); gl.uniformMatrix4fv(mp.u.uPV, false, pv); gl.uniform3f(mp.u.uOff, 0, 0, 0); gl.uniform1f(mp.u.uCut, 0.5);
  const R2 = 64 * 64;
  for (const e of NPCS) {
    if (!e.ready) continue;
    const dx = e.x - ex, dy = e.y - ey, dz = e.z - ez; if (dx * dx + dy * dy + dz * dz > R2) continue;
    MBN.n = 0; emitNpc(e, partial, ex, ey, ez); if (!MBN.n) continue;
    gl.bindTexture(gl.TEXTURE_2D, e.tex); uploadDyn(npcMesh, MBN); gl.bindVertexArray(npcMesh.vao); gl.drawElements(gl.TRIANGLES, (MBN.n >> 2) * 6, gl.UNSIGNED_INT, 0);
  }
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  MBN.n = 0; emitPotato(partial, ex, ey, ez);
  if (MBN.n) { uploadDyn(npcMesh, MBN); gl.bindVertexArray(npcMesh.vao); gl.drawElements(gl.TRIANGLES, (MBN.n >> 2) * 6, gl.UNSIGNED_INT, 0); }
}

/* ---------------- words on the screen (while playing only: the editor's stage is just the character) ---------------- */
function overlay(ctx, s) {
  if (mode !== 'game' || !showHUD) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2), fs = Math.max(11, Math.round(7 * s));
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  const label = (t, x, y, z, col, size, bg) => {
    const p = toScreen(x, y, z); if (!p) return;
    ctx.font = `${size}px DigitalDisco`;
    const w = ctx.measureText(t).width;
    if (bg) { ctx.fillStyle = bg; ctx.fillRect(p[0] - w / 2 - size * .35, p[1] - size * 1.15, w + size * .7, size * 1.25); }
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(t, p[0] + Math.max(1, size / 12), p[1] + Math.max(1, size / 12));
    ctx.fillStyle = col; ctx.fillText(t, p[0], p[1]);
  };
  // the two pads
  label(me.status === 'join' ? 'JOIN ✓' : 'JOIN', (PADS.join.x0 + PADS.join.x1) / 2, Y + 1.6, (PADS.join.z0 + PADS.join.z1) / 2, '#b6f36a', fs * 2.2);
  label(me.status === 'afk' ? 'AFK ✓' : 'AFK', (PADS.afk.x0 + PADS.afk.x1) / 2, Y + 1.6, (PADS.afk.z0 + PADS.afk.z1) / 2, '#e8e8e8', fs * 2.2);
  // names over the other players' heads (near ones), AFK and IT tags
  for (const e of NPCS) {
    if (!e.ready) continue;
    const d = Math.hypot(e.x - P.x, e.y - P.y, e.z - P.z); if (d > 26) continue;
    ctx.globalAlpha = clamp(1.4 - d / 26, 0.3, 1);
    const tag = G.phase === 'round' && G.it === e ? (G.game === 'tag' ? 'IT' : '') : e.role === 'afk' ? 'AFK' : '';
    label(e.name, e.x, e.y + 2.25, e.z, '#fff', fs);
    if (tag) label(tag, e.x, e.y + 2.25 + (tag === 'AFK' ? 0.42 : 0.5), e.z, tag === 'IT' ? '#ff5a4a' : '#cfcfcf', fs * (tag === 'IT' ? 1.4 : 1));
  }
  ctx.globalAlpha = 1;
  // the round, top middle
  const W2 = ctx.canvas.width;
  let top = '', col = '#fff';
  const mmss = t => `${Math.floor(Math.max(0, t) / 60)}:${String(Math.ceil(Math.max(0, t)) % 60).padStart(2, '0')}`;
  if (G.phase === 'intermission' || G.phase === 'wait') top = `Next: ${TITLE[GAMES[G.next % GAMES.length]]}  ${Math.max(0, Math.ceil(G.t))}`;
  else if (G.phase === 'round') { top = `${TITLE[G.game]}  ${mmss(G.t)}`; if (G.it === P) { top = G.game === 'tag' ? "You're IT!" : 'You have the potato!'; col = '#ff6a5a'; } }
  else if (G.phase === 'results') { top = G.banner; col = G.win.includes(P) ? '#ffe14a' : '#fff'; }
  if (top) {
    ctx.font = `${fs * 1.6}px DigitalDisco`; ctx.textBaseline = 'top';
    const w = ctx.measureText(top).width, h = fs * 2.3, y0 = 10 * dpr;
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(W2 / 2 - w / 2 - fs, y0, w + fs * 2, h);
    ctx.fillStyle = col; ctx.fillText(top, W2 / 2, y0 + fs * .4);
  }
  ctx.restore();
}

/* ---------------- the player: pads, checkpoints, falling ---------------- */
function playerTick() {
  if (mode !== 'game') { if (G.list.includes(P)) leaveRound(P); return; }
  const fx = Math.floor(P.x), fz = Math.floor(P.z), ground = P.onGround && Math.abs(P.y - Y) < 0.1;
  const inPad = p => fx >= p.x0 && fx < p.x1 && fz >= p.z0 && fz < p.z1;
  const at = ground ? (inPad(PADS.join) ? 'join' : inPad(PADS.afk) ? 'afk' : null) : null;
  if (at && at !== me.padAt) setStatus(at);
  me.padAt = at;
  for (let i = 0; i < COURSE.length; i++) if (COURSE[i].cp && i > me.cp && onPlat(P, COURSE[i])) { me.cp = i; if (COURSE[i].fin) { playSound('pop'); tip('Obby complete!'); me.cp = -1; } else playSound('click'); }
  if (me.status === 'afk' && (input.f || input.b || input.l || input.r || input.jump) && !at) {}   // walking about doesn't end AFK; the Join pad does
}
function fell() {
  if (G.phase === 'round' && G.list.includes(P)) return;   // the round puts you back
  const c = me.cp >= 0 ? COURSE[me.cp] : null;
  const [x, y, z] = c ? [c.x, c.y, c.z] : SPAWN;
  P.x = P.px = x; P.y = P.py = y; P.z = P.pz = z; P.mx = P.my = P.mz = 0; P.fall = 0;
}

/* ---------------- the sky: three skyboxes in turn (the owner's pictures, December 2026) ----------------
   Midday, then sunset, night, morning (the sunset sky again) and back, crossfading; the light, the fog and Minecraft's
   flat clouds follow. Everyone starts at midday. ?sky=day | sunset | night holds one, for a look at it. */
const SKIES = {
  day:    { file: 'sky-day.webp',    sub: 0,   tint: [1, 1, 1],          fog: [174, 196, 242], br: 1 },
  sunset: { file: 'sky-sunset.webp', sub: 1,   tint: [1.08, 0.95, 0.87], fog: [249, 223, 196], br: 0.95 },
  night:  { file: 'sky-night.webp',  sub: 7.4, tint: [0.72, 0.8, 1.1],   fog: [45, 58, 104],   br: 0.3 },
};
const CYCLE = [['day', 150], ['sunset', 45], ['night', 100], ['sunset', 40]];   // seconds each, the crossfade inside
const FADE = 10, CYCLE_LEN = CYCLE.reduce((a, c) => a + c[1], 0);
const HOLD = new URLSearchParams(location.search).get('sky');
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
  return { a: skyTex[a], b: skyTex[b], mix: m };
}

/* ---------------- start, tick ---------------- */
let started = false;
function start() {
  newW(-1, 'Lobby', 20261213, { type: 'void', rules: { daylight: false, randomTicks: false } });
  W.time = 6000; W.saveAfterLoad = false;
  build();
  W.spawn = SPAWN.slice();
  P.x = P.px = SPAWN[0]; P.y = P.py = SPAWN[1] + 0.01; P.z = P.pz = SPAWN[2]; P.yaw = 0; P.pitch = 0; P.byaw = P.pbyaw = 0; P.needsTop = false;
  for (let i = 0; i < KINDS.length; i++) NPCS.push(makeNpc(i));
  G.phase = 'intermission'; G.t = 12;
  skyT0 = performance.now(); loadSkies();
  beginLoading('Joining the lobby');
}
async function dress() {   // the other players' pictures (and rigs), a few at a time once the world is up
  for (const e of NPCS) {
    try {
      if (e.kind === 'mc') e.tex = await mcTexture(e);
      else { e.tex = await r6Texture(e); if (e.kind === 'kn') e.kn = await knRig(e.knBody); }
      e.ready = true;
    } catch (err) { console.warn('npc', e.name, err); }
  }
}
function ready() {
  if (started) return; started = true;
  for (const e of NPCS) { if (e.role === 'obby') { const c = COURSE[(e.id * 7) % 20]; setPos(e, c.x, c.y, c.z); e.at = COURSE.indexOf(c); e.cp = e.at; } else placeNpc(e); }
  dress();
}
function tick() {
  if (!started) return;
  roundTick();
  for (const e of NPCS) npcTick(e);
  playerTick();
}
// the stage (the editor) has no game loop of its own: tick here at 20 a second, and say how far into the next tick we are
let acc = 0, lastF = 0;
function frame(now) {
  if (!lastF) lastF = now;
  acc += Math.min(250, now - lastF); lastF = now;
  let n = 0;
  while (acc >= 50 && n < 5) { W.tick++; tickTextures(); tickParticles(); tick(); flushLight(); acc -= 50; n++; }
  if (n === 5) acc = 0;
  return acc / 50;
}

return { RBX, Y, FALL_Y, SPAWN, sky, start, ready, tick, frame, draw, overlay, setStatus, fell, status: () => me.status, G, NPCS, COURSE, roundObby: () => ROUND_OBBY, buildRoundObby, clearRoundObby };
})();
