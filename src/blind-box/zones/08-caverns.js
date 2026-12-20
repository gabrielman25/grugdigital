/* TOWN 8: CRYSTAL CAVERNS (src/blind-box/zones/08-caverns.js). A mining town on the floor of a vast cavern, open to the
   night above (the camera looks down, so no ceiling): towering cliff walls all round studded with glowing gems,
   stalagmites, great crystal clusters in teal, violet, pink and blue lighting everything, a glowing underground lake to
   the north with crystal islands, mine tracks and loaded carts west and east, miners' huts with furnaces. Night. */
BB_ZONES.caverns = function () {
  const SQ = BBM.square;
  const GEM = { teal: [0.3, 0.95, 0.85], purple: [0.66, 0.42, 1], pink: [1, 0.5, 0.82], blue: [0.42, 0.56, 1] }, GEMS = Object.keys(GEM);
  const STONE = B('stone'), CLIFF = B('cliff'), WARM = [1, 0.7, 0.38];
  const floor = (x, z) => { const h = hash(x, 21, z), f = fbm(x * 0.09, z * 0.09, 31); return f > 0.66 ? B('gravel') : f < 0.3 ? B('coarse_dirt') : h < 0.1 ? B('cobblestone') : h < 0.18 ? B('polished_andesite') : STONE; };
  // a crystal cluster: a tall core and shards leaning out round it, all lit from inside
  const crystal = (x, z, h, c, y0, glow) => { const id = B('sg_' + c), y = y0 || Y; c = GEM[c];
    for (let k = 0; k < h; k++) q(x, y + k, z, id);
    const n = 3 + (hash(x, 3, z) * 3 | 0), a0 = hash(x, 4, z) * TAU;
    for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, len = Math.max(2, Math.round(h * (0.45 + hash(x + i, 5, z) * 0.3))), dx = Math.cos(a), dz = Math.sin(a);
      for (let k = 0; k < len; k++) q(x + Math.round(dx * (1 + k * 0.45)), y + k, z + Math.round(dz * (1 + k * 0.45)), id); }
    for (let i = 0; i < 6; i++) { const a = a0 + i, d = 1 + (i & 1); soft(x + Math.round(Math.cos(a) * d), y - 1, z + Math.round(Math.sin(a) * d), CLIFF); }
    if (glow !== false) glowAt(x + .5, y + h * 0.6, z + .5, c, 8 + h, 1.4);
    keepOff(x - 2, z - 2, x + 2, z + 2); };
  // a stalagmite: a rough cone of stone
  const stalag = (x, z, h) => { for (let k = 0; k < h; k++) { const r = Math.max(0, Math.round((h - k) / h * 1.6 - 0.3)); for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (a * a + b * b <= r * r + 0.5) q(x + a, Y + k, z + b, hash(x + a, k, z + b) < 0.3 ? CLIFF : STONE); } keepOff(x - 2, z - 2, x + 2, z + 2); };
  const lamp = (x, z, k) => { q(x, Y, z, B('cobblestone')); q(x, Y + 1, z, B('dark_oak_log')); q(x, Y + 2, z, B('dark_oak_log')); q(x, Y + 3, z, B('warm_lamp')); sl(x, Y + 4, z, 'charcoal'); glowAt(x + .5, Y + 3.5, z + .5, WARM, 10, k || 1); keepOff(x, z, x, z); };
  const cart = (x, z, c) => { q(x, Y, z, B('iron_block')); q(x, Y + 1, z, B('sg_' + c)); glowAt(x + .5, Y + 1.5, z + .5, GEM[c], 7, 0.9); keepOff(x, z, x, z); };   // a cart on the track, heaped with gems

  // ---- the cavern floor everywhere, then the walls: cliffs rising all round, gems in their faces
  for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) if (getV(x, Y - 1, z) === GRASS || getV(x, Y - 1, z) === B('dirt')) q(x, Y - 1, z, floor(x, z));
  let gemsLit = 0;
  for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
    const start = z < -10 ? 44 : 50, r = Math.sqrt(x * x + z * z) + (fbm(x * 0.06, z * 0.06, 33) - 0.5) * 14, h = Math.round(clamp((r - start) * 1.7, 0, 42) + (r > start ? (fbm(x * 0.15, z * 0.15, 35) - 0.5) * 8 : 0));
    if (h <= 0) continue;
    for (let y = Y - 1; y < Y - 1 + h; y++) { const k = hash(x, y, z); q(x, y, z, k < 0.012 ? B('sg_' + GEMS[(k * 400 | 0) % 4]) : k < 0.2 ? B('mossy_cliff') : k < 0.32 ? STONE : CLIFF); }
    const k = hash(x, 77, z); if (k < 0.006 && h > 4 && gemsLit < 40) { const c = GEMS[(k * 1000 | 0) % 4]; q(x, Y - 1 + h, z, B('sg_' + c)); q(x, Y + h, z, B('sg_' + c)); glowAt(x + .5, Y + h, z + .5, GEM[c], 12, 1.2); gemsLit++; }
  }
  // great crystals and stalagmites in the cavern round the town
  for (let i = 0; i < 70; i++) { const a = hash(i, 41, 3) * TAU, d = 24 + hash(i, 43, 5) * 24, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d), k = hash(i, 47, 7);
    if (Math.abs(z) <= 3 && Math.abs(x) < 46) continue; if (Math.abs(x) <= 3 && z > 10) continue; if (z < -20 && z > -46 && Math.abs(x) < 26) continue;   // the paths and the lake
    if (Math.abs(x) <= 18 && z >= -13 && z <= 14) continue;
    if (k < 0.45) crystal(x, z, z < -12 || d > 38 ? 4 + (k * 14 | 0) : 3 + (k * 4 | 0), GEMS[i % 4]); else stalag(x, z, z < -12 ? 4 + (k * 8 | 0) : 2 + (k * 3 | 0)); }

  // ---- the square: dark paving with a ring of glowing stone, gem inlays
  bbPave(SQ.x0, SQ.z0, SQ.x1, SQ.z1, (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z - 2)), h = hash(x, 51, z);
    return r === 6 ? B('chiseled_stone_bricks') : r <= 2 ? B('polished_andesite') : r === 12 ? B('dark_paving') : h < 0.022 ? B('sg_' + GEMS[(h * 1000 | 0) % 4]) : (x + z) & 1 ? B('polished_andesite') : B('stone_bricks'); });
  glowAt(0.5, Y + 0.5, 2.5, GEM.teal, 14, 0.8);
  // the ways out: gravel tracks
  bbPave(SQ.x1 + 1, -2, 44, 2, (x, z) => Math.abs(z) === 2 ? B('cobblestone') : B('gravel'));
  bbPave(-44, -2, SQ.x0 - 1, 2, (x, z) => Math.abs(z) === 2 ? B('cobblestone') : B('gravel'));
  bbPave(-2, SQ.z1 + 1, 2, 44, (x, z) => Math.abs(x) === 2 ? B('cobblestone') : B('gravel'));
  // the centrepiece: a crystal cluster on a stone bed
  rect(-1, 8, 1, 10, (x, z) => q(x, Y, z, B('chiseled_stone_bricks'))); crystal(0, 9, 3, 'teal', Y + 1); keepOff(-2, 7, 2, 11);
  // the square's edges: lamps on posts, crystal carts, barrels of ore
  for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-9, 12], [9, 12]]) lamp(x, z, 1.1);
  for (const sx of [-16, 16]) { for (let z = -6; z <= 8; z++) q(sx, Y - 1, z, B('gravel')); for (let z = -6; z <= 8; z++) q(sx, Y, z, B('rail')); keepOff(sx, -6, sx, 8);
    for (const [z, c] of [[-4, 'purple'], [0, 'teal'], [4, 'pink'], [7, 'blue']]) cart(sx, z, c);
    for (const z of [-6, 8]) { q(sx + Math.sign(sx), Y, z, B('crate_orange')); q(sx + Math.sign(sx), Y + 1, z, B('chest')); } }
  for (const [x, z] of [[-12, 12], [12, 12]]) { q(x, Y, z, B('crate_orange')); q(x, Y + 1, z, B('iron_block')); keepOff(x, z, x, z); }

  // ---- west and east: miners' huts, tracks running off into the cliffs, carts full of gems
  const hut = (x0, z0, x1, z1, door) => { room(x0, z0, x1, z1, door, { floor: 'cobblestone', fill: 'stone_bricks', foot: 'cobblestone', every: 3 });
    for (let x = x0 + 1; x < x1; x += 2) q(x, Y, z0 + 1, B(x % 4 === (x0 + 1) % 4 ? 'lit_furnace' : 'furnace'));
    q(x1 - 1, Y, z1 - 1, B('chest')); q(x1 - 2, Y, z1 - 1, B('crafting_table')); q(x0 + 1, Y, z1 - 1, B('iron_block'));
    table(Math.round((x0 + x1) / 2) - 1, Math.round((z0 + z1) / 2), 'x', 'walnut'); chair(Math.round((x0 + x1) / 2) - 1, Math.round((z0 + z1) / 2) + 1, 's', 'charcoal');
    glowAt((x0 + x1) / 2 + .5, Y + 2.5, z0 + 1.5, [1, 0.5, 0.2], 10, 1.1); glowAt((x0 + x1) / 2 + .5, Y + 2.5, z1 - 1.5, WARM, 9, 0.9); };
  hut(-36, -12, -24, -5, ['e', -10, -8]); hut(-36, 6, -24, 13, ['e', 8, 10]); hut(24, -12, 36, -5, ['w', -10, -8]); hut(24, 6, 36, 13, ['w', 8, 10]);
  for (const sx of [-30, 30]) { for (const [x, z] of [[sx - 6, -3], [sx + 6, -3], [sx - 6, 3], [sx + 6, 3]]) lamp(x, z, 0.9); }
  // tracks: north-south down each side, into the dark
  for (const tx of [-40, 40]) { for (let z = -24; z <= 40; z++) { pave(tx, z, B('gravel')); q(tx, Y, z, B('rail')); }
    for (const [z, c] of [[-14, 'pink'], [-13, 'blue'], [18, 'teal'], [19, 'purple'], [30, 'pink']]) cart(tx, z, c);
    for (let z = -22; z <= 38; z += 10) { const ox = tx - Math.sign(tx) * 2; q(ox, Y, z, B('dark_oak_log')); q(ox, Y + 1, z, B('dark_oak_log')); q(ox, Y + 2, z, B('warm_lamp')); glowAt(ox + .5, Y + 2.5, z + .5, WARM, 8, 0.8); keepOff(ox, z, ox, z); } }
  // a mine mouth to the south: a timber frame into a rock face
  for (let x = -6; x <= 6; x++) for (let z = 30; z <= 34; z++) for (let y = 0; y < 6; y++) if (Math.abs(x) > 2 || y > 3 || z > 33) q(x, Y + y, z, hash(x, y, z) < 0.3 ? STONE : CLIFF);
  for (const x of [-3, 3]) for (let y = 0; y < 4; y++) q(x, Y + y, 29, B('dark_oak_log')); for (let x = -3; x <= 3; x++) q(x, Y + 4, 29, B('dark_oak_planks'));
  for (const x of [-2, 2]) { q(x, Y + 3, 29, B('warm_lamp')); glowAt(x + .5, Y + 3, 28.5, WARM, 9, 1.1); }
  for (let z = 21; z <= 33; z++) q(0, Y, z, B('rail')); cart(0, 31, 'purple');

  // ---- north: the glowing lake, crystal islands in it, a stone jetty out to them
  { const cx = 0, cz = -33, rx = 22, rz = 10;
    rect(cx - rx - 2, cz - rz - 2, cx + rx + 2, cz + rz + 2, (x, z) => { const d = Math.hypot((x - cx) / rx, (z - cz) / rz) + (fbm(x * 0.2, z * 0.2, 37) - 0.5) * 0.25;
      if (d > 1.08) return; if (d > 0.96) { pave(x, z, B(hash(x, 2, z) < 0.5 ? 'polished_andesite' : 'cobblestone')); return; }
      for (let y = Y - 4; y < Y; y++) q(x, y, z, WATER); q(x, Y - 5, z, hash(x, 6, z) < 0.18 ? B('sea_lantern') : hash(x, 7, z) < 0.08 ? B('sg_teal') : B('gravel'));
      for (let y = Y; y < Y + 3; y++) q(x, y, z, 0); keepOff(x, z, x, z); });
    for (let z = cz + rz; z >= cz - 1; z--) for (let x = -1; x <= 1; x++) { q(x, Y - 1, z, B('polished_andesite')); if (Math.abs(x) === 1 && z % 3 === 0) { q(x, Y, z, B('sky_lamp')); glowAt(x + .5, Y + .5, z + .5, GEM.teal, 7, 0.8); } }
    for (const [x, z, h, c] of [[-13, -34, 7, 'purple'], [12, -31, 6, 'pink'], [-5, -38, 9, 'teal'], [6, -39, 8, 'blue'], [18, -36, 5, 'teal'], [-18, -30, 5, 'blue']]) {
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (a * a + b * b <= 5) { q(x + a, Y - 1, z + b, CLIFF); q(x + a, Y - 2, z + b, CLIFF); }
      crystal(x, z, h, c); }
    for (let i = 0; i < 10; i++) glowAt(cx + (hash(i, 8, 8) - .5) * rx * 1.6 + .5, Y - 0.6, cz + (hash(i, 9, 9) - .5) * rz * 1.4 + .5, GEM.teal, 11, 0.7);
  }

  // ---- the shop front: stone with dark timber posts, cool lamps, a polished stone counter
  bbShop({ wall: (x, y) => (x + 13) % 4 === 0 ? B('dark_oak_log') : y === 2 ? B('chiseled_stone_bricks') : rough(x, y, -10),
    lamp: 'sky_lamp', light: GEM.teal, counter: B('polished_andesite'), top: 'charcoal', banners: ['sg_teal', 'sg_purple'] });
};
