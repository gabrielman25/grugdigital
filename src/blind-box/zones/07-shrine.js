/* TOWN 7: BLOSSOM SHRINE (src/blind-box/zones/07-shrine.js). An invented blossom garden town in a ring of pink-wooded hills:
   cherry and wisteria everywhere, petals on the paths, red lacquered gates over the ways out, koi ponds with stepping
   stones east and west, tea houses where townsfolk sit, stone lanterns glowing, a stream with an arched red bridge to the
   north, and a great five-tiered tower beyond it (tall things stand north). Daylight. */
BB_ZONES.shrine = function () {
  const SQ = BBM.square, PINK = [1, 0.62, 0.78], WARM = [1, 0.74, 0.42], RED = B('bb_orange'), DRED = B('red_terracotta');
  const petals = (x, z) => { const h = hash(x, 11, z); return h < 0.05 ? B('rose_paving') : h < 0.09 ? B('blush_plaster') : null; };
  // a stone lantern: a stout post, a lit box, a slab cap
  const stoneLantern = (x, z, k) => { q(x, Y, z, B('polished_andesite')); q(x, Y + 1, z, B('stone_bricks')); q(x, Y + 2, z, B('warm_lamp')); sl(x, Y + 3, z, 'stone'); glowAt(x + .5, Y + 2.5, z + .5, WARM, 9, k || 1); keepOff(x, z, x, z); };
  // a red gate over a path: two posts, a long top beam with turned-up ends, a tie beam under it
  const gate = (cx, cz, axis, half) => { const along = (i, y, id) => axis === 'x' ? q(cx + i, Y + y, cz, id) : q(cx, Y + y, cz + i, id);
    for (const s of [-half, half]) for (let y = 0; y < 4; y++) along(s, y, RED);
    for (let i = -half - 1; i <= half + 1; i++) along(i, 4, DRED); for (let i = -half; i <= half; i++) along(i, 3, i === 0 ? B('sg_yellow') : RED);
    for (const s of [-half - 1, half + 1]) along(s, 5, DRED);
    for (const s of [-half, half]) { const x = axis === 'x' ? cx + s : cx, z = axis === 'x' ? cz : cz + s; keepOff(x, z, x, z); } };
  const pond = (x0, z0, x1, z1) => {   // a koi pond: water two deep, a stone rim, stepping stones across, koi under the surface
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, rx = (x1 - x0) / 2, rz = (z1 - z0) / 2;
    rect(x0 - 1, z0 - 1, x1 + 1, z1 + 1, (x, z) => { const d = Math.hypot((x - cx) / rx, (z - cz) / rz) + (hash(x, 3, z) - .5) * 0.18;
      if (d > 1.12) return; if (d > 0.95) { pave(x, z, B('polished_andesite')); return; }
      q(x, Y - 1, z, WATER); q(x, Y - 2, z, WATER); q(x, Y - 3, z, B('gravel')); keepOff(x, z, x, z);
      const k = hash(x, 5, z); if (k < 0.05) q(x, Y - 2, z, B(k < 0.025 ? 'bb_orange' : 'white_wool'));   // koi
      for (let y = Y; y < Y + 3; y++) q(x, y, z, 0); });
    for (let i = 0; i <= 6; i++) { const t = i / 6, x = Math.round(lerp(x0 + 1, x1 - 1, t)), z = Math.round(cz + Math.sin(t * PI * 2) * rz * 0.35); q(x, Y - 1, z, B('polished_andesite')); }
    glowAt(cx + .5, Y - 0.5, cz + .5, [1, 0.55, 0.3], 10, 0.5);
  };
  const teaHouse = (x0, z0, x1, z1, door) => {
    room(x0, z0, x1, z1, door, { floor: 'herringbone', fill: 'rose_plaster', foot: 'polished_andesite', every: 3 });
    const [ds, da, db] = door, inDoor = (x, z) => ((ds === 'e' && x === x1) || (ds === 'w' && x === x0)) && z >= da && z <= db;
    for (let x = x0; x <= x1; x++) for (const z of [z0, z1]) q(x, Y + 2, z, (x - x0) % 3 ? DRED : B('dark_oak_log'));
    for (let z = z0; z <= z1; z++) for (const x of [x0, x1]) if (!inDoor(x, z)) q(x, Y + 2, z, (z - z0) % 3 ? DRED : B('dark_oak_log'));
    const tx = Math.round((x0 + x1) / 2) - 1; for (const tz of [z0 + 2, z1 - 2]) { table(tx, tz, 'x', 'walnut'); chair(tx, tz - 1, 'n', 'rosewool'); chair(tx + 1, tz - 1, 'n', 'rosewool'); chair(tx, tz + 1, 's', 'rosewool'); chair(tx + 1, tz + 1, 's', 'rosewool'); }
    for (const [x, z] of [[x0 + 1, z0 + 1], [x1 - 1, z0 + 1], [x0 + 1, z1 - 1], [x1 - 1, z1 - 1]]) pot(x, z, 'white_planter', ['pink_tulip', 'white_hydrangea', 'allium', 'rose_bush'][((x + z) % 4 + 4) % 4]);
    glowAt((x0 + x1) / 2 + .5, Y + 2.5, (z0 + z1) / 2 + .5, WARM, 10, 0.9);
  };

  // ---- hills all round, wooded in pink and white, snow on the highest
  for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
    const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 17) - 0.5) * 12, h = Math.round(clamp((r - 58) * 0.85, 0, 26) + (r > 58 ? (fbm(x * 0.12, z * 0.12, 19) - 0.5) * 6 : 0));
    if (h <= 0) continue;
    for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, hash(x >> 1, y >> 1, z >> 1) < 0.25 ? B('mossy_cliff') : B('cliff'));
    q(x, Y - 1 + h, z, h > 19 ? B('snow_block') : GRASS);
  }
  for (let i = 0; i < 110; i++) { const a = hash(i, 13, 7) * TAU, d = 44 + hash(i, 15, 1) * 16, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d), k = hash(i, 19, 9);
    if (z < -14 && Math.abs(x) < 22) continue;   // the tower's view
    tree(x, z, 5 + (k * 3 | 0), 3.2 + hash(i, 4, 14) * 1.4, k < 0.55 ? 'cherry' : k < 0.8 ? 'wisteria' : 'lime'); }

  // ---- petals on the grass everywhere
  for (let z = -45; z <= 45; z++) for (let x = -45; x <= 45; x++) { if (getV(x, Y - 1, z) !== GRASS) continue; const h = fbm(x * 0.15, z * 0.15, 23); if (h > 0.62) q(x, Y - 1, z, B(hash(x, 9, z) < 0.5 ? 'rose_paving' : 'blush_plaster')); }

  // ---- the square: cream paving, a rose-marble ring round the middle, petals blown across it
  bbPave(SQ.x0, SQ.z0, SQ.x1, SQ.z1, (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z - 2)); return r <= 2 ? B('rose_marble') : r === 5 || r === 11 ? B('rose_paving') : petals(x, z) || ((x + z) & 1 ? B('cream_paving') : B('cream_tile')); });
  // the paths out: west, east and south, each under a red gate
  bbPave(SQ.x1 + 1, -2, 40, 2, (x, z) => petals(x, z) || B(Math.abs(z) === 2 ? 'polished_andesite' : 'cream_paving'));
  bbPave(-40, -2, SQ.x0 - 1, 2, (x, z) => petals(x, z) || B(Math.abs(z) === 2 ? 'polished_andesite' : 'cream_paving'));
  bbPave(-2, SQ.z1 + 1, 2, 40, (x, z) => petals(x, z) || B(Math.abs(x) === 2 ? 'polished_andesite' : 'cream_paving'));
  gate(20, 0, 'z', 3); gate(-20, 0, 'z', 3); gate(0, 18, 'x', 3);
  // the centrepiece: a little blossom tree on a round marble bed with a lantern each side
  rect(-1, 8, 1, 10, (x, z) => { q(x, Y, z, B('rose_marble')); }); q(0, Y + 1, 9, B('moss')); tree(0, 9, 2, 1.7, 'cherry', Y + 1); keepOff(-2, 7, 2, 11);
  // the square's edges: lanterns, blossom trees, planters, stalls of goods under pink awnings (cloth on posts: no roof)
  for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-8, 12], [8, 12]]) stoneLantern(x, z, 1.1);
  for (const [x, z] of [[-11, 12], [11, 12]]) pot(x, z, 'pink_planter', 'rose_bush');
  for (const sx of [-16, 16]) for (const z0 of [-6, 4]) { for (let z = z0; z <= z0 + 3; z++) { q(sx, Y, z, B('walnut')); q(sx, Y + 1, z, B(['cake_stand', 'crate_red', 'crate_purple', 'cake_stand', 'pink_planter'][(z * 3 + sx + 50) % 5])); }
    const ox = sx + Math.sign(sx); for (const z of [z0, z0 + 3]) { q(ox, Y, z, RED); q(ox, Y + 1, z, RED); q(ox, Y + 2, z, RED); } for (let z = z0; z <= z0 + 3; z++) q(ox, Y + 3, z, B(z & 1 ? 'sg_pink' : 'sg_white'));
    glowAt(ox + .5, Y + 2.5, z0 + 2, PINK, 8, 0.8); keepOff(sx - 1, z0, ox, z0 + 3); }

  // ---- west: a tea house and a koi pond; east: a koi pond and a tea house
  teaHouse(-36, -12, -24, -5, ['e', -10, -8]); teaHouse(24, 5, 36, 12, ['w', 7, 9]);
  pond(-36, 5, -24, 13); pond(24, -13, 36, -5);
  for (const [x, z] of [[-22, -12], [-22, 12], [22, -13], [22, 13], [-38, -3], [38, 3]]) stoneLantern(x, z);
  for (const [x, z, k] of [[-28, 18, 'cherry'], [-18, 22, 'wisteria'], [18, 22, 'cherry'], [28, 18, 'wisteria'], [-30, -17, 'wisteria'], [30, 19, 'cherry'], [-12, 25, 'cherry'], [12, 25, 'cherry'], [-41, 10, 'cherry'], [41, -8, 'cherry']]) tree(x, z, 5, 3.4, k);
  // south: a garden of flower beds along the path, lanterns and benches facing it
  for (const s of [-1, 1]) { for (let z = 22; z <= 36; z += 7) { rect(s < 0 ? -10 : 5, z, s < 0 ? -5 : 10, z + 4, (x, zz) => { q(x, Y - 1, zz, GRASS); q(x, Y, zz, B(['pink_tulip', 'allium', 'white_tulip', 'rose_bush', 'hydrangea'][(x * 7 + zz * 3 + 99) % 5])); keepOff(x, zz, x, zz); }); stoneLantern(s * 4, z + 2, 0.8); }
    bench(s * 3, 29, s * 3, 30, s < 0 ? 'e' : 'w', 'walnut'); }

  // ---- north: a stream with an arched red bridge, then the tower's courtyard and the tower
  for (let x = -60; x <= 60; x++) { const zc = -19 + Math.round(Math.sin(x * 0.12) * 1.5); for (let z = zc - 1; z <= zc + 1; z++) { q(x, Y - 1, z, WATER); q(x, Y - 2, z, WATER); q(x, Y - 3, z, B('gravel')); for (let y = Y; y < Y + 3; y++) q(x, y, z, 0); keepOff(x, z, x, z); }
    if (hash(x, 1, 1) < 0.12) q(x, Y - 1, zc + 2, B('moss')); }
  for (let z = -24; z <= -14; z++) { const k = Math.abs(z + 19), y = Y + (k <= 1 ? 1 : k <= 3 ? 0 : -1); for (let x = -2; x <= 2; x++) { if (y >= Y) { q(x, y - 1, z, B('walnut')); sl(x, y, z, 'deck'); } else pave(x, z, B('cream_paving')); }
    for (const x of [-3, 3]) { q(x, Math.max(Y, y), z, RED); if (z % 2 === 0) q(x, Math.max(Y, y) + 1, z, RED); } }
  bbPave(-14, -48, 14, -25, (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z + 37)); return r % 4 === 0 ? B('rose_paving') : B('cream_tile'); });
  gate(0, -26, 'x', 4);
  for (const [x, z] of [[-10, -29], [10, -29], [-12, -45], [12, -45]]) stoneLantern(x, z, 1.2);
  for (const [x, z] of [[-19, -30], [19, -30], [-19, -44], [19, -44]]) tree(x, z, 6, 4, 'cherry');
  // the five-tiered tower: lacquered posts at the corners, rose plaster, a deep dark eave at every tier, a golden spire
  { const cx = 0, cz = -38; let y = Y, r = 7;
    for (let t = 0; t < 5; t++) { const h = t ? 3 : 4;
      for (let x = cx - r; x <= cx + r; x++) for (let z = cz - r; z <= cz + r; z++) { const e = x === cx - r || x === cx + r || z === cz - r || z === cz + r, corner = (x === cx - r || x === cx + r) && (z === cz - r || z === cz + r);
        for (let k = 0; k < h; k++) q(x, y + k, z, !e ? B('walnut') : corner || ((x - cx) % 3 === 0 && (z === cz - r || z === cz + r)) || ((z - cz) % 3 === 0 && (x === cx - r || x === cx + r)) ? RED : k === h - 1 ? DRED : B('rose_plaster')); }
      y += h; for (let x = cx - r - 2; x <= cx + r + 2; x++) for (let z = cz - r - 2; z <= cz + r + 2; z++) { const e = Math.max(Math.abs(x - cx), Math.abs(z - cz)); if (e >= r - 1) sl(x, y, z, 'charcoal'); else q(x, y, z, B('charcoal')); }
      for (const [x, z] of [[cx - r - 2, cz - r - 2], [cx + r + 2, cz - r - 2], [cx - r - 2, cz + r + 2], [cx + r + 2, cz + r + 2]]) { q(x, y + 1, z, B('pink_lamp')); glowAt(x + .5, y + 1.5, z + .5, PINK, 10, 1); }
      for (const dx of [-2, 0, 2]) q(cx + dx, y - 2, cz + r, B('warm_lamp'));
      glowAt(cx + .5, y - 1.5, cz + r + 1, WARM, 11, 1); y += 1; r -= 1; }
    for (let k = 0; k < 5; k++) q(cx, y + k, cz, B('gold_block')); sl(cx, y + 5, cz, 'gold'); glowAt(cx + .5, y + 4, cz + .5, [1, 0.85, 0.4], 14, 1.2);
    for (let x = -3; x <= 3; x++) for (let k = 0; k < 3; k++) q(cx + x, Y + k, cz + 7, Math.abs(x) <= 1 ? 0 : RED);   // the door
    keepOff(cx - 9, cz - 9, cx + 9, cz + 9); }

  // ---- the shop front: rose plaster between red lacquered posts, pink lamps, a walnut counter with a rose-marble top
  bbShop({ post: x => (x + 13) % 3 === 0, wall: (x, y) => (x + 13) % 3 === 0 ? RED : y === 2 ? DRED : y === 0 ? B('polished_andesite') : B('rose_plaster'),
    lamp: 'pink_lamp', light: PINK, counter: B('walnut'), top: 'rosemarble', banners: ['sg_pink', 'sg_white'] });
};
