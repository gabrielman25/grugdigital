/* =====================================================================
   BLIND BOX SIMULATOR: the island (src/blind-box/map.js, put inside MAP by build.py). Five zones round a plaza, each with its own place:
     north  the Box Bar: a counter, and a tower of boxes for each series (open them here)
     west   the Collection Hall: a shelf unit of 12 cubbies per series, your pieces stand in them
     east   My Shop: tables to stock with boxes, customers who buy them, the till
     south-west  Charm Rain: a hedged lawn where charms fall from the sky
     plaza  the daily free box, on a plinth
   Brand kit colours are the bb_ (concrete) and sg_ (lit sign) blocks added in "bloom".
   ===================================================================== */
const BBM = BB.L;
const rect = (x0, z0, x1, z1, f) => { for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) f(x, z); };
const bbPave = (x0, z0, x1, z1, pat) => rect(x0, z0, x1, z1, (x, z) => pave(x, z, pat(x, z)));
const walls = (x0, z0, x1, z1, y0, y1, id) => { for (let y = y0; y <= y1; y++) { for (let x = x0; x <= x1; x++) { q(x, y, z0, id); q(x, y, z1, id); } for (let z = z0; z <= z1; z++) { q(x0, y, z, id); q(x1, y, z, id); } } };

function boxBar() {
  const b = BBM.bar, INK = B('bb_ink'), H = 7;
  bbPave(b.x0, b.z0, b.x1, b.z1 + 1, (x, z) => B((x + z) & 1 ? 'white_marble' : 'bb_paper'));
  for (let y = Y; y < Y + H; y++) { for (let x = b.x0; x <= b.x1; x++) q(x, y, b.z0, INK); for (let z = b.z0; z <= b.z1 - 5; z++) { q(b.x0, y, z, INK); q(b.x1, y, z, INK); } }
  for (const x of [b.x0, b.x1]) col(x, b.z1, Y, Y + H - 1, INK);
  for (let x = b.x0 - 1; x <= b.x1 + 1; x++) for (let z = b.z0 - 1; z <= b.z1 + 1; z++) sl(x, Y + H, z, 'grug');   // the roof: lime, as the brand
  for (let x = b.x0; x <= b.x1; x++) q(x, Y + H - 1, b.z1, INK);   // the lintel along the front
  b.towers.forEach((tx, i) => {
    const s = BB.SERIES[i], x0 = Math.floor(tx) - 1;
    fill(x0, Y, b.tz - 1, x0 + 2, Y, b.tz, B('bb_' + s.acc));                        // the plinth the boxes stand on
    for (let x = x0; x <= x0 + 2; x++) q(x, Y, b.counter, B('bb_' + s.acc));           // the counter in front, in the same colour
    glowAt(tx, Y + 2.2, b.tz + 0.5, s.rgb, 7, 1.1);
  });
  for (let x = b.x0 + 2; x <= b.x1 - 2; x++) if (!getV(x, Y, b.counter)) q(x, Y, b.counter, B('white_marble'));
  lightUp(b.x0 + 1, Y, b.z0 + 1, b.x1 - 1, Y + H - 2, b.z1);
  keepOff(b.x0 - 1, b.z0 - 1, b.x1 + 1, b.z1 + 1);
}

