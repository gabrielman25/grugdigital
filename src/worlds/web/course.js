// What fills an obstacle room. A room is w x h tiles of 45 studs. The tile at the way in and the tile at the way out stay empty;
// the tiles between them are either a pool with one way over it, or open floor with a few hazards well apart.
// Offsets are in blocks from the middle of a tile, which is also the middle of a block. Walls start 6.5 blocks from it.
const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const slide = (dx, dz, dy, T, ph = 0, sp) => ({ k: 'slide', d: [dx, dy, dz], T, ph, ...(sp ? { sp } : {}) });
// things: p(name, across, along, motion, quarter turns). 'across' runs side to side for someone walking through
const YARDS = {
  Bars: (p, R) => { p('Hazard_Bar', -5, -3.5, slide(10, 0, 0, 6, R)); p('Hazard_Bar', -5, 3.5, slide(10, 0, 0, 6, R + .5)); },
  Saws: (p, R) => { p('Buzz_Saw', -5.25, -3.5, slide(10.5, 0, 0, 5, R, .9), 1.15); p('Buzz_Saw', -5.25, 3.5, slide(10.5, 0, 0, 5, R + .5, .9), 1.15); },
  Patrol: (p, R) => { const l = [[0, 0], [8, 0], [8, 8], [0, 8]]; p('Spike_Cube', -4, -4, { k: 'loop', p: l, T: 10, ph: R }); p('Spike_Cube', -4, -4, { k: 'loop', p: l, T: 10, ph: R + .5 }); },
  Fireballs: (p, R) => { p('Fireball', -6, -3.5, slide(12, 0, 0, 4.5, R)); p('Fireball', -6, 3.5, slide(12, 0, 0, 4.5, R + .4)); },
  Sweeper: (p, R) => p('Sweeper', 0, 0, { k: 'spin', T: 6, ph: R }),
  Orbs: (p, R) => { for (const a of [0, .5]) p('Danger_Orb', 0, 0, { k: 'orbit', r: 4.5, T: 5, ph: R + a }); },
  Stompers: (p, R) => [[-4.5, -3.5], [.5, 3.5], [4.5, -3.5]].forEach(([a, b], i) => p('Stomper', a, b, { k: 'crush', d: [0, 3, 0], T: 3.2, ph: R + i / 3 })),
  Crushers: (p, R) => [[-4, -3.5], [4, 3.5]].forEach(([a, b], i) => p('Crusher', a, b, { k: 'crush', d: [0, 3.5, 0], T: 3.4, ph: R + i / 2 })),
  Rollers: (p, R) => { p('Spike_Roller', -3.5, -5.5, { k: 'roll', d: [0, 0, 11], T: 6, ph: R }); p('Spike_Roller', 3.5, -5.5, { k: 'roll', d: [0, 0, 11], T: 6, ph: R + .5 }); },
  Boulders: (p, R) => { p('Boulder', -3.5, -5, { k: 'roll', d: [0, 0, 10], T: 6.5, ph: R, sq: 1 }); p('Boulder', 3.5, -5, { k: 'roll', d: [0, 0, 10], T: 6.5, ph: R + .5, sq: 1 }); },
  Pushers: (p, R) => { p('Pusher', -5, -3.5, slide(10, 0, 0, 5, R)); p('Pusher', -5, 3.5, slide(10, 0, 0, 5, R + .5)); },
  Maces: (p, R) => { p('Mace', -3.2, 0, { k: 'swing', a: 33, T: 2.8, ph: R }, 1.2); p('Mace', 3.2, 0, { k: 'swing', a: 33, T: 2.8, ph: R + .5 }, 1.2); },
  Spikes: (p, R, r) => { const q = [[-4, -4], [4, -4], [-4, 4], [4, 4]]; q.splice(Math.floor(r() * 4), 1); q.splice(Math.floor(r() * 3), 1); q.forEach(([a, b]) => p('Spike_Patch', a, b)); },
  Flames: p => [[-4, -4], [4, -4], [0, 0], [-4, 4], [4, 4]].forEach(([a, b]) => p('Fire_Jet', a, b)) };
