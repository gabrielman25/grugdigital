/* =====================================================================
   BLIND BOX SIMULATOR: the town (src/blind-box/map.js, put inside MAP by build.py). December 2026, v2.
   A fantasy town seen from above: the camera looks north, so walls are three blocks high at most, nothing has a roof,
   and the only shelves are on north (back) walls. Round a fountain square, wide roads go out to:
     north       the Box Shop: a square with five podium stands (any of them opens the shop)
     west        the Gallery: your best pieces on podiums and on the back wall's ledge, and the desk (your collection)
     east        My Stall: tables to stock with boxes, customers, the till
     south-west  Charm Rain: a hedged lawn
     south       the plaza you start on, and the free gift
   Between them, formal gardens: hedges, flower beds, topiary, statues on plinths, lamps. Mountains and woods all round
   hide the sea, so it feels like a place in a world rather than an island.
   ===================================================================== */
const BBM = BB.L;
const rect = (x0, z0, x1, z1, f) => { for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) f(x, z); };
const bbPave = (x0, z0, x1, z1, pat) => rect(x0, z0, x1, z1, (x, z) => pave(x, z, pat(x, z)));
const lowWall = (x0, z0, x1, z1, h, id, cap) => { rect(x0, z0, x1, z1, (x, z) => { for (let y = 0; y < h; y++) q(x, Y + y, z, id); if (cap) sl(x, Y + h, z, cap); }); keepOff(x0, z0, x1, z1); };
const STONE = 'cream_paving', COBBLE = 'concrete_paving';
const statue = (x, z, yaw, pose, fin) => manOn(x, z, yaw, 1, { pose, fin }, 'stone');
const urn = (x, z, plant) => { q(x, Y, z, B('old_carved')); q(x, Y + 1, z, B('white_planter')); q(x, Y + 2, z, B(plant || 'hydrangea')); keepOff(x, z, x, z); };

function townSquare() {
  const [cx, cz] = BBM.fountain;
  for (let x = -12; x <= 12; x++) for (let z = -12; z <= 12; z++) { const r = Math.sqrt(x * x + z * z); if (r > 12.4) continue;
    pave(cx + x, cz + z, B(r > 11.3 ? 'dark_paving' : r < 5.5 ? 'white_marble' : Math.floor(r) % 3 === 0 ? 'butter_marble' : ((x + z) & 1 ? STONE : COBBLE))); }
  // the fountain: a round basin, a pillar, water falling down its four sides
  for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) { const r = Math.sqrt(x * x + z * z); if (r > 4.3) continue;
    if (r > 3.3) { q(cx + x, Y, cz + z, B('white_marble')); sl(cx + x, Y + 1, cz + z, 'marble'); } else { q(cx + x, Y - 1, cz + z, WATER); q(cx + x, Y - 2, cz + z, B('sky_marble')); } }
  fill(cx, Y - 1, cz, cx, Y + 2, cz, B('white_marble')); q(cx, Y + 3, cz, B('sky_lamp'));
  for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) cascade(cx + a, cz + b, cx + a, cz + b, Y + 2, Y - 1);
  glowAt(cx + .5, Y + 3.5, cz + .5, [0.5, 0.85, 1], 12, 1);
  keepOff(cx - 12, cz - 12, cx + 12, cz + 12);
  // statues on the diagonals, lamps between
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) statue(cx + a * 8, cz + b * 8, Math.atan2(-a, -b) + PI, (a + b + 4) % 5, a < 0 ? 0 : 5);
  for (const [a, b] of [[10, 4], [-10, 4], [10, -4], [-10, -4], [4, 10], [-4, 10], [4, -10], [-4, -10]]) lampPost(cx + a, cz + b, Math.abs(a) > 5 ? 'butter' : 'warm', ['old_carved', 'old_pillar', 'gold']);
}

function roads() {
  const P = (x, z) => B((x * 7 + z * 3) % 5 === 0 ? COBBLE : STONE), R = (x, z) => B(Math.abs(x) === 3 || Math.abs(z) === 3 ? 'dark_paving' : (x * 7 + z * 3) % 5 === 0 ? COBBLE : STONE);
  bbPave(-3, -24, 3, -11, R);                       // north, to the Box Shop
  bbPave(-26, -3, -11, 3, R);                       // west, to the Gallery
  bbPave(11, -3, 26, 3, R);                         // east, to My Stall
  bbPave(-3, 11, 3, 14, R);                         // south, to the plaza
  bbPave(-10, 14, 10, 24, (x, z) => B(Math.abs(x) === 10 || z === 24 ? 'dark_paving' : (x + z) & 1 ? 'white_marble' : STONE));   // the plaza you start on
  for (let i = 0; i <= 13; i++) { const x = -11 - i, z = 19 + Math.round(i * 0.75); bbPave(x - 2, z - 2, x + 2, z + 2, P); }   // the path to Charm Rain
  const g = BBM.gift; q(g.x, Y, g.z, B('bb_paper')); keepOff(g.x - 1, g.z - 1, g.x + 1, g.z + 1);
  for (const x of [-9, 9]) for (const z of [15, 23]) lampPost(x, z, 'pink', ['old_carved', 'old_pillar', 'gold']);
}

