/* TOWN 2: MUSHROOM GROVE (src/blind-box/zones/02-grove.js). A fairy market under the stars in a mossy hollow. The square
   is mossy stone with rings of stepping stones and glowing toadstools on its edges; the shop front is birch and moss with
   mint lamps. North: giant mushrooms, red and brown caps on pale stems, the tallest glowing teal, pink and violet.
   West: the toadstool tavern (a ring of low walls round a hollow stump, tables under small caps). East: the glow pond
   with stepping stones and lanterns. South: a fern meadow full of small mushrooms. Mossy cliffs all round crowned with more
   giant caps. Fireflies everywhere. Night. */
BB_ZONES.grove = function () {
  const SQ = BBM.square, TEAL = [0.35, 1, 0.85], PINK = [1, 0.45, 0.8], VIOLET = [0.7, 0.45, 1], FLY = [0.85, 1, 0.45];
  const GLOW = { sg_teal: TEAL, sg_pink: PINK, sg_purple: VIOLET };
  const mossy = (x, y, z) => { const h = hash(x, y * 7 + 3, z); return B(h < 0.3 ? 'mossy_stone_bricks' : h < 0.45 ? 'mossy_cobblestone' : h < 0.55 ? 'cracked_stone_bricks' : 'moss'); };
  // a mushroom: a stem h high, a domed cap of radius r in block `cap`. Self-lit caps (sg_*) light the ground under them;
  // red caps get white spots
  function shroom(x, z, h, r, cap, y0) {
    const y = y0 || Y, stem = B(r > 3 ? 'white_concrete' : 'birch_log'), C = B(cap), w = r > 5 ? 1 : 0, glow = GLOW[cap];
    for (let i = 0; i < h; i++) for (let a = 0; a <= w; a++) for (let b = 0; b <= w; b++) q(x + a, y + i, z + b, stem);
    if (r <= 1) { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) q(x + a, y + h, z + b, C); q(x, y + h + 1, z, cap === 'red_terracotta' ? B('white_concrete') : C); if (glow) glowAt(x + .5, y + h, z + .5, glow, 6, 0.9); keepOff(x - 1, z - 1, x + 1, z + 1); return; }   // a small toadstool: a flat cap
    const ry = Math.max(1, r * 0.5), cx = x + w * 0.5, cz = z + w * 0.5;
    for (let dy = 0; dy <= Math.ceil(ry); dy++) for (let dx = -r - 1; dx <= r + 1; dx++) for (let dz = -r - 1; dz <= r + 1; dz++) {
      const X = Math.round(cx + dx), Z = Math.round(cz + dz), f = Math.sqrt(dx * dx + dz * dz) / (r + 0.4), d = f + (dy / (ry + 0.6)) ** 2;
      if (d > 1) continue; if (f + ((dy + 1) / (ry + 0.6)) ** 2 <= 1 && dy < Math.ceil(ry)) continue;   // hollow inside
      q(X, y + h + dy, Z, cap === 'red_terracotta' && dy > 0 && hash(X, y + h + dy, Z) < 0.14 ? B('white_concrete') : C);
    }
    if (glow) { glowAt(cx + .5, y + h - 0.5, cz + .5, glow, Math.max(7, r * 2.6), r > 4 ? 1.6 : 1); if (r > 4) glowAt(cx + .5, y + h + ry + 1, cz + .5, glow, r * 2.5, 0.8); }
    keepOff(x - 1, z - 1, x + w + 1, z + w + 1);
  }
  const tiny = (x, z) => q(x, Y, z, B(hash(x, 41, z) < 0.5 ? 'red_mushroom' : 'brown_mushroom'));
  const glowCap = (x, z, key) => { q(x, Y, z, B('birch_log')); q(x, Y + 1, z, B(key)); glowAt(x + .5, Y + 1.2, z + .5, GLOW[key], 6, 0.9); keepOff(x, z, x, z); };
  const fireflies = (x0, z0, x1, z1, n, seed) => { for (let i = 0; i < n; i++) glowAt(x0 + hash(i, seed, 3) * (x1 - x0), Y + 1 + hash(i, seed, 7) * 4, z0 + hash(i, seed, 5) * (z1 - z0), FLY, 3.5, 0.55); };

  function hollow() {   // the ground: moss and grass; mossy cliffs all round with caps on them; woods between
    for (let z = -84; z < 84; z++) for (let x = -84; x < 84; x++) {
      const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 31) - 0.5) * 12, h = Math.round(clamp((r - 56) * 0.95, 0, 26) + (r > 56 ? (fbm(x * 0.13, z * 0.13, 33) - 0.5) * 6 : 0));
      if (h <= 0) { if (hash(x, 1, z) < 0.25) q(x, Y - 1, z, B('moss')); continue; }
      for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, hash(x >> 1, y >> 1, z >> 1) < 0.45 ? B('mossy_cliff') : B('cliff'));
      q(x, Y - 1 + h, z, B('moss'));
    }
    const CAPS = ['red_terracotta', 'sg_teal', 'coarse_dirt', 'sg_purple'];
    for (let i = 0; i < 26; i++) { const a = hash(i, 9, 1) * TAU, d = 62 + hash(i, 9, 2) * 8, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
      let top = Y; while (getV(x, top, z) && top < Y + 40) top++;
      shroom(x, z, 5 + (hash(i, 9, 3) * 6 | 0), 4 + (hash(i, 9, 4) * 3 | 0), CAPS[i % 4], top); }
    for (let i = 0; i < 60; i++) { const a = hash(i, 5, 1) * TAU, d = 40 + hash(i, 5, 2) * 14, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
      if (z < -12 && Math.abs(x) < 34) continue; const k = hash(i, 5, 3);
      if (k < 0.3) tree(x, z, 5, 3.4, 'wisteria'); else if (k < 0.55) pine(x, z, 8 + (hash(i, 5, 4) * 6 | 0)); else shroom(x, z, 4 + (k * 6 | 0), 3, k < 0.8 ? 'red_terracotta' : 'sg_pink'); }
  }

  function square() {
    bbPave(SQ.x0, SQ.z0, SQ.x1, SQ.z1, (x, z) => { const r = Math.round(Math.hypot(x, (z - 2) * 1.2));
      if (r % 8 === 0) return B('moss');
      const k = hash(x, 4, z); return k < 0.22 ? B('mossy_cobblestone') : k < 0.42 ? B('mossy_stone_bricks') : B('stone_bricks'); });
    // the centrepiece: a fairy ring of glowing toadstools round a violet cap
    for (let a = 0; a < 8; a++) { const x = Math.round(Math.cos(a / 8 * TAU) * 2), z = 9 + Math.round(Math.sin(a / 8 * TAU) * 1.4); if (z < 8 && Math.abs(x) < 2) continue; q(x, Y, z, B(a % 2 ? 'sg_teal' : 'sg_pink')); }
    q(0, Y, 9, B('moss')); q(0, Y + 1, 9, B('birch_log')); for (const [a, b] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) q(a, Y + 2, 9 + b, B('sg_purple')); q(0, Y + 3, 9, B('sg_purple'));
    glowAt(0.5, Y + 1.5, 9.5, VIOLET, 10, 1.4); keepOff(-3, 7, 3, 11);
    // glowing toadstools and small caps along the edges
    for (const sx of [-16, 16]) for (let z = -9; z <= 12; z += 3) { if (Math.abs(z) <= 2) continue; if ((z + 30) % 6 === 0) glowCap(sx, z, 'sg_teal'); else shroom(sx, z, 2, 1, (z + sx) % 2 ? 'red_terracotta' : 'coarse_dirt'); }
    for (const [x, z] of [[-15, 12], [15, 12], [-9, 12], [9, 12]]) glowCap(x, z, 'sg_pink');
    for (const [x, z] of [[-17, 13], [17, 13], [-17, -11], [17, -11]]) lampPost(x, z, 'mint', ['mossy_cobblestone', 'birch_log', 'deck']);
    fireflies(SQ.x0, -5, SQ.x1, SQ.z1, 22, 1);
  }

  function giants() {   // north: the great caps
    bbPave(-26, SQ.z0 - 3, 26, SQ.z0 - 1, (x, z) => hash(x, 6, z) < 0.4 ? B('moss') : B('mossy_cobblestone'));
    shroom(-1, -32, 18, 10, 'red_terracotta'); glowAt(0.5, Y + 15, -31.5, [1, 0.6, 0.4], 18, 1.2);
    shroom(-20, -25, 12, 7, 'sg_teal'); shroom(19, -26, 13, 7, 'sg_purple');
    shroom(-34, -40, 15, 8, 'coarse_dirt'); shroom(33, -42, 16, 8, 'red_terracotta');
    shroom(-12, -50, 20, 9, 'sg_pink'); shroom(13, -52, 17, 8, 'sg_teal');
    for (const [x, z, h, c] of [[-12, -18, 5, 'coarse_dirt'], [12, -18, 6, 'red_terracotta'], [-29, -18, 7, 'red_terracotta'], [29, -18, 6, 'coarse_dirt'], [-6, -21, 4, 'sg_teal'], [7, -22, 5, 'sg_pink']]) shroom(x, z, h, 3, c);
    for (const [x, z, k] of [[-15, -15, 'sg_teal'], [15, -15, 'sg_pink'], [-3, -16, 'sg_pink'], [3, -16, 'sg_teal']]) glowCap(x, z, k);
    fireflies(-40, -55, 40, -14, 40, 2);
  }

  function tavern() {   // west: a ring of mossy walls round a hollow stump, tables, glowing caps
    const cx = -31, cz = 0, R = 10;
    bbPave(-22, -1, SQ.x0 - 1, 1, (x, z) => B('mossy_cobblestone'));
    for (let x = cx - R; x <= cx + R; x++) for (let z = cz - R; z <= cz + R; z++) { const d = Math.hypot(x - cx, z - cz); if (d > R + 0.5) continue;
      pave(x, z, hash(x, 3, z) < 0.3 ? B('moss') : B('spruce_planks'));
      if (d > R - 0.5 && !(x > cx && Math.abs(z) <= 1)) { q(x, Y, z, mossy(x, 0, z)); q(x, Y + 1, z, mossy(x, 1, z)); if (hash(x, 5, z) < 0.5) q(x, Y + 2, z, B('moss')); } }
    for (let x = cx - 2; x <= cx + 2; x++) for (let z = cz - 2; z <= cz + 2; z++) { const d = Math.hypot(x - cx, z - cz); if (d > 2.4 || d < 1.2) continue; for (let y = 0; y < 3; y++) q(x, Y + y, z, B('dark_oak_log')); }
    q(cx, Y, cz, B('lit_furnace')); glowAt(cx + .5, Y + 1, cz + .5, TFIRE, 12, 1.4);
    for (const [tx, tz] of [[cx - 6, -5], [cx - 6, 4], [cx + 4, -6], [cx + 4, 5]]) { table(tx, tz, 'x', 'walnut'); chair(tx, tz - 1, 'n', 'deck'); chair(tx + 1, tz - 1, 'n', 'deck'); chair(tx, tz + 1, 's', 'deck'); chair(tx + 1, tz + 1, 's', 'deck'); glowAt(tx + 1, Y + 2, tz + .5, TWARM, 7, 0.9); }
    for (const [x, z] of [[cx - 8, -2], [cx - 3, -8], [cx - 3, 8]]) glowCap(x, z, 'sg_teal');
    keepOff(cx - R, cz - R, cx + R, cz + R);
  }

  function pond() {   // east: the glow pond, stepping stones, lanterns
    const cx = 32, cz = 0;
    bbPave(SQ.x1 + 1, -1, 22, 1, (x, z) => B('mossy_cobblestone'));
    for (let x = cx - 10; x <= cx + 10; x++) for (let z = cz - 9; z <= cz + 9; z++) { const d = Math.hypot((x - cx) / 10, (z - cz) / 8.5) + (fbm(x * 0.3, z * 0.3, 7) - 0.5) * 0.2; if (d > 1) continue;
      if (d > 0.86) { q(x, Y - 1, z, B('mossy_cobblestone')); if (hash(x, 2, z) < 0.25) q(x, Y, z, B('lush_fern')); }
      else { q(x, Y - 1, z, WATER); q(x, Y - 2, z, B('moss')); } }
    for (let x = cx - 10; x <= cx + 2; x += 2) q(x, Y - 1, Math.round(Math.sin(x * 0.5) * 1.2), B('mossy_stone_bricks'));
    for (let i = 0; i < 9; i++) glowAt(cx - 7 + hash(i, 6, 1) * 14, Y - 0.2, cz - 6 + hash(i, 6, 2) * 12, i % 2 ? TEAL : VIOLET, 5, 0.8);
    for (const [x, z] of [[cx - 11, -7], [cx - 11, 7], [cx + 11, -5], [cx + 11, 6]]) lantern(x, Y, z, 1);
    shroom(cx + 6, cz - 13, 7, 4, 'sg_teal'); shroom(cx - 4, cz + 12, 3, 2, 'red_terracotta'); shroom(cx + 12, cz + 11, 3, 2, 'sg_pink');
    keepOff(cx - 11, cz - 10, cx + 11, cz + 10);
    fireflies(cx - 12, -12, cx + 12, 12, 16, 3);
  }

  function meadow() {   // south: ferns, small caps, a winding moss path, standing stones
    for (let z = SQ.z1 + 1; z <= 50; z++) { const x0 = Math.round(Math.sin(z * 0.15) * 2); bbPave(x0 - 2, z, x0 + 2, z, (x, zz) => hash(x, 8, zz) < 0.3 ? B('moss') : B('mossy_cobblestone')); }
    for (let i = 0; i < 160; i++) { const x = Math.round(-44 + hash(i, 11, 1) * 88), z = Math.round(16 + hash(i, 11, 2) * 34); if (Math.abs(x) < 5) continue; const k = hash(i, 11, 3);
      if (getV(x, Y, z)) continue; if (k < 0.45) q(x, Y, z, B(k < 0.25 ? 'lush_fern' : 'fern')); else if (k < 0.75) tiny(x, z); else if (k < 0.82) glowCap(x, z, k < 0.78 ? 'sg_teal' : 'sg_pink'); }
    for (const [x, z, r, c] of [[-14, 24, 3, 'red_terracotta'], [13, 22, 3, 'coarse_dirt'], [-26, 34, 2, 'sg_purple'], [24, 36, 3, 'red_terracotta'], [-34, 20, 3, 'sg_teal'], [36, 22, 2, 'sg_pink']]) shroom(x, z, 3, r, c);
    for (let a = 0; a < 8; a++) { const x = Math.round(-22 + Math.cos(a / 8 * TAU) * 6), z = Math.round(44 + Math.sin(a / 8 * TAU) * 4); for (let y = 0; y < 2 + (a % 2); y++) q(x, Y + y, z, mossy(x, y, z)); }
    glowAt(-21.5, Y + 1, 44.5, VIOLET, 10, 1.1);
    for (const [x, z] of [[-6, 20], [6, 20], [-6, 32], [6, 32]]) lampPost(x, z, 'mint', ['mossy_cobblestone', 'birch_log', 'deck']);
    fireflies(-44, 16, 44, 50, 36, 4);
  }

  hollow(); giants(); square(); tavern(); pond(); meadow();
  bbShop({
    post: x => (x + 13) % 4 === 0,
    wall: (x, y) => (x + 13) % 4 === 0 ? B('birch_log') : y === 0 ? B('mossy_cobblestone') : y === 2 ? B('moss') : B('sage_plaster'),
    lamp: 'mint_lamp', light: TEAL, counter: B('dark_oak_planks'), top: 'walnut', banners: ['sg_teal', 'sg_pink'],
  });
  for (const x of [-13, -9, -5, -1, 3, 7, 11]) glowAt(x + 2.5, Y + 2.2, -8.5, PINK, 5, 0.6);   // pink lights along the counter
};
