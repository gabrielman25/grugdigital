/* TOWN 6: PIRATE COVE (src/blind-box/zones/06-cove.js). A sandy island of boardwalks and treasure, sea all round.
   North: the bay right behind your shop, the Crimson Gull at anchor (a three-masted pirate ship, black sails with a red
   stripe, cannons along her side), a jetty with a rowboat. West: sea cliffs with a smugglers' cave glittering with gold.
   East: the Salty Parrot tavern on its boardwalk. South: beach shacks, a fire pit, palm trees, and a wreck on the reef.
   Sunset. */
BB_ZONES.cove = function () {
  const SAND = B('sand'), PALE = B('pale_sand'), SPR = B('spruce_planks'), OAK = B('oak_planks'), DOAK = B('dark_oak_planks'), DLOG = B('dark_oak_log'), GOLD = B('gold_block');
  const SEA_Y = 12, WTOP = Y - 3;   // the water's top block (the beach stands two above it)
  const sea = (x, z) => { for (let y = SEA_Y; y < Y + 14; y++) q(x, y, z, y <= WTOP ? WATER : 0); };
  // where the water is: the bay north of the shop, and all round past ~47
  const isSea = (x, z) => { const d = Math.sqrt(x * x + z * z) + (fbm(x * 0.07, z * 0.07, 41) - 0.5) * 9; if (d > 47) return true; const bayEdge = -14 - (fbm(x * 0.1, 3, 43) - 0.5) * 3 - Math.max(0, Math.abs(x) - 22) * 0.6; return z < bayEdge && Math.abs(x) < 44; };

  function land() {
    for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
      if (isSea(x, z)) { sea(x, z); continue; }
      let near = false; for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1], [1, -1], [-1, 1]]) if (isSea(x + a, z + b)) { near = true; break; }
      if (getV(x, Y - 1, z)) { q(x, Y - 1, z, near ? PALE : SAND); for (let y = Y - 4; y < Y - 1; y++) if (getV(x, y, z)) q(x, y, z, SAND); }
      if (near && isSea(x, z - 1) + isSea(x, z + 1) + isSea(x - 1, z) + isSea(x + 1, z)) { q(x, Y - 1, z, 0); q(x, Y - 2, z, PALE); }   // a step down to the water
    }
  }
  // a palm: a leaning trunk, fronds drooping all round
  function palm(x, z, h, lean) {
    const a = hash(x, 2, z) * TAU, dx = Math.cos(a) * (lean || 1), dz = Math.sin(a) * (lean || 1); let tx = x, tz = z;
    for (let i = 0; i < h; i++) { tx = x + Math.round(dx * i * i / (h * 2.2)); tz = z + Math.round(dz * i * i / (h * 2.2)); q(tx, Y + i, tz, B('jungle_log')); }
    const ty = Y + h; q(tx, ty, tz, B('lime_leaves'));
    for (let k = 0; k < 7; k++) { const b = k / 7 * TAU + a; for (let s = 1; s <= 4; s++) q(tx + Math.round(Math.cos(b) * s), ty - (s > 2 ? s - 2 : 0), tz + Math.round(Math.sin(b) * s), B('lime_leaves')); }
    keepOff(x, z, x, z);
  }
  const treasure = (x, z, big) => { q(x, Y, z, B('chest')); for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [1, 1]].slice(0, big ? 4 : 2)) q(x + a, Y, z + b, GOLD); if (big) q(x + 1, Y + 1, z, GOLD); glowAt(x + .5, Y + 1, z + .5, [1, 0.82, 0.3], 8, 1); keepOff(x - 1, z - 1, x + 1, z + 1); };
  const barrel = (x, z, y) => q(x, y || Y, z, B('spruce_log'));
  const post = (x, z, h) => { for (let y = 0; y < h; y++) q(x, Y + y, z, DLOG); };

  function square() {
    const s = BBM.square;
    bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => { const walk = Math.abs(z + 3) <= 1 || Math.abs(z - 11) <= 1 || Math.abs(Math.abs(x) - 13) <= 1 || Math.abs(x) <= 1; if (walk) return (x + z) & 1 ? SPR : OAK;
      if (fbm(x * 0.18, z * 0.18, 47) > 0.6) return SAND; const h = hash(x, 5, z); return h < 0.1 ? B('cut_sandstone') : (x & 1) ^ (z & 1) ? B('sand_paving') : B('cream_paving'); });
    // the centrepiece: the island's hoard on a ring of planks
    rect(-2, 7, 2, 11, (x, z) => { if (Math.max(Math.abs(x), Math.abs(z - 9)) === 2) q(x, Y - 1, z, DOAK); });
    q(0, Y, 9, B('chest')); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) q(a, Y, 9 + b, GOLD); q(0, Y + 1, 9, GOLD); q(1, Y + 1, 9, B('brass'));
    glowAt(0.5, Y + 1.5, 9.5, [1, 0.8, 0.3], 11, 1.5); keepOff(-2, 7, 2, 11);
    // stalls: fish, fruit, maps and rum
    for (const sx of [-15, 15]) for (const z0 of [-5, 3]) { for (let z = z0; z <= z0 + 3; z++) { q(sx, Y, z, SPR); q(sx, Y + 1, z, B(['crate_orange', 'crate_yellow', 'crate_green', 'crate_red', 'cake_stand', 'chest'][(z + 40) % 6])); }
      for (const zz of [z0, z0 + 3]) { q(sx + Math.sign(sx), Y, zz, DLOG); q(sx + Math.sign(sx), Y + 1, zz, DLOG); q(sx + Math.sign(sx), Y + 2, zz, B(sx < 0 ? 'red_terracotta' : 'white_wool')); }
      lantern(sx + Math.sign(sx), Y + 3, z0 + 1, 0.9); keepOff(sx - 1, z0, sx + 1, z0 + 3); }
    for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-8, 12], [8, 12]]) { post(x, z, 3); lantern(x, Y + 3, z, 1.1); keepOff(x, z, x, z); }
    for (const sx of [-1, 1]) { treasure(sx * 16, -8, true); barrel(sx * 17, 9); barrel(sx * 17, 10); barrel(sx * 16, 10); }
    for (const [x, z] of [[-19, -9], [19, -8], [-20, 9], [20, 10]]) palm(x, z, 7, 1.4);
  }

  // north: the bay, the jetty, the Crimson Gull
  function bay() {
    // the jetties either side of your shop, out into the bay
    for (const jx of [-18, 18]) { for (let z = -26; z <= -11; z++) for (let x = jx - 1; x <= jx + 1; x++) { q(x, Y - 1, z, SPR); for (let y = Y; y < Y + 4; y++) if (getV(x, y, z) && !OPQ[getV(x, y, z)]) q(x, y, z, 0); }
      for (let z = -26; z <= -12; z += 4) for (const x of [jx - 2, jx + 2]) { for (let y = SEA_Y; y < Y + 1; y++) q(x, y, z, DLOG); }
      lantern(jx - 2, Y + 1, -26, 1.2); lantern(jx + 2, Y + 1, -26, 1.2); barrel(jx + 1, -14); barrel(jx - 1, -20); q(jx, Y, -24, B('crate_orange')); }
    rowboat(-23, -20); rowboat(23, -24);
    ship(0, -26);
    // rocks and a little lighthouse on the bay's mouth
    for (const [x, z] of [[-34, -40], [-28, -44], [36, -38], [30, -46]]) rock(x, z, 3);
  }
  function rowboat(cx, cz) { for (let z = cz - 2; z <= cz + 2; z++) for (const x of [cx - 1, cx + 1]) q(x, WTOP + 1, z, DOAK); q(cx, WTOP + 1, cz - 2, DOAK); q(cx, WTOP + 1, cz + 2, DOAK); q(cx, WTOP + 1, cz, SPR); }
  function rock(cx, cz, r) { for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) { const h = Math.round((r - Math.sqrt(x * x + z * z)) * 1.6 + hash(cx + x, 1, cz + z) * 2); for (let y = SEA_Y; y < WTOP + h; y++) q(cx + x, y, cz + z, B(hash(cx + x, y, cz + z) < 0.3 ? 'mossy_cobblestone' : 'stone')); } }
  // the pirate ship, broadside to the camera, bow east
  function ship(cx, cz) {
    const L2 = 14, deck = Y;
    for (let x = cx - L2; x <= cx + L2; x++) { const t = (x - cx) / L2, at = Math.abs(t), w = Math.round(3.4 * Math.sqrt(Math.max(0, 1 - Math.pow(at, 3)))), lo = SEA_Y + Math.round(at * at * 2);
      for (let z = cz - w; z <= cz + w; z++) { const edge = Math.abs(z - cz) === w; for (let y = lo; y < deck; y++) if (edge || y === lo) q(x, y, z, y === deck - 2 ? B('bb_ink') : DOAK);
        q(x, deck, z, edge ? DOAK : SPR); if (edge) { q(x, deck + 1, z, DOAK); if (z > cz && (x & 3) === 0 && at < 0.8) q(x, deck - 1, z + 0, B('charcoal')); } } }   // gunports along her side
    for (let x = cx - L2; x <= cx - L2 + 4; x++) for (let z = cz - 2; z <= cz + 2; z++) { q(x, deck + 1, z, DOAK); if (Math.abs(z - cz) === 2 || x === cx - L2) q(x, deck + 2, z, DOAK); }   // the quarterdeck
    for (let y = 0; y < 3; y++) q(cx + L2 + 1, deck + y, cz, DOAK); for (let k = 1; k <= 4; k++) q(cx + L2 + 1 + k, deck + 2 + (k >> 1), cz, B('stripped_dark_oak_log'));   // bow and bowsprit
    lantern(cx - L2, deck + 3, cz - 2, 1.4); lantern(cx - L2, deck + 3, cz + 2, 1.4); lantern(cx + L2, deck + 1, cz, 1.2);
    for (const [mx, h] of [[cx - 7, 17], [cx + 1, 22], [cx + 8, 16]]) { for (let y = 1; y <= h; y++) q(mx, deck + y, cz, B('dark_oak_log'));
      for (const [y0, w] of [[4, 5], [9, 4], [14, 3], [18, 2]]) { if (y0 + 3 > h) continue; for (let x = mx - w; x <= mx + w; x++) for (let y = deck + y0; y < deck + y0 + 4; y++) if (x !== mx) q(x, y, cz + (Math.abs(x - mx) < w ? 1 : 0), B(y === deck + y0 + 1 ? 'red_terracotta' : 'ink_wool')); for (let x = mx - w - 1; x <= mx + w + 1; x++) q(x, deck + y0 + 4, cz, B('stripped_dark_oak_log')); }
      for (let k = 0; k < 3; k++) q(mx + k, deck + h + 1, cz, B(k === 1 ? 'sg_white' : 'bb_ink')); }
    for (let x = cx - 5; x <= cx + 5; x += 5) { q(x, deck + 1, cz - 1, B('crate_red')); }
    q(cx + 4, deck + 1, cz, B('chest')); q(cx + 5, deck + 1, cz, GOLD);
    glowAt(cx + .5, deck + 3, cz + .5, TWARM, 14, 1.2);
  }

  // west: the sea cliffs and the smugglers' cave
  function cliffs() {
    const CL = B('sandstone'), MC = B('cut_sandstone');
    for (let z = -40; z <= 14; z++) for (let x = -50; x <= -30; x++) { if (isSea(x, z) && x > -44) continue; const k = fbm(x * 0.09, z * 0.09, 51), h = Math.round(2 + k * 9 + (-30 - x) * 0.45);
      if (h < 2) continue; for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, (y & 3) === 0 ? B('red_sandstone') : hash(x >> 1, y >> 1, z >> 1) < 0.25 ? MC : CL); q(x, Y - 1 + h, z, GRASS); if (hash(x, 4, z) < 0.04) palm(x, z, 5, 0.6); }
    // the cave: a passage into the cliff from the east, lit by gold
    // (open to the sky, a grotto cut into the cliff, so the gold shows from above)
    for (let x = -43; x <= -29; x++) for (let z = -6; z <= 4; z++) { const inside = x < -33 ? ((x + 38) / 5.5) ** 2 + ((z + 1) / 5) ** 2 <= 1 : Math.abs(z + 1) <= 1; if (!inside) continue; for (let y = Y; y < Y + 30; y++) q(x, y, z, 0); q(x, Y - 1, z, hash(x, 2, z) < 0.3 ? PALE : SAND); }
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, x = Math.round(-38 + Math.cos(a) * 5.8), z = Math.round(-1 + Math.sin(a) * 5.2); if (x > -34 && Math.abs(z + 1) <= 1) continue; q(x, Y + 2 + (i & 1), z, B('hanging_vine')); }
    treasure(-39, -3, true); treasure(-36, 1, true); treasure(-40, 0, false);
    for (const [x, z] of [[-41, -3], [-38, 1], [-34, -3]]) glowAt(x + .5, Y + 2, z + .5, [1, 0.75, 0.3], 9, 1.6);
    lantern(-29, Y + 3, -3, 1.2); lantern(-29, Y + 3, 1, 1.2);
    bbPave(-28, -2, -18, 0, () => SPR);
    for (let x = -28; x <= -18; x += 5) { post(x, -3, 2); post(x, 1, 2); }   // rope posts along the way
  }
  // east: the Salty Parrot
  function east() {
    const x0 = 22, x1 = 38, z0 = -9, z1 = 5;
    room(x0, z0, x1, z1, ['w', -1, 1], { floor: 'spruce_planks', fill: 'oak_planks', foot: 'dark_oak_planks', every: 4 });
    bbPave(BBM.square.x1 + 1, -1, x0 - 1, 1, () => SPR);
    for (let x = x0 + 2; x <= x0 + 9; x++) { q(x, Y, z0 + 2, DOAK); sl(x, Y + 1, z0 + 2, 'walnut'); } for (let x = x0 + 1; x <= x0 + 10; x++) barrel(x, z0 + 1); for (const x of [x0 + 2, x0 + 6, x0 + 10]) barrel(x, z0 + 1, Y + 1);
    for (const [tx, tz] of [[x0 + 3, 0], [x0 + 8, 0], [x0 + 3, 3], [x0 + 11, -4], [x0 + 12, 2]]) { table(tx, tz, 'x', 'walnut'); chair(tx, tz - 1, 'n', 'deck'); chair(tx + 1, tz + 1, 's', 'deck'); }
    for (const [x, z] of [[x0 + 5, z0 + 3], [x0 + 10, 1], [x0 + 4, z1 - 1]]) glowAt(x + .5, Y + 2.5, z + .5, TWARM, 10, 1.1);
    lantern(x0, Y + 3, z0, 1); lantern(x0, Y + 3, z1, 1); q(x1 - 1, Y, z1 - 1, B('chest')); q(x1 - 2, Y, z1 - 1, GOLD);
    for (const z of [-12, 8]) for (let x = x0; x <= x1; x++) { q(x, Y - 1, z, SPR); if ((x & 3) === 2) post(x, z, 1); }   // boardwalks
    palm(40, -12, 8, 1.5); palm(41, 9, 7, 1.2); palm(25, 12, 6, 1);
  }
  // south: beach shacks, a fire pit, palms, a wreck on the reef
  function south() {
    bbPave(-2, BBM.square.z1 + 1, 2, 34, (x, z) => (z & 1) ? SPR : OAK);
    for (const [x0, z0, f] of [[-24, 19, 'peach_plaster'], [-12, 22, 'sky_plaster'], [8, 20, 'butter_plaster'], [20, 23, 'coral_plaster']]) { const x1 = x0 + 7, z1 = z0 + 6;
      room(x0, z0, x1, z1, ['n', x0 + 3, x0 + 4], { fill: f, floor: 'spruce_planks', foot: 'dark_oak_planks', every: 7 });
      q(x0 + 1, Y, z1 - 1, B('hot_wool')); q(x0 + 2, Y, z1 - 1, B('hot_wool')); barrel(x1 - 1, z1 - 1); q(x1 - 1, Y, z0 + 1, B('chest'));
      glowAt(x0 + 3.5, Y + 2, z0 + 3.5, TWARM, 8, 0.9); lantern(x0 + 1, Y + 3, z0, 0.9); }
    // the fire pit
    rect(-1, 28, 3, 32, (x, z) => { const d = Math.max(Math.abs(x - 1), Math.abs(z - 30)); if (d === 2) q(x, Y, z, B('cobblestone')); });
    q(1, Y - 1, 30, B('lava')); glowAt(1.5, Y + 0.8, 30.5, TFIRE, 14, 2); keepOff(-1, 28, 3, 32);
    for (const [x, z] of [[-3, 27], [5, 27], [-3, 33], [5, 33]]) q(x, Y, z, B('spruce_log'));
    for (const [x, z] of [[-30, 26], [-18, 34], [-6, 38], [12, 36], [28, 31], [33, 20], [-34, 16], [14, 15], [-14, 15]]) palm(x, z, 6 + (hash(x, 1, z) * 4 | 0), 1.3);
    // a wreck on the reef, south-east
    for (let k = 0; k < 12; k++) { const x = 34 + k, z = 38 + (k >> 2); q(x, WTOP + 1, z, DOAK); if (k % 3 === 0) q(x, WTOP + 2, z - 1, DOAK); }
    for (let y = 0; y < 7; y++) q(39, WTOP + 1 + y, 39 + (y >> 2), B('dark_oak_log')); for (let x = 37; x <= 41; x++) q(x, WTOP + 6, 40, B('ink_wool'));
    rock(-36, 36, 3); rock(44, 30, 2);
  }

  land(); bay(); square(); cliffs(); east(); south();
  bbShop({ post: x => (x + 13) % 4 === 0, wall: (x, y) => (x + 13) % 4 === 0 ? DLOG : y === 1 ? SPR : DOAK,
    lamp: 'warm_lamp', light: [1, 0.7, 0.35], counter: SPR, top: 'walnut', banners: ['bb_ink', 'red_terracotta'] });
};
