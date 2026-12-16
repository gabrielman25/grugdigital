// A world of zones. Each zone is a square: open ground and rooms first, then scenery in every pocket left over,
// then one flat wall round the whole square. Gates through the walls join it to the next.
import { fill, DIR } from './border.js';
export const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const turnTo = (canon, want) => { for (let r = 0; r < 4; r++) { let ok = true; for (let i = 0; i < 4; i++) if (want[(i + 3 * r) % 4] !== canon[i]) ok = false; if (ok) return r; } return -1; };
// the only things set down outdoors: a few that say what the place is. No stalls, chests or piles: that ground belongs to the game
export const SETTING = { Dungeon: ['Rubble', 'Pillar', 'Knight_Statue'], Temple: ['Column', 'Palm_Planter', 'Brazier', 'Urns', 'Obelisk'], House: ['Indoor_Tree'], Crypt: ['Grave_Stones', 'Lava_Brazier', 'Open_Coffin'], Sunken: ['Coral_Garden', 'Broken_Column', 'Reed_Planter', 'Lantern_Pillar'],
  Palace: ['Column', 'King_Statue'], Factory: ['Tank', 'Pipes', 'Smoke_Stack', 'Machine'], Frost: ['Snowy_Spruce', 'Snowman', 'Ice_Pillar', 'Crystals'], Jungle: ['Totem', 'Overgrown_Pillar', 'Palm', 'Stone_Head', 'Fern_Bed'], Space: ['Satellite_Dish', 'Cargo'], Candy: ['Lollipop', 'Cupcake', 'Candy_Cane'],
  Volcano: ['Basalt_Columns', 'Ember_Tree', 'Cooled_Rubble', 'Lava_Spring'], Western: ['Barrels', 'Cactus_Pot'], Farm: ['Hay_Stack', 'Pumpkin_Display', 'Crop_Bed'], Sakura: ['Blossom_Tree', 'Stone_Lantern', 'Koi_Pond'], Pirate: ['Rum_Barrels', 'Cannon', 'Mast', 'Cargo_Net'],
  Mushroom: ['Red_Mushroom', 'Brown_Mushroom', 'Mossy_Log', 'Fairy_Ring'], Crystal: ['Amethyst_Cluster', 'Prism_Pillar'], Haunted: ['Dead_Tree', 'Pumpkin_Stack', 'Tombs'], Cloud: ['Cloud_Puff', 'Star_Lamp'] };