function shelfUnit(x0, wallZ, dir, acc) {   // dir +1: on the north wall, facing south; -1: on the south wall, facing north
  const zs = wallZ + dir;
  for (let x = x0; x <= x0 + 9; x++) for (let y = Y; y <= Y + 6; y++) q(x, y, wallZ, B('bb_' + acc));
  for (const x of [x0, x0 + 9]) for (let y = Y; y <= Y + 5; y++) q(x, y, zs, B('bb_paper'));
  for (let x = x0 + 1; x <= x0 + 8; x++) for (const y of [Y, Y + 2, Y + 4]) sl(x, y, zs, 'white');
  for (let x = x0; x <= x0 + 9; x++) sl(x, Y + 6, zs, 'white');
}
function hall() {
  const h = BBM.hall, Hh = 8, WALL = B('white_plaster');
  bbPave(h.x0, h.z0, h.x1, h.z1, () => B('herringbone'));
  walls(h.x0, h.z0, h.x1, h.z1, Y, Y + Hh - 1, WALL);
  fill(h.x0, Y + Hh, h.z0, h.x1, Y + Hh, h.z1, B('bb_ink'));
  for (let x = h.x0 - 1; x <= h.x1 + 1; x++) for (const z of [h.z0 - 1, h.z1 + 1]) sl(x, Y + Hh, z, 'grug');
  for (let z = h.z0; z <= h.z1; z++) for (const x of [h.x0 - 1, h.x1 + 1]) sl(x, Y + Hh, z, 'grug');
  for (let z = -5; z <= -1; z++) for (let y = Y; y < Y + 4; y++) q(h.x1, y, z, 0);   // the door, east, facing the plaza
  fill(h.x1, Y + 4, -6, h.x1, Y + 5, 0, B('sg_lime'));                               // a lit lime band over it
  h.units.forEach(([x0, w], i) => shelfUnit(x0, w === 'n' ? h.z0 : h.z1, w === 'n' ? 1 : -1, BB.SERIES[i].acc));
  for (let x = h.x0 + 8; x <= h.x1 - 8; x++) for (let z = -6; z <= -2; z++) q(x, Y - 1, z, B(((x + z) & 1) ? 'bb_paper' : 'white_marble'));   // a rug in the middle
  lightUp(h.x0 + 1, Y, h.z0 + 1, h.x1 - 1, Y + Hh - 1, h.z1 - 1);
  for (const x of [-34, -23]) glowAt(x + .5, Y + 6, -4, [1, 0.95, 0.88], 14, 0.9);
  for (const [x, z] of [[-34, -8], [-23, -8], [-34, 0], [-23, 0], [-28, -4]]) q(x, Y + Hh - 1, z, B('lamp_white'));
  keepOff(h.x0 - 1, h.z0 - 1, h.x1 + 1, h.z1 + 1);
}

function shop() {
  const s = BBM.shop, Hh = 8, WALL = B('white_plaster');
  bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => B((x + z) & 1 ? 'cream_tile' : 'bb_paper'));
  walls(s.x0, s.z0, s.x1, s.z1, Y, Y + Hh - 1, WALL);
  fill(s.x0, Y + Hh, s.z0, s.x1, Y + Hh, s.z1, B('bb_ink'));
  for (let x = s.x0 - 1; x <= s.x1 + 1; x++) for (const z of [s.z0 - 1, s.z1 + 1]) sl(x, Y + Hh, z, 'grug');
  for (let z = s.z0; z <= s.z1; z++) for (const x of [s.x0 - 1, s.x1 + 1]) sl(x, Y + Hh, z, 'grug');
  for (let z = -5; z <= -1; z++) for (let y = Y; y < Y + 4; y++) q(s.x0, y, z, 0);   // the door, west, facing the plaza
  fill(s.x0, Y + 4, -6, s.x0, Y + 5, 0, B('sg_yellow'));
  for (let z = -6; z <= 0; z++) sl(s.x0 - 1, Y + 4, z, 'grug', true);                 // a little lime awning
  s.tables.forEach(([tx, tz], i) => { const a = BB.SERIES[i].acc; fill(tx - 1, Y, tz, tx + 1, Y, tz + 1, B('bb_' + a)); });
  const [kx, kz] = s.till; fill(kx, Y, kz - 2, kx, Y, kz + 2, B('bb_yellow')); fill(kx + 1, Y, kz - 2, kx + 2, Y, kz + 2, B('bb_paper'));   // the till's counter
  fill(s.board[0] - 1, Y + 1, s.board[1], s.board[0] + 1, Y + 3, s.board[1], B('sg_white'));   // the upgrade board, on the north wall
  for (const [x, z, k] of [[s.x1 - 1, s.z0 + 1, 'crate_red'], [s.x1 - 2, s.z0 + 1, 'crate_yellow'], [s.x1 - 1, s.z0 + 2, 'crate_purple'], [s.x1 - 1, s.z1 - 1, 'crate_green'], [s.x1 - 2, s.z1 - 1, 'crate_orange'], [s.x1 - 1, s.z1 - 2, 'crate_red']]) q(x, Y, z, B(k));
  q(s.x1 - 1, Y + 1, s.z0 + 1, B('crate_orange'));
  fill(s.till[0] + 1, Y + 2, s.till[1] - 2, s.x1, Y + 5, s.till[1] + 2, 0); fill(s.x1, Y + 2, s.till[1] - 2, s.x1, Y + 5, s.till[1] + 2, B('sg_yellow'));   // and a yellow one behind the till
  for (const [x, z] of [[22, -6], [30, -6], [22, 3], [30, 3], [26, -4], [34, -4]]) q(x, Y + Hh - 1, z, B('lamp_white'));
  for (let x = s.x0 + 3; x <= s.till[0] - 2; x++) for (let z = -5; z <= -3; z++) q(x, Y - 1, z, B(((x + z) & 1) ? 'bb_yellow' : 'bb_paper'));   // the aisle
  lightUp(s.x0 + 1, Y, s.z0 + 1, s.x1 - 1, Y + Hh - 1, s.z1 - 1);
  for (const x of [24, 33]) glowAt(x + .5, Y + 6, -4, [1, 0.93, 0.8], 14, 0.9);
  keepOff(s.x0 - 1, s.z0 - 1, s.x1 + 1, s.z1 + 1);
}

