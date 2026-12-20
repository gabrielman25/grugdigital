/* TOWN 4: FROST HARBOR (src/blind-box/zones/04-harbor.js). A snowbound fishing port at the top of the world. North: the
   harbour, dug down to the sea, with a stone quay, wooden piers and three ships at anchor among ice floes, a lighthouse on the
   east mole. West: the fish market and the net loft. East: the boathouse and the smokehouse. South: timber cottages, snowy
   pines, a skating pond. Snow on everything, warm lamps against the cold. Day. */
BB_ZONES.harbor = function () {
  const SNOW = B('snow_block'), LAYER = B('snow_layer'), ICE_B = B('ice'), SPR = B('spruce_planks'), SLOG = B('spruce_log'), STR = B('stripped_spruce_log'), DOAK = B('dark_oak_planks'), DLOG = B('dark_oak_log');
  const SEA_Y = 12;   // the sea's top (OCEAN): dig to it and the sea shows
  const WTOP = Y - 3;   // the harbour's water: its top block (the quay stands two above it)
  const dig = (x0, z0, x1, z1) => rect(x0, z0, x1, z1, (x, z) => { for (let y = SEA_Y; y < Y + 12; y++) q(x, y, z, y <= WTOP ? WATER : 0); });
  const icy = (x, z) => { const h = hash(x, 31, z), n = fbm(x * 0.16, z * 0.16, 7); return n > 0.58 ? SNOW : h < 0.1 ? B('cracked_stone_bricks') : B('stone_bricks'); };

  // snow over the whole island, white mountains round it (open to the north, where the harbour meets the sea)
  function land() {
    const CL = B('stone');
    for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) if (getV(x, Y - 1, z) === GRASS) q(x, Y - 1, z, SNOW);
    for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
      if (z < -24 && Math.abs(x) < 50) continue;   // the harbour's mouth
      const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 17) - 0.5) * 12, h = Math.round(clamp((r - 58) * 1.0, 0, 30) + (r > 58 ? (fbm(x * 0.12, z * 0.12, 19) - 0.5) * 6 : 0));
      if (h <= 0) continue;
      for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, y > Y + h * 0.55 ? SNOW : hash(x >> 1, y >> 1, z >> 1) < 0.18 ? B('polished_andesite') : CL);
      q(x, Y - 1 + h, z, SNOW);
    }
    for (let i = 0; i < 110; i++) { const a = hash(i, 4, 8) * TAU, d = 40 + hash(i, 6, 2) * 18, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
      if (z < -20) continue; snowPine(x, z, 7 + (hash(i, 2, 3) * 7 | 0)); }
  }
  function snowPine(x, z, h) { pine(x, z, h); for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) cap(x + dx, z + dz, Y + h + 2); }
  // a thin layer of snow on the top of whatever stands here (leaves, walls, crates)
  function cap(x, z, top) { for (let y = top; y >= Y; y--) { const v = getV(x, y, z); if (!v) continue; if (OPQ[v] || v === B('spruce_leaves')) { if (!getV(x, y + 1, z)) q(x, y + 1, z, LAYER); } return; } }
  const capRect = (x0, z0, x1, z1, top) => rect(x0, z0, x1, z1, (x, z) => cap(x, z, top));
  const crates = (x, z) => { q(x, Y, z, B(['crate_orange', 'crate_red', 'crate_yellow'][hash(x, 4, z) * 3 | 0])); if (hash(x, 5, z) < 0.5) q(x, Y + 1, z, B('crate_green')); };
  const snowman = (x, z) => { q(x, Y, z, SNOW); q(x, Y + 1, z, SNOW); q(x, Y + 2, z, B('carved_pumpkin')); keepOff(x, z, x, z); };

  function square() {
    const s = BBM.square;
    bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z - 9)); if (r <= 1) return ICE_B; if (r === 2) return B('chiseled_stone_bricks'); const n = fbm(x * 0.16, z * 0.16, 5), h = hash(x, 3, z); if (n > 0.64 || (n > 0.6 && h < 0.5)) return SNOW; if (r === 4 || r === 6) return B('polished_andesite'); return h < 0.1 ? B('cracked_stone_bricks') : h < 0.16 ? B('mossy_stone_bricks') : B('stone_bricks'); });
    // the centrepiece: a frozen fountain, an ice spire in a stone ring
    rect(-2, 7, 2, 11, (x, z) => { if (Math.max(Math.abs(x), Math.abs(z - 9)) === 2) q(x, Y, z, B('stone_bricks')); });
    for (let y = 0; y < 3; y++) q(0, Y + y, 9, ICE_B); q(0, Y + 3, 9, B('sea_lantern')); glowAt(0.5, Y + 3.5, 9.5, [0.6, 0.85, 1], 10, 1.2);
    keepOff(-2, 7, 2, 11);
    // market stalls on both sides: fish, furs, lanterns
    for (const sx of [-15, 15]) for (const z0 of [-5, 3]) { for (let z = z0; z <= z0 + 3; z++) { q(sx, Y, z, SPR); q(sx, Y + 1, z, B(['crate_orange', 'white_wool', 'crate_yellow', 'cream_wool'][(z + 40) & 3])); }
      for (const zz of [z0, z0 + 3]) { q(sx + Math.sign(sx), Y, zz, STR); q(sx + Math.sign(sx), Y + 1, zz, STR); q(sx + Math.sign(sx), Y + 2, zz, SNOW); }
      lantern(sx + Math.sign(sx), Y + 3, z0 + 1, 1); keepOff(sx - 1, z0, sx + 1, z0 + 3); }
    for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-8, 12], [8, 12]]) lampPost(x, z, 'warm', ['stone_bricks', 'stripped_spruce_log', 'walnut']);
    for (const x of [-11, 11]) snowman(x, 12);
    // crates, barrels and lobster pots piled at the square's corners
    for (const sx of [-1, 1]) for (const [dx, z] of [[16, -9], [16, -8], [17, -9], [16, 9], [17, 10], [16, 11], [17, 8]]) { const x = sx * dx; if (hash(x, 1, z) < 0.5) { q(x, Y, z, SLOG); q(x, Y + 1, z, LAYER); } else crates(x, z); }
    for (const sx of [-1, 1]) { q(sx * 17, Y, -10, B('chest')); glowAt(sx * 16 + .5, Y + 1.5, 10.5, TWARM, 7, 0.8); }
  }

  // the harbour: the quay along z -13..-17, the basin north of it dug to the sea, piers, ships, ice
  function harbour() {
    bbPave(-46, -14, 46, -13, (x, z) => icy(x, z));
    dig(-41, -60, 41, -16);
    for (let x = -41; x <= 41; x++) { for (let y = SEA_Y; y < Y - 1; y++) q(x, y, -15, B(hash(x, y, 2) < 0.2 ? 'mossy_stone_bricks' : 'stone_bricks')); q(x, Y - 1, -15, B('chiseled_stone_bricks')); }
    for (let x = -40; x <= 40; x += 6) { q(x, Y, -15, DLOG); q(x, Y + 1, -15, LAYER); }   // bollards
    // the moles: stone arms out to the sea, the lighthouse on the east one
    for (const [x0, x1] of [[-46, -42], [42, 46]]) rect(x0, -62, x1, -15, (x, z) => { for (let y = SEA_Y; y < Y; y++) q(x, y, z, y === Y - 1 && hash(x, 9, z) < 0.4 ? SNOW : B('stone_bricks')); for (let y = Y; y < Y + 8; y++) q(x, y, z, 0); });
    for (let z = -60; z <= -20; z += 5) { lantern(-42, Y, z, 0.9); }
    lighthouse(44, -56);
    // piers: planks on posts, lamps at their ends
    for (const px of [-30, -14, 14, 30]) { for (let z = -36; z <= -16; z++) for (let x = px - 1; x <= px + 1; x++) q(x, Y - 1, z, SPR);
      for (let z = -36; z <= -17; z += 4) for (const x of [px - 2, px + 2]) { for (let y = SEA_Y; y < Y; y++) q(x, y, z, DLOG); q(x, Y, z, LAYER); }
      q(px - 2, Y, -36, DLOG); q(px + 2, Y, -36, DLOG); lantern(px - 2, Y + 1, -36, 1.1); lantern(px + 2, Y + 1, -36, 1.1);
      for (let i = 0; i < 4; i++) crates(px + (i & 1 ? 1 : -1), -19 - i * 4); }
    ship(-22, -24, 'sg_white', 'sg_blue'); ship(22, -27, 'white_wool', 'sg_orange'); ship(-1, -42, 'cream_wool', 'sg_teal', true);
    // ice floes out in the basin
    for (let i = 0; i < 70; i++) { const x = Math.round((hash(i, 1, 9) - 0.5) * 80), z = -42 - Math.round(hash(i, 3, 5) * 18), r = 1 + (hash(i, 7, 7) * 3 | 0);
      rect(x - r, z - r, x + r, z + r, (a, b) => { if ((a - x) ** 2 + (b - z) ** 2 <= r * r + 1 && getV(a, WTOP, b) === WATER && !getV(a, WTOP + 1, b) && Math.abs(a) < 41) { q(a, WTOP, b, ICE_B); if (hash(a, 2, b) < 0.4) q(a, WTOP + 1, b, LAYER); } }); }
  }
  // a ship broadside to the camera, bow to the east: hull dark oak, deck spruce, two or three masts with sails
  function ship(cx, cz, sail, flag, big) {
    const L2 = big ? 12 : 6, W2 = 2, deck = Y - 1;
    for (let x = cx - L2; x <= cx + L2; x++) { const t = Math.abs(x - cx) / L2, w = Math.round(W2 * Math.sqrt(Math.max(0, 1 - t * t * 0.85))) + (t < 0.7 ? 1 : 0), lo = SEA_Y - 1 + Math.round(t * t * 2);
      for (let z = cz - w; z <= cz + w; z++) { const edge = Math.abs(z - cz) === w; for (let y = lo; y < deck; y++) if (edge || y === lo) q(x, y, z, edge && y >= SEA_Y + 1 && y === deck - 2 ? DLOG : DOAK);
        q(x, deck, z, edge ? DOAK : SPR); if (edge) q(x, deck + 1, z, SPR); } }
    for (let y = 0; y < 3; y++) q(cx + L2, deck + y, cz, DOAK); q(cx + L2 + 1, deck + 2, cz, STR); q(cx + L2 + 2, deck + 3, cz, STR);   // the bow and its bowsprit
    for (let x = cx - L2; x <= cx - L2 + 3; x++) for (let z = cz - 1; z <= cz + 1; z++) q(x, deck + 1, z, DOAK);   // the stern deck
    lantern(cx - L2, deck + 2, cz, 1.2);
    const masts = big ? [[cx - 5, 17], [cx + 1, 20], [cx + 7, 14]] : [[cx - 2, 13], [cx + 3, 11]];
    for (const [mx, h] of masts) { for (let y = 1; y <= h; y++) q(mx, deck + y, cz, SLOG);
      for (const [y0, w] of [[4, 3], [8, 3], [12, 2], [16, 1]]) { if (y0 + 3 > h) continue; for (let x = mx - w; x <= mx + w; x++) for (let y = deck + y0; y < deck + y0 + 3; y++) if (x !== mx) q(x, y, cz, B(sail)); for (let x = mx - w - 1; x <= mx + w + 1; x++) q(x, deck + y0 + 3, cz, STR); }
      q(mx, deck + h + 1, cz, B(flag)); q(mx + 1, deck + h + 1, cz, B(flag)); }
    for (let x = cx - L2 + 1; x <= cx + L2 - 1; x += 2) cap(x, cz - 1, deck + 3);
  }
  function lighthouse(cx, cz) {
    const R = 3, H = 24;
    for (let y = 0; y < H; y++) for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) { const d = x * x + z * z; if (d > R * R + 1 || d < (R - 1) * (R - 1)) continue; q(cx + x, Y + y, cz + z, B(((y / 4) | 0) % 2 ? 'bb_orange' : 'white_plaster')); }
    for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) if (x * x + z * z <= R * R + 1) { q(cx + x, Y + H, cz + z, B('stone_bricks')); q(cx + x, Y + H + 4, cz + z, B('charcoal')); }
    for (let y = 1; y <= 3; y++) for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) q(cx + x, Y + H + y, cz + z, STR);
    q(cx, Y + H + 1, cz, B('glowstone')); q(cx, Y + H + 2, cz, B('sea_lantern')); q(cx, Y + H + 3, cz, B('glowstone')); glowAt(cx + .5, Y + H + 2.5, cz + .5, [1, 0.85, 0.5], 26, 2.2);
  }

  // west: the fish market (a long open hall) and the net loft
  function west() {
    room(-40, -10, -22, 2, ['e', -1, 1], { floor: 'spruce_planks', fill: 'sky_plaster', foot: 'stone_bricks' });
    bbPave(-21, -1, -18, 1, () => B('cobblestone'));
    for (let x = -38; x <= -26; x += 4) for (let z = -8; z <= -4; z++) { q(x, Y, z, SPR); q(x, Y + 1, z, B(z & 1 ? 'ice' : 'crate_orange')); }
    for (let x = -38; x <= -24; x++) q(x, Y, 1, B((x + 99) % 3 ? 'crate_yellow' : 'chest'));
    for (const [x, z] of [[-36, -2], [-30, -2]]) { table(x, z, 'x', 'walnut'); chair(x, z + 1, 's', 'deck'); chair(x + 1, z + 1, 's', 'deck'); }
    for (const [x, z] of [[-37, -9], [-25, -9], [-31, -2]]) glowAt(x + .5, Y + 2.5, z + .5, TWARM, 10, 1.1);
    room(-40, 5, -24, 13, ['n', -33, -31], { floor: 'spruce_planks', fill: 'white_plaster', foot: 'stone_bricks' });
    for (let x = -39; x <= -25; x++) if (x & 1) q(x, Y, 12, B('white_wool'));   // nets drying
    for (let z = 6; z <= 12; z += 2) q(-39, Y, z, SLOG);
    lantern(-24, Y + 3, 5, 1); lantern(-24, Y + 3, 13, 1); lantern(-22, Y + 3, -10, 1); lantern(-22, Y + 3, 2, 1);
    capRect(-41, -11, -21, 14, Y + 4);
  }
  // east: the boathouse (a hull on the stocks) and the smokehouse
  function east() {
    room(22, -10, 38, 2, ['w', -1, 1], { floor: 'spruce_planks', fill: 'white_plaster', foot: 'stone_bricks' });
    bbPave(18, -1, 21, 1, () => B('cobblestone'));
    for (let x = 25; x <= 35; x++) { const w = x < 27 || x > 33 ? 0 : 1; for (let z = -5 - w; z <= -5 + w; z++) q(x, Y, z, DOAK); }   // a hull being built
    for (const x of [26, 30, 34]) { q(x, Y, -3, STR); q(x, Y, -7, STR); }
    q(37, Y, 1, B('crafting_table')); q(36, Y, 1, B('chest')); for (let z = -9; z <= -7; z++) q(37, Y, z, SLOG);
    glowAt(30.5, Y + 2.5, -4.5, TWARM, 12, 1.1);
    room(22, 5, 34, 13, ['n', 27, 29], { floor: 'cobblestone', fill: 'bricks', foot: 'stone_bricks' });
    for (let x = 24; x <= 32; x += 2) q(x, Y, 12, B('lit_furnace')); glowAt(28.5, Y + 1, 11.5, TFIRE, 12, 1.5);
    for (let x = 24; x <= 32; x++) if (x % 2) q(x, Y + 2, 11, B('crate_orange'));
    lantern(22, Y + 3, -10, 1); lantern(22, Y + 3, 2, 1); lantern(34, Y + 3, 5, 1);
    capRect(21, -11, 39, 14, Y + 4);
  }
  // south: cottages, a skating pond, pines
  function south() {
    bbPave(-2, BBM.square.z1 + 1, 2, 36, (x, z) => fbm(x * 0.16, z * 0.16, 9) > 0.56 ? SNOW : B('stone_bricks'));
    bbPave(-34, 15, 34, 16, (x, z) => fbm(x * 0.16, z * 0.16, 9) > 0.56 ? SNOW : B('stone_bricks'));
    for (const [x0, z0, f] of [[-30, 18, 'sky_plaster'], [-16, 19, 'white_plaster'], [7, 19, 'butter_plaster'], [21, 18, 'sky_plaster']]) { const x1 = x0 + 8, z1 = z0 + 7;
      room(x0, z0, x1, z1, ['n', x0 + 3, x0 + 4], { fill: f, floor: 'spruce_planks', every: 4 });
      q(x0 + 1, Y, z1 - 1, B('sky_wool')); q(x0 + 2, Y, z1 - 1, B('sky_wool')); q(x0 + 1, Y, z1 - 2, B('cream_wool'));
      q(x1 - 1, Y, z1 - 1, B('chest')); q(x1 - 1, Y, z0 + 1, B('bookshelf')); q(x1 - 2, Y, z0 + 1, B('lit_furnace'));
      glowAt(x1 - 1.5, Y + 1, z0 + 1.5, TFIRE, 9, 1.1); glowAt(x0 + 4.5, Y + 2, z0 + 3.5, TWARM, 8, 0.9);
      lantern(x0 + 2, Y + 3, z0, 0.9); lantern(x0 + 6, Y + 3, z0, 0.9);
      capRect(x0 - 1, z0 - 1, x1 + 1, z1 + 1, Y + 4); }
    // the skating pond
    rect(-13, 26, -3, 34, (x, z) => { const d = ((x + 8) / 4.6) ** 2 + ((z - 30) / 3.8) ** 2; if (d <= 1) { q(x, Y - 1, z, ICE_B); keepOff(x, z, x, z); } else if (d <= 1.4) q(x, Y - 1, z, B('stone_bricks')); });
    for (const [x, z] of [[-14, 30], [-2, 30]]) lampPost(x, z, 'warm', ['stone_bricks', 'stripped_spruce_log', 'walnut']);
    for (const [x, z] of [[-22, 31], [12, 31], [24, 32], [-30, 32], [32, 27], [-36, 25], [7, 37], [-9, 39]]) snowPine(x, z, 7 + (hash(x, 1, z) * 5 | 0));
    for (const [x, z] of [[-19, 9], [19, 9]]) snowPine(x, z, 8);
  }

  land(); square(); harbour(); west(); east(); south();
  bbShop({ post: x => (x + 13) % 4 === 0, wall: (x, y) => (x + 13) % 4 === 0 ? STR : y === 0 ? B('stone_bricks') : y === 2 ? SPR : B('sky_plaster'),
    lamp: 'warm_lamp', light: [1, 0.72, 0.4], counter: SPR, top: 'walnut', banners: ['sg_blue', 'sg_white'] });
  capRect(-14, -11, 14, -9, Y + 6);
};
