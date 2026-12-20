/* TOWN 0: MARKET TOWN (src/blind-box/zones/00-market.js). Where every player starts: a busy medieval market town in a
   mountain valley. North: the castle (curtain wall, gate towers, the keep). West: the tavern (The Rolling Barrel). East:
   the forge and more stalls. South: the well, cottages with gardens. Sunset. */
BB_ZONES.market = function () {
  function marketSquare() {
    const s = BBM.square;
    bbPave(s.x0, s.z0, s.x1, s.z1, (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z - 2)); return r <= 2 ? B('chiseled_stone_bricks') : r === 4 ? B('stone_bricks') : (x * 3 + z * 7) % 11 === 0 ? B('mossy_cobblestone') : (x + z) % 5 === 0 ? B('stone_bricks') : B('cobblestone'); });
    // the well
    const wx = 0, wzz = 9; rect(wx - 1, wzz - 1, wx + 1, wzz + 1, (x, z) => { if (x === wx && z === wzz) { q(x, Y - 1, z, WATER); q(x, Y - 2, z, B('cobblestone')); } else q(x, Y, z, B('cobblestone')); });
    for (const x of [wx - 1, wx + 1]) { q(x, Y + 1, wzz, B('dark_oak_log')); q(x, Y + 2, wzz, B('dark_oak_log')); } for (let x = wx - 1; x <= wx + 1; x++) sl(x, Y + 3, wzz, 'walnut');
    keepOff(wx - 2, wzz - 2, wx + 2, wzz + 2);
    // stalls on both sides: counters of goods
    for (const sx of [-15, 15]) for (const z0 of [-4, 3]) { for (let z = z0; z <= z0 + 3; z++) { q(sx, Y, z, B('spruce_planks')); q(sx, Y + 1, z, B(['crate_red', 'crate_yellow', 'crate_green', 'crate_orange', 'crate_purple', 'cake_stand'][(z * 5 + sx + 40) % 6])); }
      q(sx + Math.sign(sx), Y, z0, B('dark_oak_log')); q(sx + Math.sign(sx), Y + 1, z0, B('dark_oak_log')); q(sx + Math.sign(sx), Y, z0 + 3, B('dark_oak_log')); q(sx + Math.sign(sx), Y + 1, z0 + 3, B('dark_oak_log')); lantern(sx + Math.sign(sx), Y + 2, z0, 0.8); keepOff(sx - 1, z0, sx + 1, z0 + 3); }
    for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-9, 12], [9, 12]]) lampPost(x, z, 'warm', ['cobblestone', 'old_pillar', 'carved']);
    for (const [x, z] of [[-11, 10], [11, 10]]) statue(x, z, PI, 0, 5);
  }

  function castle() {
    const Z0 = -16, H = 6;
    // the road along its foot
    bbPave(-40, -15, 40, -13, (x, z) => cobble(x, z));
    for (let x = -44; x <= 44; x++) for (let z = Z0 - 1; z <= Z0; z++) { if (Math.abs(x) <= 2 && z >= Z0 - 1) { for (let y = 4; y < H; y++) q(x, Y + y, z, rough(x, y, z)); continue; }   // the gate's opening, 5 wide, 4 high
      for (let y = 0; y < H; y++) q(x, Y + y, z, rough(x, y, z)); if (z === Z0 && (x & 1) === 0) q(x, Y + H, z, rough(x, H, z)); }
    const tower = (cx, cz, r, h) => { for (let x = cx - r; x <= cx + r; x++) for (let z = cz - r; z <= cz + r; z++) { for (let y = 0; y < h; y++) q(x, Y + y, z, rough(x, y, z)); const e = x === cx - r || x === cx + r || z === cz - r || z === cz + r; if (e && ((x + z) & 1) === 0) q(x, Y + h, z, rough(x, h, z)); }
      lantern(cx, Y + h, cz, 1.2); keepOff(cx - r, cz - r, cx + r, cz + r); };
    tower(-6, Z0 - 1, 2, 10); tower(6, Z0 - 1, 2, 10); tower(-30, Z0 - 1, 3, 12); tower(30, Z0 - 1, 3, 12);
    for (const x of [-3, 3]) { lantern(x, Y + 3, Z0 + 1, 1.3); }
    for (const x of [-20, -13, 13, 20]) for (let y = 1; y < 5; y++) q(x, Y + y, Z0 + 1, B(Math.abs(x) === 13 ? 'sg_purple' : 'sg_yellow'));   // banners down the wall
    for (const x of [-24, -16, 16, 24]) lantern(x, Y + H, Z0, 1.1);
    // the keep and its courtyard
    rect(-24, -40, 24, Z0 - 2, (x, z) => { q(x, Y - 1, z, GRASS); });
    bbPave(-2, -30, 2, Z0 - 2, (x, z) => cobble(x, z));
    for (let x = -7; x <= 7; x++) for (let z = -38; z <= -30; z++) { const e = x === -7 || x === 7 || z === -38 || z === -30; for (let y = 0; y < (e ? 15 : 14); y++) q(x, Y + y, z, rough(x, y, z)); if (e && ((x + z) & 1) === 0) q(x, Y + 15, z, rough(x, 15, z)); }
    for (const [x, y] of [[-4, 6], [0, 9], [4, 6], [-4, 11], [4, 11]]) { q(x, Y + y, -30, B('glowstone')); q(x, Y + y + 1, -30, B('glowstone')); glowAt(x + .5, Y + y + 1, -29.5, TWARM, 8, 0.9); }
    for (const x of [-1, 0, 1]) for (let y = 0; y < 3; y++) q(x, Y + y, -30, B('dark_oak_planks'));   // the keep's door
    for (const [x, z] of [[-16, -24], [16, -24], [-20, -32], [20, -32]]) tree(x, z, 5, 3.2, 'lime');
  }

  function tavern() {
    const x0 = -38, x1 = -22, z0 = -9, z1 = 7;
    room(x0, z0, x1, z1, ['e', -1, 1], { floor: 'spruce_planks' });
    bbPave(x1 + 1, -1, BBM.square.x0, 1, (x, z) => cobble(x, z));   // the lane to the square
    for (let x = x0 + 2; x <= x0 + 9; x++) { q(x, Y, z0 + 2, B('spruce_planks')); sl(x, Y + 1, z0 + 2, 'walnut'); }   // the bar
    for (let x = x0 + 1; x <= x0 + 9; x++) q(x, Y, z0 + 1, B(x % 3 ? 'crate_orange' : 'bookshelf'));                  // barrels and shelves behind it
    for (const x of [x0 + 2, x0 + 5, x0 + 8]) q(x, Y + 1, z0 + 1, B('crate_red'));
    for (const [tx, tz] of [[x0 + 3, 0], [x0 + 8, 0], [x0 + 3, 4], [x0 + 8, 4], [x0 + 12, -4]]) { table(tx, tz, 'x', 'walnut'); chair(tx, tz - 1, 'n', 'deck'); chair(tx + 1, tz - 1, 'n', 'deck'); chair(tx, tz + 1, 's', 'deck'); chair(tx + 1, tz + 1, 's', 'deck'); }
    // the fireplace in the west wall
    for (let z = -1; z <= 1; z++) { for (let y = 0; y < 4; y++) q(x0, Y + y, z, B('cobblestone')); } q(x0 + 1, Y, 0, B('lit_furnace')); q(x0 + 1, Y, -1, B('cobblestone')); q(x0 + 1, Y, 1, B('cobblestone'));
    glowAt(x0 + 2, Y + 1, 0.5, TFIRE, 12, 1.4);
    for (const [x, z] of [[x0 + 6, z0 + 3], [x0 + 12, 3], [x0 + 5, z1 - 1]]) glowAt(x + .5, Y + 2.5, z + .5, TWARM, 10, 1);
    for (const z of [z0, z1]) lantern(x1, Y + 3, z, 1);
  }

  function forge() {
    const x0 = 22, x1 = 36, z0 = -9, z1 = 3;
    room(x0, z0, x1, z1, ['w', -1, 1], { floor: 'cobblestone', fill: 'bricks', foot: 'stone_bricks' });
    bbPave(BBM.square.x1, -1, x0 - 1, 1, (x, z) => cobble(x, z));
    for (let x = x0 + 2; x <= x0 + 6; x++) q(x, Y, z0 + 1, B(x % 2 ? 'lit_furnace' : 'furnace'));
    rect(x0 + 8, z0 + 2, x0 + 10, z0 + 4, (x, z) => { const c = x === x0 + 9 && z === z0 + 3; q(x, Y - 1, z, c ? B('lava') : B('cobblestone')); if (!c) q(x, Y, z, B('stone_bricks')); });
    glowAt(x0 + 9.5, Y + 0.6, z0 + 3.5, TFIRE, 14, 1.8);
    for (const [x, z] of [[x0 + 4, z0 + 5], [x0 + 6, z0 + 7]]) { q(x, Y, z, B('iron_block')); }
    q(x1 - 1, Y, z1 - 1, B('crafting_table')); q(x1 - 2, Y, z1 - 1, B('chest')); q(x1 - 1, Y, z0 + 1, B('chest'));
    for (const x of [x0 + 3, x0 + 5]) glowAt(x + .5, Y + 1, z0 + 2, TFIRE, 10, 1.2);
    lantern(x0, Y + 3, z0, 1); lantern(x0, Y + 3, z1, 1);
    // stalls south of it
    for (const sx of [24, 30]) { for (let x = sx; x <= sx + 3; x++) { q(x, Y, 8, B('spruce_planks')); q(x, Y + 1, 8, B(['cake_stand', 'crate_yellow', 'crate_red', 'crate_green'][(x + sx) % 4])); } q(sx, Y, 9, B('dark_oak_log')); q(sx + 3, Y, 9, B('dark_oak_log')); lantern(sx, Y + 1, 9, 0.8); keepOff(sx - 1, 7, sx + 4, 10); }
  }

  function cottages() {
    bbPave(-2, BBM.square.z1 + 1, 2, 34, (x, z) => cobble(x, z));
    bbPave(-30, 15, 30, 16, (x, z) => cobble(x, z));
    for (const [x0, z0] of [[-28, 18], [-14, 18], [8, 18], [20, 18]]) { const x1 = x0 + 8, z1 = z0 + 7;
      room(x0, z0, x1, z1, ['n', x0 + 3, x0 + 4], { fill: hash(x0, 1, z0) < 0.5 ? 'white_plaster' : 'peach_plaster', every: 4 });
      q(x0 + 1, Y, z1 - 1, B('hot_wool')); q(x0 + 2, Y, z1 - 1, B('hot_wool')); q(x0 + 1, Y, z1 - 2, B('cream_wool'));   // a bed
      q(x1 - 1, Y, z1 - 1, B('chest')); q(x1 - 1, Y, z0 + 1, B('bookshelf')); q(x1 - 2, Y, z0 + 1, B('crafting_table'));
      table(x0 + 4, z0 + 4, 'x', 'walnut'); chair(x0 + 4, z0 + 3, 'n', 'deck');
      glowAt(x0 + 4.5, Y + 2, z0 + 3.5, TWARM, 8, 0.9);
      for (let x = x0; x <= x1; x++) if (x < x0 + 3 || x > x0 + 4) pot(x, z0 - 1, 'white_planter', ['pink_tulip', 'rose_bush', 'hydrangea', 'allium'][(x + 40) % 4]);   // flower boxes along the front
      tree(x0 + 4, z1 + 6, 5, 3.4, ['cherry', 'wisteria', 'lime', 'amber'][(x0 + 40) % 4]);
    }
  }

  // mountains and woods all round: the town sits in a valley
  function valley() {
    const CL = B('cliff'), MC = B('mossy_cliff');
    for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
      const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 7) - 0.5) * 12, h = Math.round(clamp((r - 60) * 0.9, 0, 28) + (r > 60 ? (fbm(x * 0.12, z * 0.12, 9) - 0.5) * 6 : 0));
      if (h <= 0) continue;
      for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, hash(x >> 1, y >> 1, z >> 1) < 0.22 ? MC : CL);
      q(x, Y - 1 + h, z, h > 18 ? B('snow_block') : GRASS);
    }
    for (let i = 0; i < 90; i++) { const a = hash(i, 3, 7) * TAU, d = 46 + hash(i, 5, 1) * 14, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d), k = hash(i, 9, 9);
      if (z < -12 && Math.abs(x) < 46) continue;   // not in front of the castle
      if (k < 0.5) pine(x, z, 7 + (hash(i, 2, 2) * 6 | 0)); else tree(x, z, 5, 3.2 + hash(i, 4, 4), ['cherry', 'lime', 'wisteria', 'maple', 'amber'][(k * 50 | 0) % 5]); }
  }


  valley(); castle(); marketSquare(); tavern(); forge(); cottages();
  for (const [x, z] of [[-20, 12], [20, 12], [-20, -12], [20, -12]]) { tree(x, z, 5, 3, 'cherry'); }
  bbShop({});   // the shop front in its first look: timber and plaster, warm lanterns, purple and yellow banners
};
