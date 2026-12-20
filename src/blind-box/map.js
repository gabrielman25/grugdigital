/* =====================================================================
   BLIND BOX SIMULATOR: the world (src/blind-box/map.js, put inside MAP by build.py, followed by zones/*.js). December 2026, v3.
   Shared pieces (helpers, your shop) and the dispatch to the town you're in (BB.TOWN, data.js). What follows describes the
   first town; every town keeps the same square (see bbShop and the rules under it).
   A busy medieval market town seen from above (the camera looks north, so tall things stand to the north and every room
   is roofless with walls three blocks high at most):
     the market square   your shop: a row of twelve shelf pedestals along a timber wall (locked ones are bare cobblestone;
                         PLAY turns an open one into lit wood), market stalls on its sides, a well in the south
     north               the castle: a crenellated curtain wall, gate towers, the keep behind, banners and torches
     west                the tavern (The Rolling Barrel): bar, barrels, tables where townsfolk sit, a fireplace
     east                the forge (furnaces, a lava pit, anvils) and more stalls
     south               cottages with gardens, trees, and mountains all round
   ===================================================================== */
const BBM = BB.L;
const rect = (x0, z0, x1, z1, f) => { for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) f(x, z); };
const bbPave = (x0, z0, x1, z1, pat) => rect(x0, z0, x1, z1, (x, z) => pave(x, z, pat(x, z)));
const rough = (x, y, z) => { const h = hash(x, y * 3 + 1, z); return B(h < 0.14 ? 'mossy_stone_bricks' : h < 0.24 ? 'cracked_stone_bricks' : 'stone_bricks'); };
const cobble = (x, z) => B(hash(x, 7, z) < 0.18 ? 'mossy_cobblestone' : 'cobblestone');
const TWARM = [1, 0.68, 0.32], TFIRE = [1, 0.42, 0.12];
const lantern = (x, y, z, k) => { q(x, y, z, B('warm_lamp')); glowAt(x + .5, y + .5, z + .5, TWARM, 9, k || 1); };
const statue = (x, z, yaw, pose, fin) => manOn(x, z, yaw, 1, { pose, fin }, 'stone');

// a roofless timber-framed room: x0..x1, z0..z1 (walls on the edges), dark oak posts every `every`, plaster infill, a
// stone footing; door: [side 'n'|'s'|'e'|'w', from, to]
function room(x0, z0, x1, z1, door, o) {
  o = o || {}; const POST = B('dark_oak_log'), FOOT = B(o.foot || 'cobblestone'), FILL = B(o.fill || 'white_plaster'), BEAM = B('dark_oak_planks'), every = o.every || 4;
  bbPave(x0, z0, x1, z1, (x, z) => B(o.floor || 'spruce_planks'));
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    const edge = x === x0 || x === x1 || z === z0 || z === z1; if (!edge) continue;
    if (door) { const [side, a, b] = door, along = side === 'n' || side === 's' ? x : z, onSide = (side === 'n' && z === z0) || (side === 's' && z === z1) || (side === 'w' && x === x0) || (side === 'e' && x === x1); if (onSide && along >= a && along <= b) continue; }
    const post = ((x - x0) % every === 0 && (z === z0 || z === z1)) || ((z - z0) % every === 0 && (x === x0 || x === x1));
    for (let y = 0; y < 3; y++) q(x, Y + y, z, post ? POST : y === 0 ? FOOT : y === 2 ? BEAM : FILL);
  }
  keepOff(x0 - 1, z0 - 1, x1 + 1, z1 + 1);
}

/* YOUR SHOP, the same in every town (the town says how it looks): a wall along z = -10 three blocks high with lamps on its
   posts, a counter in front of it, and the twelve shelf pedestals at z = -7 (PLAY opens them). T: { wall(x, y) → block id
   for the wall (x -13..13, y 0..2), post(x) → is x a post, lamp → a *_lamp key or null, light → its colour, counter →
   block id, top → the counter's slab material, banners → [west, east] keys (null: none) } */
function bbShop(T) {
  T = T || {}; const sh = BBM.shelves, wz = sh.z - 3, post = T.post || (x => (x + 13) % 4 === 0);
  const wall = T.wall || ((x, y) => post(x) ? B('dark_oak_log') : y === 0 ? B('spruce_planks') : y === 2 ? B('dark_oak_planks') : B('white_plaster'));
  for (let x = -13; x <= 13; x++) { for (let y = 0; y < 3; y++) q(x, Y + y, wz, wall(x, y)); if (post(x) && T.lamp !== null) { q(x, Y + 3, wz, B(T.lamp || 'warm_lamp')); glowAt(x + .5, Y + 3.5, wz + .5, T.light || TWARM, 9, 0.9); } }
  for (let x = -12; x <= 12; x++) { q(x, Y, wz + 1, T.counter || B('spruce_planks')); sl(x, Y + 1, wz + 1, T.top || 'walnut'); }
  for (let i = 0; i < sh.n; i++) q(sh.x0 + i * sh.step, Y, sh.z, B(BB.TOWN.shelf[1]));
  const bn = T.banners === undefined ? ['sg_purple', 'sg_yellow'] : T.banners; if (bn) for (const x of [-6, 6]) for (let y = 0; y < 2; y++) q(x, Y + y + 1, wz, B(x < 0 ? bn[0] : bn[1]));
  keepOff(-14, wz, 14, sh.z + 2);
  // the square in front stays clear for the customers (and the ways out of it: west, east and south)
  for (let x = -13; x <= 13; x++) for (let z = sh.z + 1; z <= 8; z++) for (let y = Y; y < Y + 4; y++) if (!(Math.abs(x) <= 2 && Math.abs(z - 9) <= 2)) { const v = getV(x, y, z); if (v && OPQ[v]) q(x, y, z, 0); }
}

/* THE TOWNS: each zones/NN-id.js sets BB_ZONES[id] = function () { … } which builds that town, calling bbShop(T) once.
   The rules every town keeps (so the game plays the same everywhere):
     the square x -17..17, z -12..13 is the shop's: pave it in the town's style (bbPave) and dress its edges. The shop floor,
       x -13..13, z -6..8, stays empty (bbShop clears it). A centrepiece may stand within 2 of (0, 9). The townsfolk walk
       z = -3 and z = 11 (x -13..13) and x = ±13 (z -3..11): keep those lines clear
     ways out at z -1..1 (west and east, x 14..24) and x -2..2 (south, z 13..20) stay walkable
     within 30 blocks of the middle and south of z = -12, walls are three blocks high at most and nothing has a roof: the camera
       looks down from the south. Tall things (towers, cliffs, giant mushrooms) go north or far out
     mountains, sea or something like it all round past ~55, so the edge of the world never shows */
const BB_ZONES = {};
function bbWorld() {
  const f = BB_ZONES[BB.TOWN.id] || BB_ZONES.market; f();
  wild();
}
