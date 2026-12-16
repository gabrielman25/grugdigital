// A building: rooms and halls on a grid of sections. Lifted from the interiors preview.
import { DIR } from './border.js'; import { rand, turnTo } from './zonegen.js';
export function building(seed, th, THEMES, LIST, lo = 2, hi = 4) {
function layout(sd, th) { let best = null; for (let i = 0; i < 12; i++) { const p = draft(sd + i * 7919, th); if (!best || p.rooms > best.rooms) best = p; if (best.rooms >= 4) break; } return best; }
function draft(sd, th) {
  const R = rand(sd), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = a => a[Math.floor(R() * a.length)];
  const av = (lo + hi) / 2, W = Math.max(hi, ri(Math.round(av * 2.4), Math.round(av * 3.3))), H = Math.max(hi, ri(Math.round(av * 2.1), Math.round(av * 3))), cell = new Map(), K = (x, z) => x + z * 64, rooms = [], inB = (x, z) => x >= 0 && z >= 0 && x < W && z < H;
  const mixed = th < 0 && R() < .35, base = th < 0 ? ri(0, THEMES.length - 1) : th, pal = mixed ? [base, (base + ri(1, THEMES.length - 1)) % THEMES.length, (base + ri(1, THEMES.length - 1)) % THEMES.length] : [base];
  const want = ri(4, 8), gap = R() < .55 ? 0 : 1;
  for (let i = 0; i < 140 && rooms.length < want; i++) {
    const some = () => lo + Math.floor((hi - lo + 1) * Math.pow(R(), 1.35)), w = some(), h = some(), x = ri(0, W - w), z = ri(0, H - h);
    if (rooms.some(o => x < o.x + o.w + gap && o.x < x + w + gap && z < o.z + o.h + gap && o.z < z + h + gap)) continue;
    const rm = { id: rooms.length, x, z, w, h, t: pick(pal), floor: R() }; rooms.push(rm);
    for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) cell.set(K(x + a, z + b), { x: x + a, z: z + b, room: rm, e: [0, 1, 2, 3].map(d => (d === 0 ? b > 0 : d === 1 ? a < w - 1 : d === 2 ? b < h - 1 : a > 0) ? 'O' : 'W') });
  }
  const hall = (x, z) => { const k = K(x, z); if (!cell.has(k)) cell.set(k, { x, z, e: ['W', 'W', 'W', 'W'], t: base }); return cell.get(k); };
  const doors = r => { const o = []; for (const c of cell.values()) if (c.room === r) for (let d = 0; d < 4; d++) { const nx = c.x + DIR[d][0], nz = c.z + DIR[d][1], n = cell.get(K(nx, nz)); if (inB(nx, nz) && !(n && n.room) && (c.e[d] === 'D' || (c.e[d] === 'W' && !c.e.includes('D')))) o.push({ c, d, nx, nz }); } return o; };
  const through = (A, B) => { const o = []; for (const c of cell.values()) if (c.room === A) for (let d = 0; d < 4; d++) { const n = cell.get(K(c.x + DIR[d][0], c.z + DIR[d][1])); if (n && n.room === B) { if (c.e[d] === 'D') return true; if (!c.e.includes('D') && !n.e.includes('D')) o.push([c, n, d]); } } if (!o.length) return false; const [c, n, d] = pick(o); c.e[d] = 'D'; n.e[(d + 2) % 4] = 'D'; return true; };
  const join = (A, B) => { if (through(A, B)) return true;   // the shortest way round the rooms, happy to share a hall that is already there
    const from = doors(A), to = doors(B); if (!from.length || !to.length) return false;
    const dist = new Map(), prev = new Map(), goal = new Map(to.map(o => [K(o.nx, o.nz), o])), Q = []; for (const o of from) { const k = K(o.nx, o.nz), s = (o.c.e[o.d] === 'D' ? 0 : .6) + R() * .8; if (!dist.has(k) || dist.get(k) > s) { dist.set(k, s); prev.set(k, o); Q.push([s, o.nx, o.nz]); } }
    let end = null; while (Q.length) { let m = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[m][0]) m = i; const [s, x, z] = Q.splice(m, 1)[0], k = K(x, z); if (s > dist.get(k)) continue; if (goal.has(k)) { end = k; break; }
      for (let d = 0; d < 4; d++) { const nx = x + DIR[d][0], nz = z + DIR[d][1], nk = K(nx, nz), n = cell.get(nk); if (!inB(nx, nz) || (n && n.room)) continue; const ns = s + (n ? .45 : 1) + R() * .12; if (!dist.has(nk) || ns < dist.get(nk)) { dist.set(nk, ns); prev.set(nk, { k, d, x: nx, z: nz }); Q.push([ns, nx, nz]); } } }
    if (end === null) return false; const g = goal.get(end); g.c.e[g.d] = 'D'; hall(g.nx, g.nz).e[(g.d + 2) % 4] = 'O';
    for (let k = end; ;) { const p = prev.get(k); if (p.c) { p.c.e[p.d] = 'D'; hall(p.nx, p.nz).e[(p.d + 2) % 4] = 'O'; break; } const a = hall(p.x, p.z), b = cell.get(p.k) || hall(p.x - DIR[p.d][0], p.z - DIR[p.d][1]); a.e[(p.d + 2) % 4] = 'O'; b.e[p.d] = 'O'; k = p.k; }
    return true; };
  const mid = r => [r.x + r.w / 2, r.z + r.h / 2], far = (a, b) => Math.abs(mid(a)[0] - mid(b)[0]) + Math.abs(mid(a)[1] - mid(b)[1]), linked = new Set([0]);
  const left = new Set(rooms.slice(1).map(r => r.id));
  while (left.size) { let best = null; for (const a of linked) for (const b of left) { const f = far(rooms[a], rooms[b]); if (!best || f < best[0]) best = [f, a, b]; } const [, a, b] = best; left.delete(b);
    if (join(rooms[a], rooms[b]) || [...linked].some(q => join(rooms[q], rooms[b]))) linked.add(b); else for (const [k, c] of cell) if (c.room === rooms[b]) cell.delete(k); }
  for (let i = ri(0, 2); i > 0 && linked.size > 2; i--) { const a = pick([...linked]), b = pick([...linked]); if (a !== b) join(rooms[a], rooms[b]); }
  for (let i = ri(0, 3); i > 0; i--) { const hs = [...cell.values()].filter(c => !c.room); if (!hs.length) break; const c = pick(hs), d = ri(0, 3), nx = c.x + DIR[d][0], nz = c.z + DIR[d][1]; if (inB(nx, nz) && !cell.has(K(nx, nz))) { hall(nx, nz).e[(d + 2) % 4] = 'O'; c.e[d] = 'O'; } }
  // pieces
  const out = [], put = (t, n, x, z, r, y = 0) => out.push(y || !r ? { t, n: THEMES[t] + '_' + n, x, z, r, y } : { t, n: THEMES[t] + '_' + n + '_' + r * 90, x, z, r: 0, y }), of = t => LIST.filter(m => m.k === t), F = THEMES.map((_, t) => of(t).filter(m => m.f)), floors = THEMES.map((_, t) => of(t).filter(m => m.e === 'OOOO' && /Floor_/.test(m.name)).map(m => m.name.slice(THEMES[t].length + 1))), feat = THEMES.map((_, t) => of(t).filter(m => m.e === 'WOOO' && !/_(Wall|Wall_Light|Hall_T)$/.test(m.name)).map(m => m.name.slice(THEMES[t].length + 1))[0]);
  for (const c of cell.values()) {
    const e = c.e.join(''), n = [...e].filter(q => q !== 'O').length;
    if (c.room) {
      const t = c.room.t, used = c.room.used ||= new Set(); let name, canon;
      if (n === 0) { name = c.room.floor < .3 ? floors[t][0] : R() < .18 ? floors[t][3] : floors[t][c.room.floor < .7 ? 1 : 2]; canon = 'OOOO'; }
      else if (n === 1) { canon = e.includes('D') ? 'DOOO' : 'WOOO'; name = canon === 'DOOO' ? 'Doorway' : R() < .55 ? 'Wall' : R() < .55 ? 'Wall_Light' : feat[t]; }
      else if (!e.includes('D')) { canon = 'WOOW'; name = 'Corner'; } else { canon = turnTo('WOOD', c.e) >= 0 ? 'WOOD' : 'DOOW'; name = canon === 'WOOD' ? 'Corner_Doorway_Left' : 'Corner_Doorway_Right'; }
      const r = turnTo(canon, c.e); put(t, name, c.x, c.z, n ? r : 0);
      if (!e.includes('D') && !/Pool/.test(name) && R() < (n === 0 ? (c.room.w * c.room.h > 16 ? .45 : .85) : n === 2 ? .7 : .55)) {
        const wall = n > 0 && R() < .85, list = F[t].filter(m => (m.f === 'wall') === wall && !used.has(m.name)); if (!list.length) { used.clear(); list.push(...F[t].filter(m => (m.f === 'wall') === wall)); } if (list.length) { const m = pick(list); used.add(m.name); const w = [0, 1, 2, 3].filter(d => c.e[d] === 'W'), d = wall ? pick(w) : ri(0, 3); put(t, m.name.slice(THEMES[t].length + 1), c.x, c.z, (4 - d) % 4, 3); } }
    } else {
      const o = 4 - n; let name, canon; if (o === 1) { name = 'Hall_End'; canon = 'WWOW'; } else if (o === 4) { name = 'Hall_Cross'; canon = 'OOOO'; } else if (o === 3) { name = 'Hall_T'; canon = 'WOOO'; } else if (c.e[0] === c.e[2]) { name = (c.x + c.z) % 2 ? 'Hall_Light' : 'Hall'; canon = 'OWOW'; } else { name = 'Hall_Corner'; canon = 'WOOW'; }
      put(c.t, name, c.x, c.z, turnTo(canon, c.e)); }
  }
  return { out, list: rooms.filter(q => linked.has(q.id)), cells: [...cell.values()].map(c => ({ ...c, t: c.room ? c.room.t : c.t })), rooms: linked.size, mixed, base };
}

  return layout(seed, th);
}
