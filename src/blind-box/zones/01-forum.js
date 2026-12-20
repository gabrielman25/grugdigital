/* TOWN 1: ROMAN FORUM (src/blind-box/zones/01-forum.js). White and rose marble in the midday sun. The square is the forum
   itself: a marble floor with a rose inlay, colonnades on its east and west sides, statues on plinths and a fountain in the
   south. North: the temple on its podium (a flight of steps, a row of tall columns, a pediment) and an aqueduct striding
   across the hills behind it. West: the baths (pools in marble courts). East: the basilica's colonnade and market stalls.
   South: a garden of cypresses, hedges and flower urns. Hills all round with cypresses on them. Day. */
BB_ZONES.forum = function () {
  const SQ = BBM.square, MARB = B('white_marble'), ROSE = B('rose_marble'), COL = B('quartz_pillar'), STONE = B('light_stone');
  const marble = (x, y, z) => hash(x, y * 5 + 2, z) < 0.12 ? B('polished_diorite') : MARB;
  // a cypress: a slim dark spire of leaves on a short trunk
  const cypress = (x, z, h, y0) => { const y = y0 || Y; q(x, y, z, B('spruce_log')); q(x, y - 1, z, B('dirt'));
    for (let i = 1; i <= h; i++) { const r = i < 2 ? 0 : i > h - 2 ? 0 : 1; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (!(a && b) || hash(x + a, i, z + b) < 0.35) q(x + a, y + i, z + b, B('spruce_leaves')); }
    q(x, y + h + 1, z, B('spruce_leaves')); keepOff(x - 1, z - 1, x + 1, z + 1); };
  const urn = (x, z, plant) => pot(x, z, 'white_planter', plant || ['rose_bush', 'hydrangea', 'pink_tulip', 'allium'][((x * 7 + z * 3) % 4 + 4) % 4]);
  const column = (x, z, h, y0) => { const y = y0 === undefined ? Y : y0; q(x, y, z, B('chiseled_quartz_block')); for (let i = 1; i < h - 1; i++) q(x, y + i, z, COL); q(x, y + h - 1, z, B('chiseled_quartz_block')); };

  function forumFloor() {
    bbPave(SQ.x0, SQ.z0, SQ.x1, SQ.z1, (x, z) => { const dx = Math.abs(x), dz = Math.abs(z - 2);
      if (dx === 15 || z === SQ.z1 || z === SQ.z0) return B('cream_paving');
      if (dx === 14 || z === SQ.z0 + 1 || z === SQ.z1 - 1) return ROSE;                       // a rose border
      if (Math.max(dx, dz) === 9 || (dx === dz && dx < 9) || Math.max(dx, dz) <= 2) return ROSE;   // a rose star in the middle of the forum
      return (dx + z) % 4 === 0 && (dx * 3 + z) % 8 === 0 ? B('sky_marble') : MARB; });
    // the colonnades on the east and west sides: columns two high under a marble beam (three blocks in all)
    for (const sx of [-16, 16]) { for (let z = -8; z <= 12; z++) { if (z >= -1 && z <= 1) continue;   // the ways out
        const isCol = (z + 8) % 3 === 0; if (isCol) { q(sx, Y, z, B('chiseled_quartz_block')); q(sx, Y + 1, z, COL); } q(sx, Y + 2, z, MARB); }
      for (const z of [-8, -2, 2, 11]) glowAt(sx + .5, Y + 1.5, z + .5, TWARM, 7, 0.6); }
    // statues on plinths along the colonnades, facing the shop
    for (const [x, z, yaw] of [[-14, 12, PI], [14, 12, PI], [-14, -5, PI / 2], [14, -5, -PI / 2], [-14, 5, PI / 2], [14, 5, -PI / 2]]) manOn(x, z, yaw, 1, { pose: (x + z + 40) % 4, fin: 0 }, 'marble');
    // the fountain: a round marble basin, a rose pillar, water spilling
    for (let x = -2; x <= 2; x++) for (let z = 7; z <= 10; z++) { const r = Math.hypot(x, (z - 8.5) * 1.2); if (r > 2.6) continue;
      if (r > 1.6) q(x, Y, z, MARB); else { q(x, Y - 1, z, WATER); q(x, Y - 2, z, ROSE); } }
    q(0, Y - 1, 8, ROSE); q(0, Y, 8, ROSE); sl(0, Y + 1, 8, 'rosemarble'); glowAt(0.5, Y + 0.5, 8.5, [0.6, 0.85, 1], 6, 0.5);
    keepOff(-3, 6, 3, 10);
    for (const [x, z] of [[-17, 12], [17, 12], [-17, -11], [17, -11]]) lampPost(x, z, 'warm', ['chiseled_quartz_block', 'quartz_pillar', 'marble']);
    for (const x of [-11, -7, 7, 11]) urn(x, 12);
  }

  function temple() {
    const zf = -15;   // the first step
    bbPave(-24, SQ.z0 - 2, 24, SQ.z0 - 1, (x, z) => B('cream_paving'));   // the street along the forum's north side
    // the steps: three, the full width of the podium
    for (let s = 0; s < 3; s++) for (let x = -11 + s; x <= 11 - s; x++) for (let y = 0; y <= s; y++) q(x, Y + y, zf - s, y === s ? MARB : STONE);
    // the podium
    for (let x = -11; x <= 11; x++) for (let z = -38; z <= zf - 3; z++) for (let y = 0; y < 3; y++) q(x, Y + y, z, y === 2 ? marble(x, y, z) : STONE);
    const top = Y + 3;
    // the portico: a row of tall columns, a second row behind, the entablature and the pediment
    for (const z of [-19, -22]) for (let x = -10; x <= 10; x += 3) column(x, z, 9, top);
    for (let x = -11; x <= 11; x++) for (let z = -23; z <= -18; z++) { q(x, top + 9, z, MARB); if (z === -18 || z === -23) q(x, top + 10, z, B('chiseled_quartz_block')); }
    for (let x = -11; x <= 11; x++) { const h = Math.max(0, 5 - Math.floor(Math.abs(x) / 2)); for (let y = 0; y < h; y++) for (let z = -23; z <= -18; z++) q(x, top + 10 + y, z, y === h - 1 ? ROSE : MARB); }   // the pediment
    // the cella: rose marble walls with a bronze door
    for (let x = -9; x <= 9; x++) for (let z = -37; z <= -24; z++) { const e = x === -9 || x === 9 || z === -37 || z === -24; if (!e) continue; for (let y = 0; y < 10; y++) q(x, top + y, z, (y + x) % 5 === 0 ? MARB : ROSE); }
    for (let x = -1; x <= 1; x++) for (let y = 0; y < 4; y++) q(x, top + y, -24, B('brass'));
    for (let x = -10; x <= 10; x++) for (let z = -38; z <= -23; z++) q(x, top + 10, z, MARB);
    // braziers either side of the steps
    for (const x of [-13, 13]) { q(x, Y, zf, MARB); q(x, Y + 1, zf, B('chiseled_quartz_block')); q(x, Y + 2, zf, B('fire')); glowAt(x + .5, Y + 2.6, zf + .5, TFIRE, 12, 1.3); }
    for (const x of [-10, 10]) manOn(x, zf - 4, 0, 1, { pose: 2, fin: 0 }, 'rosemarble');
    for (const x of [-15, 15, -19, 19]) cypress(x, -20 - (Math.abs(x) - 15), 7);
    keepOff(-12, -39, 12, zf);
  }

  function aqueduct() {
    const z0 = -52, top = Y + 14;
    for (let x = -70; x <= 70; x++) { const k = ((x % 6) + 6) % 6;
      for (let z = z0; z <= z0 + 1; z++) { if (k === 0 || k === 5) for (let y = Y - 1; y < top; y++) q(x, y, z, hash(x, y, z) < 0.15 ? B('cracked_stone_bricks') : STONE);
        else { const arch = Math.round(Math.sqrt(4 - Math.min(4, (k - 2.5) * (k - 2.5))) * 1.6); for (let y = top - 3 - arch + 3; y < top; y++) q(x, y, z, STONE); }
        q(x, top, z, B('cut_sandstone')); } }
    for (let x = -70; x <= 70; x++) q(x, top, z0, B('cut_sandstone'));
  }

  function baths() {   // west: two pools in marble courts, low walls, benches, palms of cypress
    const x0 = -42, x1 = -22, z0 = -9, z1 = 9;
    bbPave(x1 + 1, -1, SQ.x0 - 1, 1, (x, z) => B('cream_paving'));
    bbPave(x0, z0, x1, z1, (x, z) => (x + z) % 2 ? MARB : B('polished_diorite'));
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const e = x === x0 || x === x1 || z === z0 || z === z1; if (!e || (x === x1 && Math.abs(z) <= 1)) continue; for (let y = 0; y < 2; y++) q(x, Y + y, z, y ? ROSE : MARB); if ((x + z) % 4 === 0) q(x, Y + 2, z, B('warm_lamp')); }
    for (const [px0, pz0, pz1] of [[x0 + 3, z0 + 2, -1], [x0 + 3, 2, z1 - 2]]) for (let x = px0; x <= px0 + 12; x++) for (let z = pz0; z <= pz1; z++) { const e = x === px0 || x === px0 + 12 || z === pz0 || z === pz1; q(x, Y - 1, z, e ? ROSE : WATER); if (!e) q(x, Y - 2, z, B('sky_marble')); }
    for (let x = x0 + 3; x <= x0 + 15; x += 4) glowAt(x + .5, Y + .3, -4, [0.55, 0.85, 1], 7, 0.7);
    for (const z of [z0 + 1, z1 - 1]) for (let x = x0 + 4; x <= x0 + 14; x += 3) st(x, Y, z, z < 0 ? 's' : 'n', 'marble');
    manOn(x0 + 17, 0, -PI / 2, 1, { pose: 1, fin: 1 }, 'rosemarble');
    for (const z of [z0 - 2, z1 + 2]) for (let x = x0; x <= x1; x += 5) cypress(x, z, 6);
    keepOff(x0, z0, x1, z1);
  }

  function basilica() {   // east: a long colonnade with market stalls under its beam
    const x0 = 22, x1 = 44, z0 = -10, z1 = 10;
    bbPave(SQ.x1 + 1, -1, x0 - 1, 1, (x, z) => B('cream_paving'));
    bbPave(x0, z0, x1, z1, (x, z) => (x * 3 + z) % 7 === 0 ? ROSE : MARB);
    for (let x = x0; x <= x1; x += 3) for (const z of [z0, z1]) { q(x, Y, z, B('chiseled_quartz_block')); q(x, Y + 1, z, COL); q(x, Y + 2, z, COL); }
    for (let z = z0; z <= z1; z += 3) { if (Math.abs(z) <= 1) continue; q(x1, Y, z, B('chiseled_quartz_block')); q(x1, Y + 1, z, COL); q(x1, Y + 2, z, COL); }
    // stalls: counters of goods with cloth on the back
    for (const [sx, sz] of [[25, -6], [31, -6], [37, -6], [25, 5], [31, 5], [37, 5]]) { for (let x = sx; x <= sx + 3; x++) { q(x, Y, sz, B('walnut')); q(x, Y + 1, sz, B(['crate_red', 'crate_yellow', 'cake_stand', 'crate_green', 'crate_orange', 'crate_purple'][(x + sz + 40) % 6])); q(x, Y, sz + (sz < 0 ? -1 : 1), B('sg_orange')); }
      glowAt(sx + 2, Y + 2, sz + .5, TWARM, 7, 0.8); keepOff(sx - 1, sz - 2, sx + 4, sz + 2); }
    for (const [x, z] of [[x0 + 4, 0], [x0 + 12, 0], [x0 + 20, 0]]) manOn(x, z, -PI / 2, 1, { pose: (x % 4), fin: 5 }, 'stone');
    for (const z of [z0 - 3, z1 + 3]) for (let x = x0; x <= x1; x += 5) cypress(x, z, 6);
  }

  function gardens() {   // south: the via, hedges, cypresses, flower urns, a reflecting pool
    bbPave(-2, SQ.z1 + 1, 2, 50, (x, z) => B('cream_paving'));
    bbPave(-40, 17, 40, 18, (x, z) => B('cream_paving'));
    for (let z = 22; z <= 44; z += 4) for (const x of [-4, 4]) cypress(x, z, 5 + (z % 3));
    for (const sx of [-1, 1]) for (let z = 21; z <= 45; z++) { const x = sx * 9; q(x, Y, z, B('lime_leaves')); if (z % 6 === 3) urn(sx * 7, z); }
    for (let x = 12; x <= 26; x++) for (let z = 22; z <= 30; z++) { const e = x === 12 || x === 26 || z === 22 || z === 30; q(x, Y - 1, z, e ? MARB : WATER); if (!e) q(x, Y - 2, z, B('sky_marble')); }
    keepOff(12, 22, 26, 30); manOn(19, 26, PI, 1, { pose: 3, fin: 0 }, 'marble');
    for (let x = -28; x <= -12; x += 4) for (let z = 22; z <= 34; z += 4) { if ((x + z) % 8) bed(x, z, x + 1, z + 1, ['pink_tulip', 'white_tulip', 'allium', 'oxeye_daisy']); else urn(x, z); }
    for (const [x, z] of [[-30, 40], [-18, 44], [30, 38], [20, 44], [-34, 26], [34, 24]]) cypress(x, z, 7);
    for (const [x, z] of [[-24, 20], [24, 20], [-8, 20], [8, 20]]) lampPost(x, z, 'warm', ['chiseled_quartz_block', 'quartz_pillar', 'marble']);
    // villas west and east of the via: low rose walls round atrium pools
    for (const [x0, z0] of [[-44, 22], [32, 30]]) { const x1 = x0 + 12, z1 = z0 + 10;
      room(x0, z0, x1, z1, ['n', x0 + 5, x0 + 7], { floor: 'white_marble', fill: 'rose_plaster', foot: 'white_marble', every: 3 });
      for (let x = x0 + 4; x <= x0 + 8; x++) for (let z = z0 + 3; z <= z0 + 6; z++) { q(x, Y - 1, z, WATER); q(x, Y - 2, z, B('sky_marble')); }
      for (const [x, z] of [[x0 + 2, z0 + 2], [x1 - 2, z1 - 2]]) urn(x, z); glowAt(x0 + 6, Y + 1, z0 + 5, TWARM, 8, 0.7); }
  }

  function hills() {   // grassy hills round the city, cypresses on their slopes
    for (let z = -84; z < 84; z++) for (let x = -84; x < 84; x++) {
      const r = Math.sqrt(x * x + z * z) + (fbm(x * 0.045, z * 0.045, 21) - 0.5) * 14, h = Math.round(clamp((r - 58) * 0.7, 0, 22) + (r > 58 ? (fbm(x * 0.1, z * 0.1, 23) - 0.5) * 5 : 0));
      if (h <= 0) continue;
      for (let y = Y - 1; y < Y - 1 + h; y++) q(x, y, z, hash(x >> 1, y >> 1, z >> 1) < 0.25 ? B('light_stone') : B('cliff'));
      q(x, Y - 1 + h, z, GRASS);
      if (hash(x, 13, z) < 0.035 && h < 18) cypress(x, z, 5 + (hash(x, 3, z) * 4 | 0), Y + h);
    }
    for (let i = 0; i < 40; i++) { const a = hash(i, 4, 1) * TAU, d = 44 + hash(i, 6, 2) * 12, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
      if (z < -12 && Math.abs(x) < 30) continue; if (hash(i, 8, 8) < 0.7) cypress(x, z, 6 + (hash(i, 2, 7) * 4 | 0)); else tree(x, z, 5, 3.2, 'lime'); }
  }

  hills(); aqueduct(); temple(); forumFloor(); baths(); basilica(); gardens();
  bbShop({
    post: x => (x + 13) % 3 === 0,
    wall: (x, y) => (x + 13) % 3 === 0 ? (y === 0 ? B('chiseled_quartz_block') : COL) : y === 2 ? MARB : y === 0 ? B('polished_diorite') : ROSE,
    lamp: 'warm_lamp', light: [1, 0.82, 0.55], counter: MARB, top: 'rosemarble', banners: ['sg_orange', 'sg_yellow'],
  });
};