const PATHS = [['P-P-', 'Path'], ['PP--', 'Path_Corner'], ['-PPP', 'Path_T'], ['PPPP', 'Path_Cross'], ['--P-', 'Path_End']];
export function world(sd, want, min, max, THEMES, INT, SC, scenery = true, opt = {}) {
  const { rooms: roomy = 1, props: busy = 1, islands = 1, gates: shut = false, extra = [], like = [] } = opt;   // how many rooms, how full the ground is, islands of scenery, closed gates, a theme's own props
  const R = rand(sd), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = a => a[Math.floor(R() * a.length)], K = (x, z) => x + ',' + z;
  const zones = [], cell = new Map(), out = [], gates = [], put = (src, t, n, x, z, r = 0, y = 0) => out.push(y || !r ? { src, t, n, x, z, r, y } : { src, t, n: n + '_' + r * 90, x, z, r: 0, y });
  const left = THEMES.map((_, i) => i).filter(i => !want.includes(i)), theme = i => want[i] >= 0 ? want[i] : left.length ? left.splice(Math.floor(R() * left.length), 1)[0] : ri(0, THEMES.length - 1);
  const add = (x, z, o) => { const c = { x, z, p: ['-', '-', '-', '-'], ...o }; cell.set(K(x, z), c); return c; }, get = (x, z) => cell.get(K(x, z));
  // each square and the open ground in it: one big area, and in the larger squares a second that runs into it
  const plans = want.map((_, i) => { const s = ri(min, max), q = { i, t: theme(i), s, w: s, h: s, open: [] }, w = s < 5 ? s : ri(Math.ceil(s * .55), Math.max(Math.ceil(s * .55), s - 3)), h = s < 5 ? s : ri(Math.ceil(s * .55), Math.max(Math.ceil(s * .55), s - 3)), x = ri(s > w + 1 ? 1 : 0, Math.max(0, s - w - 1)), z = ri(s > h + 1 ? 1 : 0, Math.max(0, s - h - 1)); q.open.push({ x, z, w, h });
    if (s > 8) for (let n = 0; n < 2; n++) { const a = ri(3, Math.ceil(s * .45)), b = ri(3, Math.ceil(s * .45)), u = ri(1, s - a - 1), v = ri(1, s - b - 1), o = q.open[0], ox = Math.min(u + a, o.x + o.w) - Math.max(u, o.x), oz = Math.min(v + b, o.z + o.h) - Math.max(v, o.z); if (ox > 1 && oz > 1) q.open.push({ x: u, z: v, w: a, h: b }); } return q; });
  const isOpen = (q, a, b) => q.open.some(o => a >= o.x && b >= o.z && a < o.x + o.w && b < o.z + o.h), hit = (x, z, s) => zones.some(q => x - 1 < q.x + q.s + 1 && q.x - 1 < x + s + 1 && z - 1 < q.z + q.s + 1 && q.z - 1 < z + s + 1);
  // squares stand wall to wall, lined up on an edge or their middles; the gate goes where both have ground behind it
  const line = (c, i, v) => { for (let j = 0; j < c.s; j++) if (v ? isOpen(c, i, j) : isOpen(c, j, i)) return true; return false; };
  const beside = (a, q, d, off) => { const v = d % 2 === 0, x = v ? a.x + off : d === 1 ? a.x + a.s + 2 : a.x - q.s - 2, z = v ? (d === 2 ? a.z + a.s + 2 : a.z - q.s - 2) : a.z + off; if (hit(x, z, q.s)) return null;
    const L = []; for (let i = 0; i < a.s; i++) { const j = i - off; if (j >= 0 && j < q.s && line(a, i, v) && line(q, j, v)) L.push(i); } if (!L.length) return null;
    const i = pick(L); return { x, z, d, from: v ? { d, gx: a.x + i, gz: d === 2 ? a.z + a.s : a.z - 1 } : { d, gx: d === 1 ? a.x + a.s : a.x - 1, gz: a.z + i } }; };
  // zones huddle together instead of running off in a line: of a few places that fit, take one that keeps the map compact
  const arrange = wild => { zones.length = 0; let way = ri(0, 3); const home = way;
    for (const q of plans) { if (!q.i) { q.x = q.z = 0; zones.push(q); continue; } const a = zones[q.i - 1], C = [];
      for (let n = 0; n < 300 && C.length < (wild ? 1 : 9); n++) { const d = wild ? (n > 220 ? home : R() < .5 ? way : (way + pick([1, 3])) % 4) : ri(0, 3); if (wild && d === (home + 2) % 4) continue; const c = beside(a, q, d, n > 60 ? ri(1 - q.s, a.s - 1) : pick([0, a.s - q.s, Math.round((a.s - q.s) / 2)])); if (c) C.push(c); else if (!wild && n > 120 && !C.length) break; }
      if (!C.length) return false; let best = C[0], low = 1e9;
      if (!wild) for (const c of C) { const all = [...zones, { x: c.x, z: c.z, s: q.s }], w = Math.max(...all.map(o => o.x + o.s)) - Math.min(...all.map(o => o.x)), h = Math.max(...all.map(o => o.z + o.s)) - Math.min(...all.map(o => o.z)), v = Math.max(w, h) + .25 * Math.min(w, h) + R() * q.s * .7; if (v < low) { low = v; best = c; } }
      q.x = best.x; q.z = best.z; q.from = best.from; way = best.d; zones.push(q); }
    return true; };
  let set = false; for (let n = 0; n < 40 && !set; n++) set = arrange(false); for (let n = 0; n < 40 && !set; n++) set = arrange(true);
  for (const q of zones) for (let a = 0; a < q.s; a++) for (let b = 0; b < q.s; b++) if (isOpen(q, a, b)) add(q.x + a, q.z + b, { t: q.t, q, k: 'ground' });
  // a gate is two wall squares deep, one in each wall, with a lane to the ground on both sides
  for (const q of zones) if (q.from) { const a = zones[q.i - 1], { d, gx, gz } = q.from, [dx, dz] = DIR[d], b = (d + 2) % 4, A = add(gx, gz, { t: a.t, q: a, k: 'gate' }), B = add(gx + dx, gz + dz, { t: q.t, q, k: 'gate' }); for (const c of [A, B]) c.p[d] = c.p[b] = 'P'; gates.push(A, B);
    const lane = (Q, x, z, sx, sz, f, g) => { for (;;) { let c = get(x, z); if (c && c.k === 'ground') { c.p[f] = 'P'; (Q.stops ||= []).push(c); break; } if (!c) c = add(x, z, { t: Q.t, q: Q, k: 'lane' }); c.p[f] = c.p[g] = 'P'; x += sx; z += sz; } }; lane(a, gx - dx, gz - dz, -dx, -dz, d, b); lane(q, gx + 2 * dx, gz + 2 * dz, dx, dz, b, d); }
  // every zone keeps one big clear space: the largest block of ground, up to about half of it, that leaves the rest in one piece
  for (const q of zones) {
    const at = (a, b) => { const c = get(q.x + a, q.z + b); return c && c.k === 'ground' ? c : null; }, G = [], S = Array.from({ length: q.s + 1 }, () => new Int32Array(q.s + 1));
    for (let a = 0; a < q.s; a++) for (let b = 0; b < q.s; b++) { const c = at(a, b); if (c) G.push(c); S[a + 1][b + 1] = S[a][b + 1] + S[a + 1][b] - S[a][b] + (c && !c.p.includes('P') ? 1 : 0); }
    const sizes = []; for (let w = 1; w <= q.s; w++) for (let h = 1; h <= q.s; h++) if (w * h <= G.length * .64 && Math.max(w, h) <= Math.min(w, h) * 1.7 + .5) sizes.push([w, h, w * h + R()]); sizes.sort((a, b) => b[2] - a[2]);
    for (const [w, h] of sizes) { const C = []; for (let a = 0; a + w <= q.s; a++) for (let b = 0; b + h <= q.s; b++) if (S[a + w][b + h] - S[a][b + h] - S[a + w][b] + S[a][b] === w * h) C.push([a, b]);
      for (let n = 0; n < 8 && C.length && !q.clear; n++) { const [a, b] = C.splice(Math.floor(R() * C.length), 1)[0], x = q.x + a, z = q.z + b, inn = c => c.x >= x && c.z >= z && c.x < x + w && c.z < z + h, rest = G.filter(c => !inn(c)); if (!rest.length) continue;
        const seen = new Set([rest[0]]), Q = [rest[0]]; while (Q.length) { const c = Q.pop(); for (const d of DIR) { const m = get(c.x + d[0], c.z + d[1]); if (m && m.q === q && m.k === 'ground' && !inn(m) && !seen.has(m)) { seen.add(m); Q.push(m); } } } if (seen.size !== rest.length) continue;
        q.clear = { x, z, w, h }; for (const c of G) if (inn(c)) c.clear = true; }
      if (q.clear) break; }
  }
  // rooms, each with its doorway on the open ground
  let rooms = 0; const floors = THEMES.map((_, t) => INT.filter(m => m.k === t && m.e === 'OOOO' && /Floor_/.test(m.name)).map(m => m.name.slice(THEMES[t].length + 1))), feat = THEMES.map((_, t) => INT.filter(m => m.k === t && m.e === 'WOOO' && !/_(Wall|Wall_Light|Hall_T)$/.test(m.name)).map(m => m.name.slice(THEMES[t].length + 1))[0]), fur = THEMES.map((_, t) => INT.filter(m => m.k === t && m.f));
  for (const q of zones) {
    const n = q.s < 5 ? 0 : Math.round((q.s * q.s / 20 + R()) * roomy), G = [...cell.values()].filter(c => c.q === q && c.k === 'ground'); q.rooms = 0;
    for (let j = 0; j < 160 && q.rooms < n; j++) {
      const g = pick(G), d = ri(0, 3), v = d % 2 === 0, big = q.s > 10 ? 4 : 3, w = ri(2, big), h = ri(2, big); if (g.p.includes('P') || g.door) continue;
      const dx = g.x + DIR[d][0], dz = g.z + DIR[d][1], o = ri(0, (v ? w : h) - 1), x = v ? dx - o : d === 1 ? dx : dx - w + 1, z = v ? (d === 2 ? dz : dz - h + 1) : dz - o; if (x < q.x || z < q.z || x + w > q.x + q.s || z + h > q.z + q.s) continue;
      let ok = true; for (let a = 0; a < w && ok; a++) for (let b = 0; b < h; b++) if (get(x + a, z + b)) { ok = false; break; } if (!ok) continue;
      const rm = { t: q.t, floor: R(), used: new Set(), w, h }; q.rooms++; rooms++;
      for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) add(x + a, z + b, { t: q.t, q, k: 'room', room: rm, e: [b > 0, a < w - 1, b < h - 1, a > 0].map(y => y ? 'O' : 'W') });
      get(dx, dz).e[(d + 2) % 4] = 'D'; g.door = true; if (!g.clear) { g.p[d] = 'P'; (q.stops ||= []).push(g); }   // a room on the clear space opens straight onto it
    }
  }
  // paths: every gate and doorway leads to the middle of its zone
  for (const q of zones) {
    const e = q.clear || { x: q.x, z: q.z, w: q.s, h: q.s }, mx = e.x + (e.w - 1) / 2, mz = e.z + (e.h - 1) / 2; let hub, near = 1e9; for (const c of cell.values()) if (c.q === q && c.k === 'ground' && !c.clear) { const v = Math.hypot(c.x - mx, c.z - mz); if (v < near) { near = v; hub = c; } }
    q.hub = hub; hub.hub = true;
    for (const s of q.stops || []) { if (s === hub) continue; const dist = new Map([[s, 0]]), prev = new Map(), Q = [s];
      while (Q.length) { let m = 0; for (let i = 1; i < Q.length; i++) if (dist.get(Q[i]) < dist.get(Q[m])) m = i; const c = Q.splice(m, 1)[0]; if (c === hub) break;
        for (let d = 0; d < 4; d++) { const n = get(c.x + DIR[d][0], c.z + DIR[d][1]); if (!n || n.q !== q || n.k !== 'ground' || n.clear) continue; const v = prev.get(c), ns = dist.get(c) + (c.p[d] === 'P' ? .25 : 1) + (v && v.d !== d ? .35 : 0); if (!dist.has(n) || ns < dist.get(n) - 1e-9) { if (!dist.has(n)) Q.push(n); dist.set(n, ns); prev.set(n, { c, d }); } } }
      for (let c = hub; c !== s;) { const { c: a, d } = prev.get(c); a.p[d] = 'P'; c.p[(d + 2) % 4] = 'P'; c = a; } }
  }
  // small islands of scenery in the open ground
  const plain = c => c && c.k === 'ground' && !c.clear && !c.p.includes('P') && !c.hub;
  for (const q of zones) { const G = [...cell.values()].filter(c => c.q === q && c.k === 'ground'); for (let n = Math.floor(G.length / 18 * islands), j = 0; n > 0 && j < 80; j++) { const c = pick(G); let ok = plain(c) && cell.get(K(c.x, c.z)) === c && Math.max(Math.abs(c.x - q.hub.x), Math.abs(c.z - q.hub.z)) > 1; for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1; b++) { const m = get(c.x + a, c.z + b); if (!m || m.k !== 'ground' || m.clear) { ok = false; break; } } if (ok) { cell.delete(K(c.x, c.z)); n--; } } }
  // pieces
  const dress = THEMES.map((n, t) => [...(extra[t] || []).map(q => ({ src: 'z', n: q })), ...[...new Set((like[t] || [n]).flatMap(l => SETTING[l] || []))].map(q => INT.find(m => m.k === t && m.name === n + '_' + q)).filter(Boolean).map(m => ({ src: 'i', n: m.name.slice(n.length + 1), wall: m.f === 'wall' }))]);
  for (const q of zones) {   // at the edge of the ground, backs to the scenery, well apart
    const E = [...cell.values()].filter(c => c.q === q && plain(c) && !c.door).map(c => [c, [0, 1, 2, 3].filter(d => !get(c.x + DIR[d][0], c.z + DIR[d][1]))]).filter(e => e[1].length), set = []; let last;
    for (let n = Math.round(q.s / 3 * busy), j = 0; n > 0 && j < 60 && E.length && dress[q.t].length; j++) { const [c, back] = pick(E); if (set.some(o => Math.hypot(o.x - c.x, o.z - c.z) < 2.5)) continue; let p = pick(dress[q.t]); if (p === last) p = pick(dress[q.t]); last = p; set.push(c); c.prop = { ...p, r: (4 - pick(back)) % 4 }; n--; }
  }
  for (const c of cell.values()) {
    const t = c.t;
    if (c.k === 'room') {
      const rm = c.room, e = c.e.join(''), n = [...e].filter(y => y !== 'O').length; let name, canon;
      if (!n) { name = floors[t][rm.floor < .4 ? 0 : 1]; canon = 'OOOO'; } else if (n === 1) { canon = e.includes('D') ? 'DOOO' : 'WOOO'; name = canon === 'DOOO' ? 'Doorway' : R() < .5 ? 'Wall' : R() < .5 ? 'Wall_Light' : feat[t]; }
      else if (!e.includes('D')) { canon = 'WOOW'; name = 'Corner'; } else { canon = turnTo('WOOD', c.e) >= 0 ? 'WOOD' : 'DOOW'; name = canon === 'WOOD' ? 'Corner_Doorway_Left' : 'Corner_Doorway_Right'; }
      put('i', t, name, c.x, c.z, n ? turnTo(canon, c.e) : 0);
      if (!e.includes('D') && R() < .8) { const wall = n > 0 && R() < .85, l = fur[t].filter(m => (m.f === 'wall') === wall && !rm.used.has(m.name)); if (l.length) { const m = pick(l); rm.used.add(m.name); const ws = [0, 1, 2, 3].filter(d => c.e[d] === 'W'), d = wall ? pick(ws) : ri(0, 3); put('i', t, m.name.slice(THEMES[t].length + 1), c.x, c.z, (4 - d) % 4, 3); } }
      continue;
    }
    if (c.k === 'gate') { put('z', t, 'Outer_Gate', c.x, c.z, turnTo('P-P-', c.p)); if (shut && gates.indexOf(c) % 2) put('z', t, 'Gate_Barrier', c.x, c.z, turnTo('P-P-', c.p), 3); continue; }
    if (c.p.includes('P')) { const [canon, name] = PATHS.find(([a]) => turnTo(a, c.p) >= 0); put('z', t, name, c.x, c.z, turnTo(canon, c.p)); continue; }
    if (c.clear) { put('z', t, 'Ground', c.x, c.z); continue; }
    put('z', t, R() < .42 ? pick(['Ground_Detail_1', 'Ground_Detail_2']) : 'Ground', c.x, c.z);
    if (c.prop) put(c.prop.src, t, c.prop.n, c.x, c.z, c.prop.r, 3);
  }
  const cells = [...cell.values()], B = scenery ? fill(cells, zones.map(q => ({ x: q.x, z: q.z, w: q.s, h: q.s, t: q.t })), R, SC, new Set(gates.map(g => K(g.x, g.z)))) : [];
  return { out, zones, gates, cells, rooms, border: B, tiles: zones.reduce((a, q) => a + q.s * q.s, 0) };
}
