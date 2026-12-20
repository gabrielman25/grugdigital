/* TOWN 3: DESERT BAZAAR (src/blind-box/zones/03-bazaar.js). A spice market in an oasis city at sunset. The square is
   sandstone with woven rugs laid on it; stalls with striped awnings line its sides; an oasis pool in the south of it. North:
   the palace (sandstone walls, a gate, minarets, golden and teal domes). West: the caravan yard (crates, sacks, braziers,
   low tents). East: the spice rows (crates of colour, lanterns on strings). South: palms round the oasis lake. Dunes all
   round, cacti on them. Sunset. */
BB_ZONES.bazaar = function () {
  const SQ = BBM.square, SAND = B('sand'), SS = B('sandstone'), CUT = B('cut_sandstone'), CHI = B('chiseled_sandstone'), GOLD = [1, 0.72, 0.35];
  const RUGS = [['hot_wool', 'butter_wool', 'ink_wool'], ['sky_wool', 'cream_wool', 'sg_orange'], ['rose_wool', 'butter_wool', 'peach_wool'], ['green_wool2', 'cream_wool', 'hot_wool']];
  const stone = (x, y, z) => { const h = hash(x, y * 3 + 5, z); return h < 0.1 ? CHI : h < 0.5 ? CUT : SS; };
  // a palm: a leaning trunk and drooping fronds
  function palm(x, z, h, y0) {
    const y = y0 || Y, dx = hash(x, 1, z) < 0.5 ? 1 : -1; let X = x;
    q(x, y - 1, z, B('dirt'));
    for (let i = 0; i < h; i++) { if (i === Math.floor(h * 0.6)) X += dx; q(X, y + i, z, B('jungle_log')); }
    const T = y + h, L = B('lime_leaves');
    q(X, T, z, L); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) for (let k = 1; k <= 3; k++) { const drop = k === 3 ? 1 : 0; if (a && b && k === 3) continue; q(X + a * k, T - drop, z + b * k, L); }
    keepOff(x - 1, z - 1, x + 1, z + 1);
  }
  const rug = (x0, z0, x1, z1, k) => { const R = RUGS[k % RUGS.length]; rect(x0, z0, x1, z1, (x, z) => { const e = x === x0 || x === x1 || z === z0 || z === z1, m = Math.abs((x - (x0 + x1) / 2)) + Math.abs(z - (z0 + z1) / 2); pave(x, z, B(e ? R[2] : m % 3 === 0 ? R[1] : R[0])); }); };
  const brazier = (x, z) => { q(x, Y, z, CHI); q(x, Y + 1, z, B('fire')); glowAt(x + .5, Y + 1.6, z + .5, TFIRE, 11, 1.3); keepOff(x, z, x, z); };
  const jar = (x, z) => pot(x, z, hash(x, 9, z) < 0.5 ? 'pink_planter' : 'white_planter', ['dead_bush', 'cactus', 'fern', 'allium'][((x * 3 + z) % 4 + 4) % 4]);
  // a stall: a counter of goods under a striped cloth awning on two poles (the awning one block wide, over the counter)
  function stall(x0, z0, len, axis, k) {
    const cols = [['sg_orange', 'sg_white'], ['sg_teal', 'sg_white'], ['sg_pink', 'sg_yellow'], ['sg_purple', 'sg_yellow']][k % 4];
    for (let i = 0; i < len; i++) { const x = axis === 'z' ? x0 : x0 + i, z = axis === 'z' ? z0 + i : z0;
      q(x, Y, z, B('acacia_planks')); q(x, Y + 1, z, B(['crate_red', 'crate_yellow', 'crate_orange', 'cake_stand', 'crate_green', 'crate_purple'][(i + k * 2) % 6])); q(x, Y + 2, z, B(cols[i % 2])); }
    for (const i of [0, len - 1]) { const x = axis === 'z' ? x0 : x0 + i, z = axis === 'z' ? z0 + i : z0; q(x, Y + 1, z, B('acacia_log')); }
    const mx = axis === 'z' ? x0 : x0 + len / 2, mz = axis === 'z' ? z0 + len / 2 : z0; glowAt(mx + .5, Y + 1.6, mz + .5, TWARM, 7, 0.9);
    keepOff(axis === 'z' ? x0 - 1 : x0, axis === 'z' ? z0 : z0 - 1, axis === 'z' ? x0 + 1 : x0 + len - 1, axis === 'z' ? z0 + len - 1 : z0 + 1);
  }

  function dunes() {   // the desert: sand everywhere, dunes rising all round, cacti
    for (let z = -84; z < 84; z++) for (let x = -84; x < 84; x++) {
      q(x, Y - 1, z, SAND);
      const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.04, z * 0.04, 41) - 0.5) * 16, h = Math.round(clamp((r - 54) * 0.6, 0, 20) + (r > 54 ? Math.sin(x * 0.12 + fbm(x * 0.05, z * 0.05, 43) * 6) * 2.5 : 0));
      if (h <= 0) continue;
      for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, y < Y - 1 + h - 2 && hash(x >> 2, y, z >> 2) < 0.4 ? B('red_sandstone') : y < Y - 1 + h - 2 ? SS : SAND);
      if (hash(x, 21, z) < 0.01 && h < 16) for (let i = 0; i < 3; i++) q(x, Y - 1 + h + i, z, B('cactus'));
    }
    for (let i = 0; i < 50; i++) { const a = hash(i, 7, 1) * TAU, d = 34 + hash(i, 7, 2) * 18, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d); if (z < -14 && Math.abs(x) < 34) continue;
      const k = hash(i, 7, 3); if (k < 0.45) palm(x, z, 6 + (k * 8 | 0)); else if (k < 0.75) for (let j = 0; j < 2 + (k * 3 | 0); j++) q(x, Y + j, z, B('cactus')); else q(x, Y, z, B('dead_bush')); }
  }

  function square() {
    bbPave(SQ.x0, SQ.z0, SQ.x1, SQ.z1, (x, z) => { const dx = Math.abs(x); if (dx === 14 || z === SQ.z0 || z === SQ.z1) return CHI; return (x + z * 2) % 5 === 0 ? B('cut_red_sandstone') : (x + z) % 2 ? B('sand_paving') : CUT; });
    // rugs on the floor (flat: you walk over them)
    rug(-12, -5, -6, -2, 0); rug(6, -5, 12, -2, 1); rug(-12, 2, -6, 6, 2); rug(6, 2, 12, 6, 3);
    // stalls down both sides with striped awnings
    for (const [sx, k0] of [[-16, 0], [16, 2]]) { stall(sx, -9, 6, 'z', k0); stall(sx, 3, 7, 'z', k0 + 1); }
    // the oasis pool: a sandstone rim, water, a little palm beside it
    for (let x = -2; x <= 2; x++) for (let z = 7; z <= 10; z++) { const r = Math.hypot(x, (z - 8.5) * 1.25); if (r > 2.6) continue; if (r > 1.7) q(x, Y, z, CHI); else { q(x, Y - 1, z, WATER); q(x, Y - 2, z, B('sky_plaster')); } }
    glowAt(0.5, Y, 8.5, [0.5, 0.85, 1], 6, 0.7); keepOff(-3, 6, 3, 10);
    for (const [x, z] of [[-17, 13], [17, 13], [-17, -11], [17, -11]]) palm(x, z, 7);
    for (const [x, z] of [[-14, 12], [14, 12], [-9, 12], [9, 12]]) brazier(x, z);
    for (const [x, z] of [[-17, -1], [17, -1]]) jar(x, z + (x < 0 ? -2 : 2));
  }

  function palace() {   // north: the palace behind its wall
    const Z0 = -15, H = 4;
    bbPave(-40, SQ.z0 - 2, 40, SQ.z0 - 1, (x, z) => CUT);
    for (let x = -36; x <= 36; x++) for (let z = Z0 - 1; z <= Z0; z++) { if (Math.abs(x) <= 2) { q(x, Y + 3, z, CHI); q(x, Y + 4, z, CHI); continue; }   // the gate
      for (let y = 0; y < H; y++) q(x, Y + y, z, stone(x, y, z)); if (z === Z0 && x % 2 === 0) q(x, Y + H, z, CHI); }
    for (const x of [-3, 3]) { for (let y = 0; y < 6; y++) q(x, Y + y, Z0, CHI); q(x, Y + 6, Z0, B('gold_block')); glowAt(x + .5, Y + 6.5, Z0 + .5, GOLD, 10, 1.2); }
    for (const x of [-12, -24, 12, 24]) { q(x, Y + 2, Z0 + 1, B('butter_lamp')); glowAt(x + .5, Y + 2.5, Z0 + 1.5, TWARM, 9, 1); for (let y = 0; y < 3; y++) q(x + 2, Y + y + 1, Z0 + 1, B(x < 0 ? 'sg_teal' : 'sg_orange')); }
    // the courtyard and the palace
    bbPave(-30, -44, 30, Z0 - 2, (x, z) => (x + z) % 4 ? CUT : B('cut_red_sandstone'));
    for (let z = -26; z <= Z0 - 2; z++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) === 2) { q(x, Y - 1, z, B('sky_plaster')); } else { q(x, Y - 1, z, WATER); q(x, Y - 2, z, B('sky_plaster')); } }   // a long pool to the doors
    for (let z = -26; z <= Z0 - 3; z += 3) for (const x of [-5, 5]) palm(x, z, 5);
    const P0 = -42, P1 = -27;
    for (let x = -18; x <= 18; x++) for (let z = P0; z <= P1; z++) { const e = Math.abs(x) === 18 || z === P0 || z === P1; for (let y = 0; y < (e ? 10 : 9); y++) q(x, Y + y, z, stone(x, y, z)); if (e && z === P1 && y_arch(x)) for (let y = 0; y < 5; y++) q(x, Y + y, z, B('ink_wool')); }
    function y_arch(x) { return Math.abs(x) <= 2 || (Math.abs(x) >= 8 && Math.abs(x) <= 9); }
    for (let x = -17; x <= 17; x += 2) q(x, Y + 10, P1, CHI);
    for (const [x, y] of [[-12, 5], [-5, 6], [5, 6], [12, 5]]) { q(x, Y + y, P1, B('sg_yellow')); glowAt(x + .5, Y + y, P1 + 1, GOLD, 9, 1.1); }
    const dome = (cx, cy, cz, r, key) => { for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) for (let y = 0; y <= r * 1.2; y++) { const d = Math.sqrt(x * x + z * z + (y / 1.2) ** 2); if (d <= r && d > r - 1.5) q(cx + x, cy + y, cz + z, B(key)); } q(cx, cy + Math.round(r * 1.2) + 1, cz, B('gold_block')); q(cx, cy + Math.round(r * 1.2) + 2, cz, B('gold_block')); };
    dome(0, Y + 9, -35, 7, 'gold_block'); dome(-13, Y + 9, -35, 4, 'bb_teal'); dome(13, Y + 9, -35, 4, 'bb_teal');
    glowAt(0.5, Y + 12, -26, GOLD, 16, 1.2);
    const minaret = (x, z, h) => { for (let y = 0; y < h; y++) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (Math.abs(a) + Math.abs(b) < 2 || y < 3) q(x + a, Y + y, z + b, (y % 5 === 4) ? CHI : CUT);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) q(x + a, Y + h, z + b, B('bb_teal')); q(x, Y + h + 1, z, B('bb_teal')); q(x, Y + h + 2, z, B('gold_block'));
      q(x, Y + h - 2, z + 1, B('butter_lamp')); glowAt(x + .5, Y + h - 1.5, z + 2, TWARM, 10, 1.2); keepOff(x - 1, z - 1, x + 1, z + 1); };
    minaret(-24, -30, 18); minaret(24, -30, 18); minaret(-30, -16, 12); minaret(30, -16, 12);
  }

  function caravan() {   // west: the caravan yard: crates, sacks, braziers, low tents (walls of cloth, open tops)
    const x0 = -44, x1 = -21, z0 = -10, z1 = 10;
    bbPave(x1 + 1, -1, SQ.x0 - 1, 1, (x, z) => CUT);
    bbPave(x0, z0, x1, z1, (x, z) => hash(x, 3, z) < 0.6 ? SAND : B('sand_paving'));
    for (let x = x0; x <= x1; x++) for (const z of [z0, z1]) { q(x, Y, z, SS); if (x % 3 === 0) q(x, Y + 1, z, CUT); }
    for (let z = z0; z <= z1; z++) { q(x0, Y, z, SS); if (z % 3 === 0) q(x0, Y + 1, z, CUT); }
    // tents: three sides of striped cloth two high, a rug inside
    for (const [tx, tz, k] of [[x0 + 3, z0 + 2, 0], [x0 + 3, 3, 2], [x0 + 12, z0 + 2, 1]]) { rug(tx + 1, tz + 1, tx + 5, tz + 4, k);
      for (let x = tx; x <= tx + 6; x++) for (let z = tz; z <= tz + 5; z++) { const e = x === tx || z === tz || z === tz + 5; if (!e) continue; for (let y = 0; y < 2; y++) q(x, Y + y, z, B((x + z + y) % 2 ? 'sg_white' : ['sg_orange', 'sg_teal', 'sg_pink'][k])); }
      glowAt(tx + 3.5, Y + 1.5, tz + 2.5, TWARM, 8, 0.9); }
    for (let i = 0; i < 14; i++) { const x = x0 + 13 + (hash(i, 1, 4) * 8 | 0), z = 2 + (hash(i, 2, 4) * 7 | 0); q(x, Y, z, B(['crate_orange', 'crate_yellow', 'crate_red', 'cake_stand'][i % 4])); if (i % 3 === 0) q(x, Y + 1, z, B('crate_orange')); }
    brazier(x1 - 3, -5); brazier(x1 - 3, 5); brazier(x0 + 10, 0);
    for (const z of [z0 - 3, z1 + 3]) for (let x = x0; x <= x1; x += 6) palm(x, z, 6 + (x & 3));
  }

  function spices() {   // east: rows of colourful crates under strings of lanterns
    const x0 = 21, x1 = 44, z0 = -10, z1 = 10;
    bbPave(SQ.x1 + 1, -1, x0 - 1, 1, (x, z) => CUT);
    bbPave(x0, z0, x1, z1, (x, z) => (x + z) % 2 ? B('sand_paving') : CUT);
    const SP = ['crate_red', 'crate_orange', 'crate_yellow', 'crate_green', 'crate_purple', 'cake_stand'];
    for (const z of [-7, -4, 4, 7]) for (let x = x0 + 2; x <= x1 - 2; x++) { if (x % 7 === 0) continue; q(x, Y, z, B(SP[(x + z + 40) % 6])); }
    for (const z of [-5.5, 5.5]) for (let x = x0 + 2; x <= x1 - 2; x += 3) glowAt(x + .5, Y + 2.6, z + .5, (x % 2) ? TWARM : GOLD, 6, 0.8);
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { for (let y = 0; y < 3; y++) q(x, Y + y, z, B('acacia_log')); q(x, Y + 3, z, B('butter_lamp')); glowAt(x + .5, Y + 3.5, z + .5, TWARM, 10, 1); }
    for (let x = x0; x <= x1; x++) for (const z of [z0, z1]) if (x !== x0 && x !== x1) q(x, Y + 2, z, B((x % 3) ? 'sg_yellow' : 'sg_orange'));   // bunting
    for (const [x, z] of [[x0 + 5, 0], [x0 + 14, 0]]) brazier(x, z);
    for (const z of [z0 - 3, z1 + 3]) for (let x = x0; x <= x1; x += 6) palm(x, z, 6 + (x & 3));
    keepOff(x0, z0, x1, z1);
  }

  function oasis() {   // south: the oasis lake ringed with palms and reeds
    bbPave(-2, SQ.z1 + 1, 2, 22, (x, z) => CUT);
    const cx = 0, cz = 34;
    for (let x = cx - 22; x <= cx + 22; x++) for (let z = cz - 10; z <= cz + 12; z++) { const d = Math.hypot((x - cx) / 20, (z - cz) / 10) + (fbm(x * 0.2, z * 0.2, 3) - 0.5) * 0.25; if (d > 1.2) continue;
      if (d > 1) { if (hash(x, 5, z) < 0.25) q(x, Y, z, B('sugar_cane')); else if (hash(x, 6, z) < 0.3) q(x, Y - 1, z, GRASS); continue; }
      q(x, Y - 1, z, WATER); q(x, Y - 2, z, SAND); }
    for (let a = 0; a < 14; a++) { const x = Math.round(cx + Math.cos(a / 14 * TAU) * 23), z = Math.round(cz + Math.sin(a / 14 * TAU) * 12.5); palm(x, z, 6 + (a % 4)); }
    for (let x = -1; x <= 1; x++) for (let z = 23; z <= 27; z++) q(x, Y - 1, z, B('acacia_planks'));   // a jetty
    for (const [x, z] of [[-6, 20], [6, 20]]) lampPost(x, z, 'butter', ['chiseled_sandstone', 'acacia_log', 'butter']);
    for (let i = 0; i < 10; i++) glowAt(cx - 16 + hash(i, 3, 3) * 32, Y - 0.3, cz - 6 + hash(i, 4, 4) * 12, [1, 0.7, 0.4], 6, 0.6);
    keepOff(cx - 23, cz - 11, cx + 23, cz + 13);
  }

  dunes(); palace(); square(); caravan(); spices(); oasis();
  bbShop({
    post: x => (x + 13) % 4 === 0,
    wall: (x, y) => (x + 13) % 4 === 0 ? CHI : y === 1 && (x + 13) % 2 ? B('bb_teal') : y === 2 ? CUT : SS,
    lamp: 'butter_lamp', light: [1, 0.75, 0.4], counter: CUT, top: 'butter', banners: ['sg_orange', 'sg_teal'],
  });
};
