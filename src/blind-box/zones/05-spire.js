/* TOWN 5: WIZARD'S SPIRE (src/blind-box/zones/05-spire.js). A town of mages under the stars. North: the Spire, a tower
   of indigo stone fifty blocks high with lit windows and a great crystal floating over its tip, two lesser towers beside it,
   a row of floating crystals behind your shop. West: the library (walls of books, reading tables, candles). East: the
   alchemists' garden (bubbling cauldrons in three colours, herb beds, mushrooms). South: wisteria, lilac lamps, a ring of
   standing stones. Runes glow in the paving; crystals hang in the air everywhere. Night. */
BB_ZONES.spire = function () {
  const STB = B('stone_bricks'), DARK = B('dark_paving'), LIL = B('lilac_marble'), IND = B('bb_purple'), INK = B('bb_ink'), BOOK = B('bookshelf');
  const COL = { sg_purple: [0.72, 0.42, 1], sg_teal: [0.3, 0.92, 0.85], sg_pink: [1, 0.5, 0.82], sg_blue: [0.4, 0.55, 1], sg_yellow: [1, 0.85, 0.4] };
  const LILAC = [0.75, 0.55, 1];
  // a crystal: a column of glowing blocks with a collar at its middle; floats if y is above the ground
  function crystal(x, z, y, c, h, k) { for (let i = 0; i < h; i++) q(x, y + i, z, B(c)); if (h >= 3) { const m = y + (h >> 1); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) q(x + a, m, z + b, B(c)); } glowAt(x + .5, y + h / 2, z + .5, COL[c], 9 + h * 1.5, k || 1.2); }
  const pick3 = (x, z) => ['sg_purple', 'sg_teal', 'sg_pink'][hash(x, 21, z) * 3 | 0];
  const rune = (cx, cz, id) => { pave(cx, cz, id); for (const [a, b] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) pave(cx + a, cz + b, IND); };   // a glowing dot in a ring of indigo

  // mountains all round with crystals growing out of them
  function land() {
    const CL = B('stone'), MC = B('mossy_cobblestone');
    for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
      const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 27) - 0.5) * 12, h = Math.round(clamp((r - 58) * 1.0, 0, 30) + (r > 58 ? (fbm(x * 0.12, z * 0.12, 29) - 0.5) * 6 : 0));
      if (h <= 0) continue;
      for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, hash(x >> 1, y >> 1, z >> 1) < 0.25 ? MC : CL);
      q(x, Y - 1 + h, z, GRASS);
      if (hash(x, 77, z) < 0.012 && h > 3) crystal(x, z, Y - 1 + h, pick3(x, z), 3 + (hash(x, 5, z) * 4 | 0), 1.4);
    }
    for (let i = 0; i < 70; i++) { const a = hash(i, 4, 18) * TAU, d = 42 + hash(i, 6, 12) * 14, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
      if (z < -14 && Math.abs(x) < 34) continue; if (i % 3) tree(x, z, 5, 3.2 + hash(i, 1, 1), 'wisteria'); else pine(x, z, 8 + (hash(i, 2, 3) * 5 | 0)); }
  }

  function square() {
    const s = BBM.square;
    bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => { const r = Math.round(Math.sqrt(x * x + (z - 9) * (z - 9))); if (r === 4) return LIL; if (r === 3 && ((Math.atan2(z - 9, x) / TAU * 16 + 16) | 0) % 2) return B('sg_purple');
      const h = hash(x, 13, z); return (x + 100) % 5 === 0 && (z + 100) % 5 === 0 ? LIL : (x + 100) % 5 === 0 || (z + 100) % 5 === 0 ? STB : h < 0.12 ? B('cracked_stone_bricks') : DARK; });
    for (const [x, z] of [[-9, -2], [9, -2], [-9, 5], [9, 5], [-4, 1], [4, 1]]) rune(x, z, B(['sg_teal', 'sg_purple', 'sg_pink'][(x + z + 30) % 3]));
    // the centrepiece: a cauldron in the rune ring, a crystal floating over it
    rect(-1, 8, 1, 10, (x, z) => q(x, Y, z, x === 0 && z === 9 ? WATER : B('charcoal'))); q(0, Y - 1, 9, B('sg_teal'));
    crystal(0, 9, Y + 3, 'sg_teal', 3, 1.8); keepOff(-2, 7, 2, 11);
    // stalls of the mages' market: potions, scrolls, orbs
    for (const sx of [-15, 15]) for (const z0 of [-5, 3]) { for (let z = z0; z <= z0 + 3; z++) { q(sx, Y, z, B('dark_oak_planks')); q(sx, Y + 1, z, B(['sg_pink', 'pastel_books', 'sg_teal', 'bookshelf', 'sg_purple', 'cake_stand'][(z + 40) % 6])); }
      for (const zz of [z0, z0 + 3]) { q(sx + Math.sign(sx), Y, zz, B('dark_oak_log')); q(sx + Math.sign(sx), Y + 1, zz, B('dark_oak_log')); q(sx + Math.sign(sx), Y + 2, zz, IND); }
      glowAt(sx + .5, Y + 2, z0 + 2, COL[(z0 > 0) === (sx > 0) ? 'sg_teal' : 'sg_pink'], 8, 1); keepOff(sx - 1, z0, sx + 1, z0 + 3); }
    for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-8, 12], [8, 12]]) lampPost(x, z, 'lilac', ['chiseled_stone_bricks', 'old_pillar', 'nero']);
    // floating crystals over the square's corners
    for (const [x, z, c] of [[-17, -8, 'sg_teal'], [17, -8, 'sg_pink'], [-17, 9, 'sg_purple'], [17, 9, 'sg_teal']]) { q(x, Y, z, B('chiseled_stone_bricks')); crystal(x, z, Y + 3, c, 3, 1.4); }
  }

  // north: the Spire and its towers, crystals over the wall behind your shop
  function north() {
    bbPave(-40, -16, 40, -13, (x, z) => hash(x, 3, z) < 0.15 ? B('cracked_stone_bricks') : (x & 3) === 0 ? LIL : STB);
    for (let x = -12; x <= 12; x += 6) { q(x, Y, -13, B('chiseled_stone_bricks')); q(x, Y + 1, -13, B('old_pillar')); crystal(x, -13, Y + 4, pick3(x, 13), 3, 1.3); }
    // a low wall round the Spire's grounds
    for (let x = -38; x <= 38; x++) { if (Math.abs(x) <= 3) continue; for (let y = 0; y < 2; y++) q(x, Y + y, -17, STB); if ((x & 3) === 0) { q(x, Y + 2, -17, B('lilac_lamp')); glowAt(x + .5, Y + 2.5, -16.5, LILAC, 7, 0.9); } }
    rect(-34, -50, 34, -18, (x, z) => { if (getV(x, Y - 1, z) === GRASS) q(x, Y - 1, z, hash(x, 2, z) < 0.5 ? B('moss') : GRASS); });
    bbPave(-2, -30, 2, -18, (x, z) => (z & 1) ? LIL : DARK);
    tower(0, -36, [[7, 12], [5, 16], [4, 14], [3, 8]], 'sg_teal', true);
    tower(-20, -28, [[3, 14], [2, 8]], 'sg_pink'); tower(20, -28, [[3, 14], [2, 8]], 'sg_purple');
    for (const [x, z] of [[-10, -24], [10, -24], [-28, -40], [28, -40], [-14, -44], [14, -44]]) tree(x, z, 5, 3.4, 'wisteria');
    for (let i = 0; i < 16; i++) { const x = Math.round((hash(i, 8, 1) - 0.5) * 60), z = -20 - Math.round(hash(i, 9, 2) * 26), y = Y + 5 + (hash(i, 3, 3) * 10 | 0); if (Math.abs(x) < 9 && z < -26) continue; crystal(x, z, y, pick3(x, z), 2 + (i & 1), 1.1); }
  }
  // a round tower in stages [radius, height], a cone on top, lit windows, a crystal floating over the tip
  function tower(cx, cz, stages, c, big) {
    let y0 = Y;
    for (const [R, H] of stages) { for (let y = 0; y < H; y++) for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) { const d = x * x + z * z; if (d > R * R + R) continue;
        const shell = d > (R - 1) * (R - 1) + (R - 1); if (!shell) { if (y === 0) q(cx + x, y0 + y, cz + z, DARK); continue; }
        const win = z > 0 && Math.abs(x) <= 1 && (y % 5) === 2 && y > 0;
        q(cx + x, y0 + y, cz + z, win ? B(hash(cx + x, y0 + y, cz) < 0.5 ? 'sg_yellow' : 'sg_pink') : (y % 6 === 5 ? IND : hash(cx + x, y0 + y, cz + z) < 0.12 ? B('mossy_stone_bricks') : STB)); }
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) { const d = x * x + z * z; if (d <= R * R + R && d > (R - 1) * (R - 1) + (R - 1) && ((x + z) & 1)) q(cx + x, y0 + H, cz + z, STB); }   // crenels
      if (big) glowAt(cx + .5, y0 + H - 2, cz + R + 1, [1, 0.8, 0.5], 10, 1);
      y0 += H; }
    const R0 = stages[stages.length - 1][0] + 1; for (let k = 0; k <= R0 * 2 + 2; k++) { const r = R0 - k / 2; if (r < 0) break; for (let x = -R0; x <= R0; x++) for (let z = -R0; z <= R0; z++) if (x * x + z * z <= r * r + 0.5) q(cx + x, y0 + k, cz + z, (k & 1) ? IND : B('bb_blue')); }
    crystal(cx, cz, y0 + R0 * 2 + 6, c, big ? 5 : 3, big ? 3 : 1.6);
    if (big) glowAt(cx + .5, y0 + R0 * 2 + 8, cz + .5, COL[c], 34, 2.4);
    keepOff(cx - stages[0][0] - 1, cz - stages[0][0] - 1, cx + stages[0][0] + 1, cz + stages[0][0] + 1);
  }

  // west: the library
  function west() {
    const x0 = -40, x1 = -22, z0 = -10, z1 = 4;
    room(x0, z0, x1, z1, ['e', -1, 1], { floor: 'dark_oak_planks', fill: 'bookshelf', foot: 'stone_bricks' });
    bbPave(x1 + 1, -1, BBM.square.x0, 1, () => LIL);
    for (const x of [-37, -33, -29]) for (let z = z0 + 2; z <= z1 - 6; z++) { q(x, Y, z, BOOK); q(x, Y + 1, z, BOOK); }   // the stacks
    for (const [tx, tz] of [[-37, 1], [-31, 1], [-26, -6]]) { table(tx, tz, 'x', 'walnut'); chair(tx, tz + 1, 's', 'deck'); chair(tx + 1, tz - 1, 'n', 'deck'); q(tx, Y + 1, tz, B('pastel_books')); glowAt(tx + 1, Y + 1.5, tz + .5, TWARM, 7, 1); }
    q(-24, Y, -8, B('crafting_table')); q(-24, Y + 1, -8, B('pastel_books'));
    for (const [x, z] of [[-35, -6], [-27, 0], [-31, -9]]) crystal(x, z, Y + 4, 'sg_yellow', 1, 0.9);   // floating candles
    lantern(x1, Y + 3, z0, 1); lantern(x1, Y + 3, z1, 1);
    // the observatory ring south of it: standing stones round a star-map floor
    rect(-36, 10, -24, 22, (x, z) => { const d = Math.sqrt((x + 30) ** 2 + (z - 16) ** 2); if (d <= 5.6) pave(x, z, d < 1 ? B('sg_blue') : (Math.round(d) === 3 ? LIL : INK)); });
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = Math.round(-30 + Math.cos(a) * 6.5), z = Math.round(16 + Math.sin(a) * 6.5); for (let y = 0; y < 3; y++) q(x, Y + y, z, B(y === 2 ? 'chiseled_stone_bricks' : 'polished_andesite')); if (i % 2) glowAt(x + .5, Y + 3, z + .5, COL.sg_blue, 6, 0.8); }
    crystal(-30, 16, Y + 4, 'sg_blue', 3, 1.6);
  }
  // east: the alchemists' garden
  function east() {
    bbPave(BBM.square.x1 + 1, -1, 24, 1, () => LIL);
    for (let x = 22; x <= 40; x++) for (const z of [-12, 10]) { q(x, Y, z, STB); if ((x & 3) === 2) { q(x, Y + 1, z, B('lilac_lamp')); glowAt(x + .5, Y + 1.5, z + .5, LILAC, 7, 0.8); } }
    for (const [cx, cz, c] of [[27, -6, 'sg_teal'], [34, -4, 'sg_pink'], [30, 3, 'sg_lime']]) { rect(cx - 1, cz - 1, cx + 1, cz + 1, (x, z) => q(x, Y, z, x === cx && z === cz ? WATER : B('charcoal'))); q(cx, Y - 1, cz, B(c)); glowAt(cx + .5, Y + 1.2, cz + .5, COL[c] || [0.6, 1, 0.3], 11, 1.6); crystal(cx, cz, Y + 3, c === 'sg_lime' ? 'sg_teal' : c, 1, 0.6); keepOff(cx - 1, cz - 1, cx + 1, cz + 1); }
    bed(36, -10, 39, -7, ['allium', 'blue_orchid', 'cornflower', 'azure_bluet']); bed(22, 5, 26, 8, ['allium', 'blue_orchid', 'pink_tulip']);
    for (const [x, z] of [[24, -9], [38, 6], [33, 8], [23, -2], [39, -1]]) q(x, Y, z, B(hash(x, 1, z) < 0.5 ? 'red_mushroom' : 'brown_mushroom'));
    for (const [x, z] of [[37, 2], [37, 3], [38, 2]]) q(x, Y, z, BOOK); q(38, Y, 3, B('chest'));
    tree(36, 12, 5, 3.4, 'wisteria');
  }
  // south: wisteria walk, cottages of the apprentices
  function south() {
    bbPave(-2, BBM.square.z1 + 1, 2, 36, (x, z) => x === 0 && (z & 3) === 0 ? B('sg_purple') : (z & 1) ? DARK : LIL);
    bbPave(-34, 15, 34, 16, (x, z) => (x & 1) ? DARK : STB);
    for (let z = 18; z <= 34; z += 4) for (const x of [-4, 4]) lampPost(x, z, z % 8 ? 'lilac' : 'sky', ['chiseled_stone_bricks', 'old_pillar', 'nero']);
    for (const [x0, z0, f] of [[-16, 19, 'lilac_plaster'], [7, 19, 'sky_plaster'], [20, 22, 'lilac_plaster']]) { const x1 = x0 + 8, z1 = z0 + 7;
      room(x0, z0, x1, z1, ['n', x0 + 3, x0 + 4], { fill: f, floor: 'dark_oak_planks', foot: 'stone_bricks' });
      q(x0 + 1, Y, z1 - 1, B('lilac_wool')); q(x0 + 2, Y, z1 - 1, B('lilac_wool')); q(x1 - 1, Y, z1 - 1, BOOK); q(x1 - 1, Y, z0 + 1, BOOK); q(x1 - 2, Y, z0 + 1, B('pastel_books'));
      crystal(x0 + 4, z0 + 4, Y + 3, pick3(x0, z0), 1, 1); lantern(x0 + 2, Y + 3, z0, 0.9); lantern(x0 + 6, Y + 3, z0, 0.9); }
    for (const [x, z] of [[-10, 32], [12, 34], [26, 34], [-22, 33], [-19, 9], [19, 9]]) tree(x, z, 5, 3.2, 'wisteria');
  }

  land(); square(); north(); west(); east(); south();
  bbShop({ post: x => (x + 13) % 4 === 0, wall: (x, y) => (x + 13) % 4 === 0 ? B('chiseled_stone_bricks') : y === 1 ? B('lilac_plaster') : y === 2 ? IND : STB,
    lamp: 'lilac_lamp', light: LILAC, counter: B('dark_oak_planks'), top: 'nero', banners: ['sg_purple', 'sg_teal'] });
};
