// What is on the map while it is being edited. The ground, rooms and scenery come from the generator and stay put until someone
// takes hold of them; everything that stands on the ground is an item: { id, n, x, y, z, a, s } in studs and radians, and
//   w, h   for floors: how many sections across and deep. They lie on the grid and take the place of what was there
//   m      for moving things: how they move     lock   stays where it is
// Items are never changed, only replaced, so an undo step is just the old list.
import * as THREE from 'three';
const SEC = 15, K = (x, z) => x + ',' + z, Q = Math.PI / 2, Y = new THREE.Vector3(0, 1, 0);
export const isFlat = m => !!(m && m.f);
export function board({ BY, THEMES, theme, PROPS, mover, live, thin = () => false }) {
  const group = new THREE.Group(), B = { group, items: new Map(), base: [], gone: new Set(), next: 1, changed: () => {} };
  const pools = new Map(), movers = new Map(), M = new THREE.Matrix4(), P = new THREE.Vector3(), R = new THREE.Quaternion(), S = new THREE.Vector3(); let baseMeshes = [], covered = new Map();
  const packOf = n => n.startsWith('Props_') ? PROPS : BY.get(n).k, small = n => n.replace(/(Ground|Floor|Pool)_Large(_\d)?$/, '$1'), themeOf = n => THEMES.find(t => n.startsWith(t + '_')) || THEMES[0], flatBase = n => /_(Ground|Floor|Path|Pool|Step|Bridge)/.test(n) && !/Pool_(Wall|Corner)/.test(n);
  const got = new Map(); B.load = async names => { for (const k of new Set(names.map(packOf))) if (!got.has(k)) got.set(k, await theme(k)); }; B.packs = () => new Set([...got.keys()]); B.forget = () => { got.clear(); };
  const mesh = n => got.get(packOf(n)).get(n); B.packed = mesh;
  // ---- from the generator
  B.open = P0 => { B.items = new Map(); B.base = []; B.gone = new Set(); B.next = 1; const nm = o => o.full ? o.n : THEMES[o.t] + '_' + o.n;
    for (const o of [...P0.border, ...P0.out]) { const n = nm(o); if (o.y || o.full) { B.add({ n, x: +(o.x * SEC).toFixed(3), y: o.y || 0, z: +(o.z * SEC).toFixed(3), a: (o.r || 0) * Q, s: 1 }); continue; } B.base.push(base(n, o.x, o.z)); }
    for (const m of P0.moving) B.add({ n: m.name, x: m.at[0], y: m.at[1], z: m.at[2], a: m.turn * Q, s: 1, m: m.motion }); };
  const base = (n, x, z) => { const p = BY.get(n), w = Math.max(1, Math.round(p.size[0] / SEC)), h = Math.max(1, Math.round(p.size[2] / SEC)), c = []; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) c.push([Math.round(x - (w - 1) / 2) + i, Math.round(z - (h - 1) / 2) + j]); return { n, x, z, c }; };
  B.add = it => { const o = { ...it, id: it.id || 'i' + B.next++ }; B.items.set(o.id, o); return o; };
  // ---- saved and opened again
  B.save = () => ({ v: 1, next: B.next, base: B.base.map(b => [b.n, b.x, b.z]), gone: [...B.gone], items: [...B.items.values()] });
  B.restore = d => { B.base = d.base.map(b => base(...b)); B.gone = new Set(d.gone); B.next = d.next; B.items = new Map(d.items.map(i => [i.id, i])); };
  B.names = () => [...new Set([...B.base.flatMap(b => [b.n, small(b.n), themeOf(b.n) + '_Ground', themeOf(b.n) + '_Floor']), ...[...B.items.values()].map(i => i.n)])];
  // ---- floors: which section holds what, and the copy of the piece that faces the right way
  const faced = (n, a) => { const q = ((Math.round(a / Q) % 4) + 4) % 4; for (const r of [q, (q + 2) % 4]) { const v = r ? n + '_' + r * 90 : n; if (BY.has(v)) return v; } return n; };
  B.cellsOf = it => { const o = [], x0 = Math.round(it.x / SEC - (it.w - 1) / 2), z0 = Math.round(it.z / SEC - (it.h - 1) / 2); for (let i = 0; i < it.w; i++) for (let j = 0; j < it.h; j++) o.push([x0 + i, z0 + j]); return o; };
  B.snapFlat = it => ({ ...it, x: (Math.round(it.x / SEC - (it.w - 1) / 2) + (it.w - 1) / 2) * SEC, z: (Math.round(it.z / SEC - (it.h - 1) / 2) + (it.h - 1) / 2) * SEC });
  // what can be seen of the generated part once floors are laid over it and pieces are taken out of it
  function shown() { covered = new Map(); const at = new Map(); B.base.forEach((b, i) => b.c.forEach(c => at.set(K(...c), i)));
    for (const it of B.items.values()) if (isFlat(BY.get(it.n))) for (const c of B.cellsOf(it)) { const i = at.get(K(...c)); if (i === undefined || flatBase(B.base[i].n) || /_Border_/.test(B.base[i].n)) covered.set(K(...c), it.id); }
    const out = []; B.base.forEach((b, i) => { const cut = b.c.some(c => covered.has(K(...c))), gone = B.gone.has(i); if (!cut && !gone) { out.push([b.n, b.x, b.z, i]); return; } const t = themeOf(b.n), room = /_(Wall|Corner|Pool_Wall|Pool_Corner)/.test(b.n) && !/Outer_/.test(b.n); if (gone && /Outer_/.test(b.n)) return;
      const n = gone || /_Border_/.test(b.n) ? t + (room ? '_Floor' : '_Ground') : small(b.n); for (const c of b.c) if (!covered.has(K(...c))) out.push([n, c[0], c[1], gone || n !== b.n ? -1 : i]); }); return out; }
  B.ground = () => { for (const m of baseMeshes) { group.remove(m); m.dispose(); } baseMeshes = []; const by = new Map(); const all = shown(), far = all.length > 3500 ? 48 : 0; for (const s of all) { const k = far ? s[0] + '|' + Math.floor(s[1] / far) + '|' + Math.floor(s[2] / far) : s[0]; (by.get(k) || by.set(k, []).get(k)).push(s); }   // a big map is drawn in blocks of 720 studs, so what is out of view costs nothing
    for (const [k, l] of by) { const n = k.split('|')[0]; const p = mesh(n), mt = p.mats.back || p.mats.lit, im = new THREE.InstancedMesh(p.geo, mt, l.length); im.userData.mats = { ...p.mats, lit: mt }; im.userData.base = l.map(s => s[3]); im.castShadow = !/Outer_/.test(n); im.receiveShadow = true; l.forEach((s, i) => im.setMatrixAt(i, M.makeTranslation(s[1] * SEC, 0, s[2] * SEC))); im.computeBoundingSphere(); im.computeBoundingBox(); group.add(im); baseMeshes.push(im); } B.solid = null; };
  // ---- items. One instanced mesh for each kind of piece; things that move have a mesh of their own
  const nudge = it => 1 + (parseInt(it.id.slice(1), 10) % 11) * .0007;   // a hair bigger than its neighbour, so two that touch never flicker
  B.matrix = (it, m = new THREE.Matrix4()) => { const s = it.s * nudge(it); return m.compose(P.set(it.x, it.y, it.z), R.setFromAxisAngle(Y, it.a), S.set(s, s, s)); };
  function kind(n) { let e = pools.get(n); const l = [...B.items.values()].filter(i => !i.m && (isFlat(BY.get(n)) ? isFlat(BY.get(i.n)) && faced(i.n, i.a) === n : i.n === n)), flat = isFlat(BY.get(n)), list = []; for (const it of l) if (flat) { for (const c of B.cellsOf(it)) if (covered.get(K(...c)) === it.id) list.push([it, c]); } else list.push([it]);
    if (!list.length) { if (e) { group.remove(e); e.dispose(); pools.delete(n); } return; }
    if (!e || e.instanceMatrix.count < list.length) { if (e) { group.remove(e); e.dispose(); } const p = mesh(n); e = new THREE.InstancedMesh(p.geo, p.mats.lit, Math.ceil(list.length * 1.5) + 2); e.userData.mats = p.mats; e.castShadow = e.receiveShadow = true; e.frustumCulled = false; group.add(e); pools.set(n, e); }
    e.count = list.length; e.userData.ids = list.map(([it]) => it.id); list.forEach(([it, c], i) => e.setMatrixAt(i, c ? M.makeTranslation(c[0] * SEC, 0, c[1] * SEC) : B.matrix(it, M))); e.instanceMatrix.needsUpdate = true; e.computeBoundingSphere(); }
  const place = (g, it) => { g.position.set(it.x, it.y, it.z); g.rotation.y = it.a; g.scale.setScalar(it.s); };
  function move(id) { const it = B.items.get(id); let e = movers.get(id); if (!it || !it.m || (e && e.n !== it.n)) { if (e) { group.remove(e.g); live.splice(live.indexOf(e.l), 1); movers.delete(id); e = null; } } if (!it || !it.m) return; if (!e) { const g = mover(mesh(it.n), { at: [it.x, it.y, it.z], turn: 0, motion: it.m, name: it.n }), l = live[live.length - 1]; l.id = id; g.traverse(o => { o.userData.id = id; }); group.add(g); movers.set(id, e = { g, l, n: it.n }); } place(e.g, it); }
  B.hold = ids => { for (const [id, e] of movers) { const h = ids.has(id); if (h && !e.l.held) { e.l.o.position.set(0, 0, 0); e.l.o.rotation.set(0, 0, 0); } e.l.held = h; } };   // what is picked up stops moving
  // draw again whatever is different between two lists of items
  B.sync = (was, now) => { const N = new Set(); let floors = false; const see = it => { if (isFlat(BY.get(it.n))) { floors = true; } else if (it.m) N.add('*' + it.id); else N.add(it.n); }; for (const [id, it] of was) if (now.get(id) !== it) see(it); for (const [id, it] of now) if (was.get(id) !== it) see(it); B.items = now; if (floors) B.floors(); for (const n of N) n[0] === '*' ? move(n.slice(1)) : kind(n); };
  B.floors = () => { B.ground(); for (const n of new Set([...pools.keys()].filter(n => isFlat(BY.get(n))).concat([...B.items.values()].filter(i => isFlat(BY.get(i.n))).map(i => faced(i.n, i.a))))) kind(n); };
  B.draw = () => { for (const [, m] of pools) { group.remove(m); m.dispose(); } pools.clear(); for (const [, e] of movers) { group.remove(e.g); const i = live.indexOf(e.l); if (i >= 0) live.splice(i, 1); } movers.clear(); B.ground(); for (const n of new Set([...B.items.values()].filter(i => !i.m).map(i => isFlat(BY.get(i.n)) ? faced(i.n, i.a) : i.n))) kind(n); for (const it of B.items.values()) if (it.m) move(it.id); };
  B.put = it => { const was = B.items.get(it.id); B.items = new Map(B.items).set(it.id, it); if (isFlat(BY.get(it.n))) { const a = was && B.cellsOf(was) + '' + faced(was.n, was.a), b = B.cellsOf(it) + '' + faced(it.n, it.a); if (a !== b) B.floors(); } else if (it.m) move(it.id); else kind(it.n); };   // while it is being dragged
  // ---- what is under a ray: an item, or a generated piece
  B.pick = (ray, all) => { const L = [...pools.values(), ...[...movers.values()].map(e => e.g)], hit = ray.intersectObjects(L, true)[0], back = ray.intersectObjects(baseMeshes, false).find(h => !thin(h.point)); if (hit && (!back || hit.distance < back.distance + .4 || isFlat(BY.get(B.items.get(hit.object.userData.ids ? hit.object.userData.ids[hit.instanceId] : hit.object.userData.id)?.n)))) return { id: hit.object.userData.ids ? hit.object.userData.ids[hit.instanceId] : hit.object.userData.id, at: hit.point, hit }; return back ? { base: back.object.userData.base[back.instanceId], at: back.point, hit: back } : null; };
  // take a generated piece off the map so that it can be moved like anything else
  B.free = i => { const b = B.base[i]; if (!b || B.gone.has(i) || flatBase(b.n)) return null; const room = /_(Wall|Corner)(_|$)/.test(b.n) && !/Outer_/.test(b.n); let n = b.n, a = 0, x = b.x * SEC, z = b.z * SEC, y = 0; const q = n.match(/_(90|180|270)$/); if (room || (q && BY.has(n.replace(/_(90|180|270)$/, '')) && !/_Border_/.test(n))) { if (q) { n = n.replace(/_(90|180|270)$/, ''); a = +q[1] / 180 * Math.PI; } if (room) { const t = themeOf(n); n = t + '_Standing_' + n.slice(t.length + 1); if (!BY.has(n)) return null; y = 3; if (!/Corner/.test(n)) { const d = -6; x += d * Math.sin(a); z += d * Math.cos(a); } } } else if (/Pool_/.test(n)) return null;
    B.gone = new Set(B.gone).add(i); return { n, x, y, z, a, s: 1 }; };
  B.list = () => [...B.items.values()]; B.boxes = () => { const out = shown().map(([n, x, z], i) => ['b' + i, n, x * SEC, 0, z * SEC, 0, 1]); for (const it of B.items.values()) if (!it.m) { if (isFlat(BY.get(it.n))) { for (const c of B.cellsOf(it)) if (covered.get(K(...c)) === it.id) out.push([it.id + ':' + c, faced(it.n, it.a), c[0] * SEC, 0, c[1] * SEC, 0, 1]); } else out.push([it.id, it.n, it.x, it.y, it.z, it.a, it.s]); } return out; };
  return B;
}