export const YARD = Object.keys(YARDS), POOL = ['Steps', 'Rafts', 'Drifters', 'Lift', 'Falling', 'Axe_Bridge', 'Fire_Bridge'];
// the way from one tile to another, as a list of tiles
export function route(w, h, a, b, R) { const K = (u, v) => u + v * w, prev = new Map([[K(...a), null]]), Q = [a]; while (Q.length) { const c = Q.shift(); if (c[0] === b[0] && c[1] === b[1]) break; for (const d of [0, 1, 2, 3].map(d => [R(), d]).sort((p, q) => p[0] - q[0]).map(q => q[1])) { const n = [c[0] + D[d][0], c[1] + D[d][1]]; if (n[0] < 0 || n[1] < 0 || n[0] >= w || n[1] >= h || prev.has(K(...n))) continue; prev.set(K(...n), c); Q.push(n); } } const o = [b]; while (prev.get(K(...o[0]))) o.unshift(prev.get(K(...o[0]))); return o; }
// rm: { w, h, from: [u, v], to: [u, v], n: place in the chain, last }. Returns what stands in each section, and the things on top.
export function course(rm, R, pick, flavour) {
  const { w, h, from, to } = rm, way = route(w, h, from, to, R), land = (u, v) => (u === from[0] && v === from[1]) || (u === to[0] && v === to[1]), sec = new Map(), still = [], moving = [], stops = [], S = (x, z) => x + ',' + z;
  const put = (u, v, n, a, b, motion, turn = 0, y = 1) => { const o = { n, own: n === 'Platform', u, v, a, b, y, turn }; motion ? moving.push({ ...o, motion: { ...motion, ph: ((motion.ph || 0) % 1 + 1) % 1 } }) : still.push(o); };
  const dirOf = (p, q) => D.findIndex(d => p[0] + d[0] === q[0] && p[1] + d[1] === q[1]), kind = rm.gate ? (POOL.includes(flavour) ? flavour : pick(POOL)) : flavour || (R() < .5 ? pick(POOL) : pick(YARD)), pool = POOL.includes(kind);
  if (pool) {
    for (let u = 0; u < w; u++) for (let v = 0; v < h; v++) if (!land(u, v)) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) sec.set(S(u * 3 + a, v * 3 + b), 'Pool');
    const mid = t => [t[0] * 3 + 1, t[1] * 3 + 1]; for (const t of way.slice(1, -1)) sec.set(S(...mid(t)), 'Island');   // somewhere to stand in the middle of every tile
    // stops: the places to stand, in order, for anyone who wants to follow the way over. mv is a platform's place in the list of moving things
    const stop = (u, v, a, b, y, half, mv = -1) => stops.push({ u, v, a, b, y, half, mv }); stop(...from, 0, 0, 0, 22.5);
    for (let i = 0; i + 1 < way.length; i++) { const p = way[i], q = way[i + 1], d = dirOf(p, q), [dx, dz] = D[d], gap = []; if (!land(...p)) gap.push([p, 1]); if (!land(...q)) gap.push([q, -1]);   // the sections between two places to stand: one or two
      const tr = d % 2, at = ([t, s]) => { const m = mid(t); return S(m[0] + dx * s, m[1] + dz * s); }, two = gap.length === 2, ph = R();
      const over = ([t, s], n, m, y, turn = tr) => put(t[0], t[1], n, dx * 5 * s, dz * 5 * s, m, turn, y), F = .5;   // a platform's underside when its top is level with the floor
      if (kind === 'Axe_Bridge' || kind === 'Fire_Bridge') { for (const g of gap) sec.set(at(g), tr ? 'Bridge_90' : 'Bridge'); const g = gap[0]; if (kind === 'Axe_Bridge') over(g, 'Swing_Axe', { k: 'swing', a: 46, T: 3.4, ph }, 1.5); else { const o = -3.9; put(g[0][0], g[0][1], 'Fireball', dx * 5 * g[1] + (tr ? 0 : o), dz * 5 * g[1] + (tr ? -o : 0), slide(7.8, 0, 0, 3.4, ph), tr); } }
      else if (kind === 'Lift' && two) { over(gap[0], 'Platform', slide(0, 0, 2, 6, ph), F); sec.set(at(gap[1]), 'Step_High'); }
      else if (kind === 'Rafts' && two) put(...gap[0][0], 'Platform', dx * 4, dz * 4, slide(dx * 7, dz * 7, 0, 7, ph), 0, F);
      else if (kind === 'Drifters') gap.forEach((g, j) => { const o = -1.8; put(g[0][0], g[0][1], 'Platform', dx * 5 * g[1] + (tr ? 0 : o), dz * 5 * g[1] + (tr ? o : 0), slide(tr ? 0 : 3.6, tr ? 3.6 : 0, 0, 4, ph + j * .25), 0, F); });
      else if (kind === 'Falling') gap.forEach((g, j) => over(g, 'Platform', { k: 'fall', T: 7, ph: ph + j * .4 }, F, 0));
      else { const L = two ? pick([['Step_Low', 'Step_Mid'], ['Step_Mid', 'Step_High'], ['Step_Mid', 'Step_Mid'], ['Step_Low', 'Step_Low']]) : [pick(['Step_Low', 'Step_Mid'])]; gap.forEach((g, j) => sec.set(at(g), L[j])); }
      // what was just put in the gap, as stops
      const rides = moving.map((o, i) => [o, i]).filter(([o]) => o.own && !o.seen); rides.forEach(([o]) => { o.seen = true; });
      for (const [j, [t, s]] of gap.entries()) { const n = sec.get(at([t, s])), a = dx * 5 * s, b = dz * 5 * s; if (n === 'Pool') { const r = kind === 'Rafts' && two ? (j ? null : rides[0]) : kind === 'Lift' ? rides[0] : rides[j]; if (r) stop(t[0], t[1], a, b, 0, 4.5, r[1]); } else stop(t[0], t[1], a, b, { Step_Mid: 3, Step_High: 6 }[n] || 0, /Bridge/.test(n) ? 7.5 : 4.5); }
      stop(q[0], q[1], 0, 0, 0, land(...q) ? 22.5 : 7.5); }
  } else {
    const ax = Math.abs(to[0] - from[0]) > Math.abs(to[1] - from[1]) ? 1 : 0, second = R() < .4 ? pick(YARD) : kind;   // walk along x: everything is laid out a quarter turn round
    for (let u = 0; u < w; u++) for (let v = 0; v < h; v++) { if (land(u, v)) continue; const p = (n, a, b, m, y) => put(u, v, n, ax ? b : a, ax ? -a : b, m, ax, y); YARDS[(u + v) % 2 ? second : kind](p, R(), R); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) sec.set(S(u * 3 + a, v * 3 + b), 'Yard'); }
  }
  // a flag in a corner of the first tile, or the start pad; an arch at the very end
  const [bx, bz] = D[rm.door], o = rm.gap.includes(2) ? -1 : 1, cx = bx || o, cz = bz || o;   // beside the doorway, not in it
  if (rm.n === 0) put(from[0], from[1], 'Start_Pad', 0, 0); else put(from[0], from[1], 'Checkpoint', cx * 4.5, cz * 5);
  if (rm.last) { const l = way.length > 1 ? dirOf(way[way.length - 2], way[way.length - 1]) : 0; put(to[0], to[1], 'Finish_Arch', 0, 0, null, l % 2); }
  return { kind, pool, sec, still, moving, stops };
}