function boxShop() {
  const s = BBM.shop, W1 = B('old_brick');
  bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => B(z === s.z1 ? 'dark_paving' : ((x >> 1) + (z >> 1)) & 1 ? 'white_marble' : 'butter_marble'));
  lowWall(s.x0, s.z0, s.x1, s.z0, 3, W1, 'carved');                                  // the back wall, north
  for (let x = s.x0; x <= s.x1; x += 6) { q(x, Y + 3, s.z0, B('warm_lamp')); glowAt(x + .5, Y + 3.5, s.z0 + 1, [1, 0.8, 0.5], 10, 1); }   // lanterns on the wall top
  for (const x of [s.x0, s.x1]) for (let z = s.z0 + 1; z < s.z1 - 1; z++) { q(x, Y, z, B('lime_leaves')); if ((z & 3) === 0) q(x, Y + 1, z, B('lime_leaves')); }
  keepOff(s.x0, s.z0, s.x1, s.z1);
  s.stands.forEach(([x, z]) => { rect(x - 1, z - 1, x + 1, z + 1, (a, b) => pave(a, b, B(a === x && b === z ? 'bb_ink' : 'sg_yellow'))); q(x, Y, z, B('old_carved')); });   // a podium on a lit square
  for (const x of [s.x0 + 2, s.x1 - 2]) urn(x, s.z1 - 2);
}

function gallery() {
  const g = BBM.gallery, PL = B('white_plaster');
  bbPave(g.x0, g.z0, g.x1, g.z1, () => B('herringbone'));
  lowWall(g.x0, g.z0, g.x1, g.z0, 3, PL, 'gold');                                   // the back wall, north, with a ledge in front
  for (let x = g.x0 + 2; x <= g.x1 - 2; x++) q(x, Y, g.z0 + 1, B('bb_paper'));
  lowWall(g.x0, g.z0 + 1, g.x0, g.z1, 2, PL, 'gold'); lowWall(g.x1, g.z0 + 1, g.x1, -4, 2, PL, 'gold'); lowWall(g.x1, 4, g.x1, g.z1, 2, PL, 'gold');
  for (let x = g.x0 + 1; x < g.x1; x++) if (x < -42 || x > -38) q(x, Y, g.z1, B('lime_leaves'));   // a low hedge along the south, open in the middle
  g.podiums.forEach(([x, z]) => { q(x, Y, z, B('old_carved')); sl(x, Y + 1, z, 'marble'); rect(x - 1, z - 1, x + 1, z + 1, (a, b) => { if (a !== x || b !== z) q(a, Y - 1, b, B('white_marble')); }); });   // a carved plinth with a marble top
  const [dx, dz] = g.desk; fill(dx - 1, Y, dz, dx + 1, Y, dz, B('walnut')); q(dx, Y - 1, dz + 1, B('sg_lime'));
  for (const x of [g.x0 + 1, g.x1 - 1]) urn(x, g.z1 - 1, 'rose_bush');
  for (const x of [-50, -43, -36, -29]) glowAt(x + .5, Y + 3, g.z0 + 2, [1, 0.93, 0.8], 9, 1);
  keepOff(g.x0, g.z0, g.x1, g.z1);
}

function stall() {
  const s = BBM.stall, W1 = B('old_brick');
  bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => B(Math.abs(z) <= 2 ? (((x + z) & 1) ? 'bb_yellow' : 'bb_paper') : (x + z) & 1 ? 'cream_tile' : 'bb_paper'));
  lowWall(s.x0, s.z0, s.x1, s.z0, 3, W1, 'carved');
  lowWall(s.x1, s.z0 + 1, s.x1, s.z1, 2, W1, 'carved'); lowWall(s.x0, s.z0 + 1, s.x0, -4, 2, W1, 'carved'); lowWall(s.x0, 4, s.x0, s.z1, 2, W1, 'carved');
  for (let x = s.x0 + 1; x < s.x1; x++) q(x, Y, s.z1, B('lime_leaves'));
  s.tables.forEach(([tx, tz], i) => { rect(tx - 2, tz - 1, tx + 2, tz + 2, (x, z) => pave(x, z, B('sg_' + ['teal', 'pink', 'purple', 'blue'][i]))); fill(tx - 1, Y, tz, tx + 1, Y, tz + 1, B('walnut')); });   // a wooden table on a rug of its colour
  const [kx, kz] = s.till; fill(kx, Y, kz - 2, kx, Y, kz + 2, B('bb_yellow')); fill(kx + 1, Y, kz - 2, kx + 1, Y, kz + 2, B('walnut'));
  fill(s.board[0] - 1, Y, s.board[1] + 1, s.board[0] + 1, Y, s.board[1] + 1, B('sg_white'));   // the upgrade board, against the back wall
  for (const [x, z, k] of [[s.x1 - 1, s.z0 + 1, 'crate_red'], [s.x1 - 2, s.z0 + 1, 'crate_yellow'], [s.x1 - 1, s.z0 + 2, 'crate_purple'], [s.x1 - 3, s.z0 + 1, 'crate_green']]) q(x, Y, z, B(k));
  q(s.x1 - 1, Y + 1, s.z0 + 1, B('crate_orange'));
  for (const x of [32, 40, 48]) glowAt(x + .5, Y + 3, s.z0 + 2, [1, 0.85, 0.6], 9, 1);
  keepOff(s.x0, s.z0, s.x1, s.z1);
}

