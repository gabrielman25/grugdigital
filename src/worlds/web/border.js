// Sections are never turned: a piece that has to face another way has its own copy (Wall_90, Wall_180, Wall_270), so textures run on from one to the next.
// Fill a plot: scenery in every pocket the rooms leave empty, then one flat wall all the way round it.
export const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
// cells: [{ x, z, t }] already in use. plots: [{ x, z, w, h, t }] in sections. SC[t]: names of the theme's scenery by height. gates: keys of wall squares that are gates
export function fill(cells, plots, R, SC, gates = new Set()) {
  const K = (x, z) => x + ',' + z, used = new Map(cells.map(c => [K(c.x, c.z), c])), pocket = new Map(), out = [], walls = [], pick = a => a[Math.floor(R() * a.length)], edge = (p, x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (!p.own(x + a, z + b)) return true; return false; };   // a zone that was drawn has its wall inside its own outline
  for (const p of plots) for (let a = 0; a < p.w; a++) for (let b = 0; b < p.h; b++) { const x = p.x + a, z = p.z + b, k = K(x, z); if (p.own && (!p.own(x, z) || edge(p, x, z))) continue; if (!used.has(k)) pocket.set(k, { x, z, t: p.t, p, d: 9 }); }
  for (const n of pocket.values()) { let e = 1e9; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const c = used.get(K(n.x + a, n.z + b)); if (!c) continue; n.d = Math.min(n.d, Math.max(Math.abs(a), Math.abs(b))); const q = a * a + b * b; if (q < e) { e = q; if (n.p.t < 0) n.t = c.t; } } if (n.t < 0) { let best = 1e9; for (const c of cells) { const q = (c.x - n.x) ** 2 + (c.z - n.z) ** 2; if (q < best) { best = q; n.t = c.t; } } } }
  // a landmark's front is its north side: turn it towards the nearest ground
  const front = n => { let best = 1e9, d = 0; for (const c of cells) { const a = c.x - n.x - .5, b = c.z - n.z - .5, q = a * a + b * b; if (q < best) { best = q; d = Math.abs(a) > Math.abs(b) ? (a > 0 ? 1 : 3) : b > 0 ? 2 : 0; } } return (4 - d) % 4; };
  // landmarks first: any clear 2 x 2, well apart
  const done = new Set(), big = [];
  for (const n of [...pocket.values()].map(n => [R(), n]).sort((a, b) => a[0] - b[0]).map(q => q[1])) { if (big.some(b => Math.hypot(b.x - n.x, b.z - n.z) < 4.2)) continue; const q = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => pocket.get(K(n.x + a, n.z + b))); if (q.some(c => !c || c.p !== n.p || c.t !== n.t)) continue; big.push(n); if (R() < .3) continue;
    q.forEach(c => done.add(K(c.x, c.z))); let v = SC[n.t].Mark[(big.filter(b => b.t === n.t).length) % SC[n.t].Mark.length]; const way = v + '_' + front(n) * 90; if ((SC[n.t].Turn || []).includes(way)) v = way; out.push({ t: n.t, n: v, x: n.x + .5, z: n.z + .5, r: 0, b: 2 }); }
  const last = new Map();
  for (const n of pocket.values()) { if (done.has(K(n.x, n.z))) continue; const S = SC[n.t], p = R(); let L = n.d === 1 ? (p < .8 ? S.Low : S.Mid) : n.d === 2 ? (p < .55 ? S.Mid : S.High) : p < .35 ? S.Mid : S.High; if (!L.length) L = S.Mid;
    let v = pick(L); for (let j = 0; j < 4 && (v === last.get(K(n.x - 1, n.z)) || v === last.get(K(n.x, n.z - 1))); j++) v = pick(L); last.set(K(n.x, n.z), v); out.push({ t: n.t, n: v, x: n.x, z: n.z, r: 0, b: 1 }); }
  const seen = new Set(); for (const p of plots) { const t = p.t < 0 ? p.wall : p.t;
    if (p.own) { for (let a = 0; a < p.w; a++) for (let b = 0; b < p.h; b++) { const x = p.x + a, z = p.z + b, k = K(x, z); if (!p.own(x, z) || !edge(p, x, z) || gates.has(k)) continue; const o = DIR.map(([u, v]) => p.own(x + u, z + v)), run = o[0] && o[2] && o[1] !== o[3] ? z : o[1] && o[3] && o[0] !== o[2] ? x : null; walls.push({ t, n: run !== null && ((run % 4) + 4) % 4 === 1 ? 'Outer_Wall_Light' : 'Outer_Wall', x, z, r: 0, b: 1, wall: true }); } continue; }
    for (let a = -1; a <= p.w; a++) for (let b = -1; b <= p.h; b++) { if (a >= 0 && b >= 0 && a < p.w && b < p.h) continue; const x = p.x + a, z = p.z + b, k = K(x, z); if (gates.has(k) || seen.has(k)) continue; seen.add(k); const s = a < 0 || a === p.w, u = b < 0 || b === p.h, i = s ? b : a, l = s ? p.h : p.w; walls.push({ t, n: !(s && u) && (i * 2 + 1 === l || i % 4 === 1) && i < l - 1 ? 'Outer_Wall_Light' : 'Outer_Wall', x, z, r: 0, b: 1, wall: true }); } }
  return [...out, ...walls];
}
