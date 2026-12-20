/* TOWN 9: CLOUD KINGDOM (src/blind-box/zones/09-clouds.js). The last town: a golden town on the clouds. The ground is cloud,
   piled into soft drifts all round; white marble and gold everywhere, golden trees, colonnades where townsfolk sit, two
   rainbows arching over the north side with gold heaped at their feet, floating islands with trees, clouds drifting
   overhead, and a golden palace with domed towers to the north (tall things stand north). Daylight. */
BB_ZONES.clouds = function () {
  const SQ = BBM.square, GOLDL = [1, 0.84, 0.42], SKYL = [0.55, 0.8, 1], GOLD = B('gold_block'), MARBLE = B('white_marble'), QZ = B('white_marble');
  const CLOUD = [B('snow_block'), B('white_concrete'), B('white_wool')];
  const cloud = (x, y, z) => CLOUD[hash(x, y, z) < 0.82 ? 0 : 2];   // snow mostly (the whitest block), a little wool
  const pillar = (x, z, h, cap) => { for (let k = 0; k < h; k++) q(x, Y + k, z, QZ); sl(x, Y + h, z, cap || 'gold'); keepOff(x, z, x, z); };
  const goldLamp = (x, z, k) => { q(x, Y, z, B('chiseled_quartz_block')); q(x, Y + 1, z, QZ); q(x, Y + 2, z, QZ); q(x, Y + 3, z, B('butter_lamp')); sl(x, Y + 4, z, 'gold'); glowAt(x + .5, Y + 3.5, z + .5, GOLDL, 11, k || 1); keepOff(x, z, x, z); };
  const dome = (cx, cy, cz, r, id) => { for (let y = 0; y <= r; y++) for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) { const d = Math.sqrt(x * x + y * y + z * z); if (d <= r + 0.3 && d > r - 1.2) q(cx + x, cy + y, cz + z, id); } };
  const RAIN = ['hot_wool', 'peach_wool', 'butter_wool', 'green_wool2', 'sky_wool', 'lilac_wool'].map(B);

  // ---- cloud for ground everywhere, then drifts piled up all round (so the edge of the world is cloud, not sea)
  for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) { const v = getV(x, Y - 1, z); if (v === GRASS || v === B('dirt')) q(x, Y - 1, z, cloud(x, Y - 1, z)); }
  for (let z = -80; z < 80; z++) for (let x = -80; x < 80; x++) {
    const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.05, z * 0.05, 61) - 0.5) * 14, puff = fbm(x * 0.11, z * 0.11, 63), h = Math.round(clamp((r - 50) * 0.55, 0, 14) * (0.55 + puff) + (r > 50 ? (puff - 0.4) * 5 : 0));
    if (h <= 0) continue; for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, cloud(x, y, z));
  }
  // clouds drifting overhead, far out
  for (let i = 0; i < 26; i++) { const a = hash(i, 71, 3) * TAU, d = 38 + hash(i, 73, 5) * 30, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
    if (z > -8 && d < 52) continue; canopy(x, Y + 14 + (hash(i, 75, 7) * 10 | 0), z, 4 + hash(i, 77, 9) * 4, 1.8 + hash(i, 79, 1) * 1.2, B('snow_block')); }
  // floating islands with trees on them
  const island = (cx, cz, yt, R, kind) => { const depth = Math.round(R * 1.4);
    for (let k = 0; k <= depth; k++) { const r = R * (1 - k / (depth + 1)) + (k ? 0 : 0.4); for (let x = -Math.ceil(r); x <= r; x++) for (let z = -Math.ceil(r); z <= r; z++) if (x * x + z * z <= r * r + (hash(cx + x, k, cz + z) - .5) * 2) q(cx + x, yt - k, cz + z, k === 0 ? GRASS : k < 2 ? B('dirt') : hash(cx + x, k, cz + z) < 0.3 ? B('mossy_cliff') : B('cliff')); }
    tree(cx, cz, 4, 2.8, kind, yt + 1);
    canopy(cx + 1, yt - depth + 1, cz - 1, R * 0.8, 1.2, B('snow_block')); };
  island(-34, -26, Y + 9, 5, 'amber'); island(36, -22, Y + 11, 4, 'cherry'); island(-46, 18, Y + 8, 4, 'lime'); island(44, 22, Y + 10, 5, 'amber'); island(22, -46, Y + 16, 4, 'wisteria'); island(-24, -50, Y + 18, 3, 'cherry');

  // ---- the square: white and butter marble, a gold ring, quartz in the middle
  bbPave(SQ.x0, SQ.z0, SQ.x1, SQ.z1, (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z - 2));
    return r <= 1 ? B('chiseled_quartz_block') : r === 2 || r === 7 ? GOLD : r === 12 ? B('butter_marble') : (x + z) & 1 ? MARBLE : B('pearl_panel'); });
  glowAt(0.5, Y + 0.5, 2.5, GOLDL, 12, 0.6);
  // the ways out: marble with gold edges, over the cloud
  bbPave(SQ.x1 + 1, -2, 46, 2, (x, z) => Math.abs(z) === 2 ? GOLD : B('butter_marble'));
  bbPave(-46, -2, SQ.x0 - 1, 2, (x, z) => Math.abs(z) === 2 ? GOLD : B('butter_marble'));
  bbPave(-2, SQ.z1 + 1, 2, 46, (x, z) => Math.abs(x) === 2 ? GOLD : B('butter_marble'));
  // the centrepiece: a golden fountain
  rect(-2, 7, 2, 11, (x, z) => { const e = Math.max(Math.abs(x), Math.abs(z - 9)); if (e === 2) q(x, Y, z, MARBLE); else { q(x, Y - 1, z, WATER); q(x, Y - 2, z, B('sea_lantern')); keepOff(x, z, x, z); } });
  for (let k = 0; k < 3; k++) q(0, Y + k - 1, 9, GOLD); sl(0, Y + 2, 9, 'gold'); glowAt(0.5, Y + 1.5, 9.5, GOLDL, 9, 0.9); keepOff(-2, 7, 2, 11);
  // the square's edges: columns, gold lamps, angels
  for (const [x, z] of [[-16, -11], [16, -11], [-16, 12], [16, 12], [-9, 12], [9, 12]]) goldLamp(x, z, 1.1);
  for (const sx of [-16, 16]) for (let z = -6; z <= 8; z += 2) pillar(sx, z, 3);
  for (const sx of [-17, 17]) for (let z = -6; z <= 8; z++) sl(sx, Y + 3, z, 'gold');
  for (const [x, z] of [[-12, 12], [12, 12]]) manOn(x, z, PI, 1, { pose: 1, fin: 0 });

  // ---- west and east: colonnades with tables where townsfolk sit, golden trees, cloud planters
  const colonnade = (x0, z0, x1, z1) => {
    bbPave(x0, z0, x1, z1, (x, z) => (x + z) & 1 ? MARBLE : B('pearl_panel'));
    for (let x = x0; x <= x1; x += 3) for (const z of [z0, z1]) pillar(x, z, 3); for (let z = z0 + 3; z < z1; z += 3) for (const x of [x0, x1]) if (Math.abs(z) > 2) pillar(x, z, 3);
    for (let x = x0; x <= x1; x++) for (const z of [z0, z1]) sl(x, Y + 3, z, 'gold');
    for (const [tx, tz] of [[x0 + 3, z0 + 3], [x1 - 4, z0 + 3], [x0 + 3, z1 - 3], [x1 - 4, z1 - 3]]) { table(tx, tz, 'x', 'gold'); chair(tx, tz - 1, 'n', 'butterwool'); chair(tx + 1, tz - 1, 'n', 'butterwool'); chair(tx, tz + 1, 's', 'butterwool'); chair(tx + 1, tz + 1, 's', 'butterwool'); }
    glowAt((x0 + x1) / 2 + .5, Y + 2.5, (z0 + z1) / 2 + .5, GOLDL, 11, 0.8); };
  colonnade(-38, -13, -24, -4); colonnade(24, 4, 38, 13);
  for (const [x, z] of [[-31, 8], [31, -8]]) { rect(x - 4, z - 4, x + 4, z + 4, (xx, zz) => { const d = Math.hypot(xx - x, zz - z); if (d <= 4.2) { if (d > 3.2) q(xx, Y, zz, MARBLE); else { q(xx, Y - 1, zz, WATER); q(xx, Y - 2, zz, B('sea_lantern')); } keepOff(xx, zz, xx, zz); } }); q(x, Y - 1, z, GOLD); q(x, Y, z, GOLD); q(x, Y + 1, z, B('butter_lamp')); glowAt(x + .5, Y + 1.5, z + .5, GOLDL, 9, 0.9); }
  for (const [x, z] of [[-22, -16], [22, -16], [-22, 16], [22, 16], [-40, 4], [40, -4], [-12, 22], [12, 22], [-28, 26], [28, 26]]) tree(x, z, 5, 3.3, (x + z) & 2 ? 'amber' : 'cherry');
  for (const [x, z] of [[-6, 24], [6, 24], [-6, 34], [6, 34]]) goldLamp(x, z, 0.9);
  for (const s of [-1, 1]) for (let z = 26; z <= 34; z += 4) { canopy(s * 10, Y + 1, z, 2.2, 1.2, B('snow_block')); }

  // ---- two rainbows arching over the north side, gold heaped at their feet
  const rainbow = (x0, x1, z0, peak) => { for (let x = x0; x <= x1; x++) { const t = (x - x0) / (x1 - x0), y = Y + Math.round(Math.sin(t * PI) * peak); for (let i = 0; i < 6; i++) { q(x, y, z0 + i, RAIN[i]); if (t > 0.05 && t < 0.95) q(x, y - 1, z0 + i, RAIN[i]); } }
    for (const x of [x0, x1]) { for (let a = -2; a <= 2; a++) for (let b = -1; b <= 7; b++) { const d = Math.abs(a) + Math.abs(b - 3) * 0.6; if (d < 2.6) q(x + a, Y, z0 + b, GOLD); if (d < 1.2) q(x + a, Y + 1, z0 + b, GOLD); } glowAt(x + .5, Y + 1.5, z0 + 3, GOLDL, 10, 1); keepOff(x - 2, z0 - 1, x + 2, z0 + 7); } };
  rainbow(-48, -18, -30, 14); rainbow(18, 48, -30, 14);

  // ---- north: the golden avenue and the palace
  bbPave(-4, -14, 4, -26, (x, z) => Math.abs(x) === 4 ? GOLD : (z & 1) ? MARBLE : B('butter_marble'));
  for (let z = -14; z >= -26; z -= 4) for (const x of [-6, 6]) goldLamp(x, z, 1);
  { const cz = -42, x0 = -16, x1 = 16, z0 = -54, z1 = -28;
    for (let x = x0 - 2; x <= x1 + 2; x++) for (let z = z0 - 2; z <= z1 + 2; z++) { q(x, Y - 1, z, MARBLE); q(x, Y, z, (x + z) & 1 ? MARBLE : B('cream_paving')); }   // the plinth
    for (let x = -4; x <= 4; x++) { sl(x, Y, z1 + 3, 'marble'); sl(x, Y, z1 + 4, 'marble'); }   // steps up
    // the hall: white marble, gold pilasters, glowing windows, a big gold dome
    const hx0 = -10, hx1 = 10, hz0 = -50, hz1 = -34, H = 10;
    for (let x = hx0; x <= hx1; x++) for (let z = hz0; z <= hz1; z++) { const e = x === hx0 || x === hx1 || z === hz0 || z === hz1; if (!e) { q(x, Y + H, z, MARBLE); continue; }
      const pil = (x - hx0) % 4 === 0 && (z === hz0 || z === hz1) || (z - hz0) % 4 === 0 && (x === hx0 || x === hx1);
      for (let y = 1; y <= H; y++) q(x, Y + y, z, pil ? GOLD : y === H ? GOLD : (y === 4 || y === 5 || y === 7 || y === 8) && !pil && (x + z) % 2 === 0 ? B('butter_lamp') : MARBLE); }
    for (let x = -2; x <= 2; x++) for (let y = 1; y <= 5; y++) q(x, Y + y, hz1, y === 5 ? GOLD : 0);   // the door
    for (const dx of [-3, 3]) glowAt(dx + .5, Y + 4, hz1 + 1.5, GOLDL, 12, 1.2);
    dome(0, Y + H + 1, -42, 7, GOLD); for (let k = 0; k < 4; k++) q(0, Y + H + 8 + k, -42, GOLD); q(0, Y + H + 12, -42, B('butter_lamp')); glowAt(0.5, Y + H + 12.5, -41.5, GOLDL, 16, 1.3);
    // towers at the corners, each with a dome
    for (const [tx, tz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { for (let y = 0; y < 16; y++) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (a * a + b * b <= 5) q(tx + a, Y + y, tz + b, Math.abs(a) + Math.abs(b) === 0 ? MARBLE : (y % 5 === 4 ? GOLD : (y % 5 === 2 && a * a + b * b === 4 ? B('butter_lamp') : MARBLE)));
      dome(tx, Y + 16, tz, 3, GOLD); q(tx, Y + 20, tz, B('butter_lamp')); glowAt(tx + .5, Y + 19, tz + .5, GOLDL, 12, 1.1); keepOff(tx - 3, tz - 3, tx + 3, tz + 3); }
    // walls between the towers, low at the front (the camera looks over them)
    for (let x = x0 + 3; x <= x1 - 3; x++) { for (let y = 0; y < 5; y++) q(x, Y + y, z0, y === 4 ? GOLD : MARBLE); if (Math.abs(x) > 5) { for (let y = 0; y < 2; y++) q(x, Y + y, z1, MARBLE); sl(x, Y + 2, z1, 'gold'); } }
    for (let z = z0 + 3; z <= z1 - 3; z++) for (const x of [x0, x1]) { for (let y = 0; y < 3; y++) q(x, Y + y, z, MARBLE); sl(x, Y + 3, z, 'gold'); }
    keepOff(x0 - 3, z0 - 3, x1 + 3, z1 + 3); }

  // ---- the shop front: white marble between gold posts, butter lamps, a quartz counter topped with gold
  bbShop({ wall: (x, y) => (x + 13) % 4 === 0 ? GOLD : y === 2 ? B('chiseled_quartz_block') : MARBLE, lamp: 'butter_lamp', light: GOLDL,
    counter: B('chiseled_quartz_block'), top: 'gold', banners: ['sg_yellow', 'sg_white'] });
};