function charmYard() {
  const r = BBM.rain, LEAF = B('lime_leaves'), gz = r.pad[1];
  rect(r.x0, r.z0, r.x1, r.z1, (x, z) => { const e = x === r.x0 || x === r.x1 || z === r.z0 || z === r.z1; if (e && !(x === r.x1 && Math.abs(z - gz) <= 2)) q(x, Y, z, LEAF); });
  for (const [x, z] of [[r.x0, r.z0], [r.x0, r.z1], [r.x1, r.z0], [r.x1, r.z1]]) { q(x, Y, z, B('old_carved')); q(x, Y + 1, z, B('sg_lime')); glowAt(x + .5, Y + 1.5, z + .5, [0.6, 0.9, 0.22], 9, 0.8); }
  const [px0, pz0] = r.pad; rect(px0 - 1, pz0 - 1, px0 + 1, pz0 + 1, (x, z) => q(x, Y - 1, z, B(x === px0 && z === pz0 ? 'sg_lime' : 'bb_paper')));
  keepOff(r.x0, r.z0, r.x1, r.z1);
}

// a formal garden: a hedge border, four beds of flowers, topiary at the corners, a statue in the middle
function parterre(x0, z0, x1, z1, i) {
  const cx = (x0 + x1) >> 1, cz = (z0 + z1) >> 1, FL = [['pink_tulip', 'rose_bush', 'white_tulip'], ['hydrangea', 'white_hydrangea', 'allium'], ['oxeye_daisy', 'pink_tulip', 'hydrangea'], ['rose_bush', 'allium', 'white_hydrangea']][i % 4];
  rect(x0, z0, x1, z1, (x, z) => { const e = x === x0 || x === x1 || z === z0 || z === z1; if (e && x !== cx && z !== cz) q(x, Y, z, B('lime_leaves')); else if (!e && (x === cx || z === cz)) pave(x, z, B('sand_paving')); });
  for (const [a, b, c, d] of [[x0 + 2, z0 + 2, cx - 2, cz - 2], [cx + 2, z0 + 2, x1 - 2, cz - 2], [x0 + 2, cz + 2, cx - 2, z1 - 2], [cx + 2, cz + 2, x1 - 2, z1 - 2]]) if (c >= a && d >= b) bed(a, b, c, d, FL);
  for (const [a, b] of [[x0 + 1, z0 + 1], [x1 - 1, z0 + 1], [x0 + 1, z1 - 1], [x1 - 1, z1 - 1]]) topiary(a, b, 'white_planter');
  rect(cx - 1, cz - 1, cx + 1, cz + 1, (x, z) => pave(x, z, B('white_marble'))); statue(cx, cz, (i & 1) ? PI / 2 : -PI / 2, (i * 2 + 1) % 5, i % 2 ? 5 : 0);
  keepOff(x0, z0, x1, z1);
}

// mountains and woods all round: the town sits in a valley
function valley() {
  const CL = B('cliff'), MC = B('mossy_cliff');
  for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
    const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 7) - 0.5) * 12, h = Math.round(clamp((r - 64) * 0.9, 0, 26) + (r > 64 ? (fbm(x * 0.12, z * 0.12, 9) - 0.5) * 6 : 0));
    if (h <= 0) continue;
    for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, hash(x >> 1, y >> 1, z >> 1) < 0.22 ? MC : CL);
    q(x, Y - 1 + h, z, h > 18 ? B('snow_block') : GRASS);
  }
  for (let i = 0; i < 80; i++) { const a = hash(i, 3, 7) * TAU, d = 58 + hash(i, 5, 1) * 6, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d), k = hash(i, 9, 9);   // woods at the mountains' feet
    if (k < 0.45) pine(x, z, 7 + (hash(i, 2, 2) * 5 | 0)); else tree(x, z, 5, 3.2 + hash(i, 4, 4), ['cherry', 'lime', 'wisteria', 'maple', 'amber'][(k * 50 | 0) % 5]); }
}

function bbWorld() {
  valley(); townSquare(); roads(); boxShop(); gallery(); stall(); charmYard();
  parterre(8, -22, 24, -7, 0); parterre(-24, -22, -8, -7, 1); parterre(12, 6, 24, 21, 2); parterre(-24, 6, -13, 13, 3);
  for (const [x, z, k] of [[-22, -32, 'cherry'], [24, -32, 'wisteria'], [26, 30, 'cherry'], [14, 36, 'lime'], [-14, 46, 'amber'], [36, 26, 'peony'], [46, 32, 'wisteria'], [-56, -24, 'maple'], [56, -24, 'cherry']]) tree(x, z, 5, 3.6, k);
  statue(-6, -18, -PI / 2, 2, 5); statue(6, -18, PI / 2, 3, 5); statue(18, 30, 0, 1, 0);
  wild();
}