function charmYard() {
  const r = BBM.rain, LEAF = B('lime_leaves');
  for (let x = r.x0; x <= r.x1; x++) for (const z of [r.z0, r.z1]) q(x, Y, z, LEAF);
  for (let z = r.z0; z <= r.z1; z++) for (const x of [r.x0, r.x1]) if (x !== r.x1 || z < 24 || z > 28) q(x, Y, z, LEAF);
  for (const [x, z] of [[r.x0, r.z0], [r.x0, r.z1], [r.x1, r.z0], [r.x1, r.z1]]) { q(x, Y, z, B('bb_paper')); q(x, Y + 1, z, B('sg_lime')); glowAt(x + .5, Y + 1.5, z + .5, [0.6, 0.9, 0.22], 9, 0.8); }
  const [px0, pz0] = r.pad; rect(px0 - 1, pz0 - 1, px0 + 1, pz0 + 1, (x, z) => q(x, Y - 1, z, B(x === px0 && z === pz0 ? 'sg_lime' : 'bb_paper')));
  keepOff(r.x0, r.z0, r.x1, r.z1);
}

function plazaBB() {
  const [cx, cz] = BBM.plaza;
  square(cx, cz, 7, (r, x, z) => r === 7 ? B('dark_paving') : r <= 1 ? B('bb_paper') : (x + z) & 1 ? B('concrete_paving') : B('cream_paving'));
  for (const a of [-1, 1]) { lampPost(cx + a * 6, cz - 6, a > 0 ? 'sky' : 'butter'); lampPost(cx + a * 10, cz + 6, a > 0 ? 'mint' : 'pink'); }
  const g = BBM.gift; q(g.x, Y, g.z, B('bb_paper')); keepOff(g.x - 1, g.z - 1, g.x + 1, g.z + 1);
  // the ways out: north to the Box Bar, west to the Hall, east to the Shop, south-west to Charm Rain
  const P1 = (x, z) => B((x + z) % 3 ? 'cream_paving' : 'concrete_paving');
  bbPave(-2, -3, 2, cz - 8, P1);
  bbPave(-16, -5, -12, cz - 3, P1); bbPave(-16, cz - 4, -8, cz, P1); bbPave(-17, -5, -16, -1, P1);
  bbPave(12, -5, 16, cz - 3, P1); bbPave(8, cz - 4, 16, cz, P1); bbPave(16, -5, 17, -1, P1);
  bbPave(-17, 24, -8, 28, P1);
}

function bbWorld() {
  plazaBB(); boxBar(); hall(); shop(); charmYard();
  for (const [x, z, r, k] of [[-10, 33, 3.6, 'cherry'], [11, 33, 3.6, 'lime'], [26, 15, 3.8, 'wisteria'], [38, 14, 3.4, 'cherry'], [-44, -18, 3.2, 'lime'], [-6, 40, 3.4, 'peony'], [22, 32, 3.6, 'amber'], [-40, 14, 3.2, 'maple']]) tree(x, z, 5, r, k);
  pine(20, -22, 8); pine(-20, -22, 9); pine(0, -24, 10);
  for (const s of [-1, 1]) bed(s * 4 - (s < 0 ? 2 : 0), 30, s * 4 + (s < 0 ? 0 : 2), 31, FLOWERS_P);
  wild();
}
