// An obstacle level: a chain of challenge rooms from start to finish. Lifted from the obstacles preview.
import { DIR } from './border.js'; import { rand, turnTo } from './zonegen.js';
export function level(seed, th, THEMES, LIST) {
const ROOMS = LIST.filter(m => m.cat === THEMES[0] && m.room).map(m => ({ n: m.name.slice(THEMES[0].length + 1), ...m.room })), OBH = LIST.filter(m => m.cat === THEMES[0] && m.e === 'OWOW').map(m => m.name.slice(THEMES[0].length + 1)), SI = { N: 0, E: 1, S: 2, W: 3 };
// a room's doorways after r quarter turns: the section just inside (from its top left) and the way out
function doorsOf(R, r) { const w = r % 2 ? R.h : R.w, h = r % 2 ? R.w : R.h; return R.doors.map(([s, i]) => { let d = SI[s], x = (s === 'N' || s === 'S' ? i + .5 : s === 'W' ? .5 : R.w - .5) - R.w / 2, z = (s === 'N' ? .5 : s === 'S' ? R.h - .5 : i + .5) - R.h / 2; for (let q = 0; q < r; q++) { [x, z] = [z, -x]; d = (d + 3) % 4; } return { x: Math.round(x + w / 2 - .5), z: Math.round(z + h / 2 - .5), d }; }); }
function layout(sd, th) {
  const R = rand(sd), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = a => a[Math.floor(R() * a.length)], mixed = th < 0 && R() < .35, base = th < 0 ? ri(0, THEMES.length - 1) : th, other = mixed ? (base + ri(1, THEMES.length - 1)) % THEMES.length : base;
  const want = ri(3, 6), K = (x, z) => x + ',' + z, START = ROOMS.find(m => m.n === 'Start_Room'), END = ROOMS.find(m => m.n === 'Finish_Room'), mids = ROOMS.filter(m => m !== START && m !== END); let best = null;
  for (let tryN = 0; tryN < 90; tryN++) {
    const used = new Map(), rooms = [], halls = [], bag = []; let cx = 0, cz = 0, d = -1, ok = true; const free = (x, z) => !used.has(K(x, z));
    const place = (M, x0, z0, r, t, inD) => { const w = r % 2 ? M.h : M.w, h = r % 2 ? M.w : M.h; for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) used.set(K(x0 + a, z0 + b), 'room'); rooms.push({ M, x: x0, z: z0, w, h, r, t }); const out = doorsOf(M, r).filter((_, i) => i !== inD)[0]; if (out) { cx = x0 + out.x + DIR[out.d][0]; cz = z0 + out.z + DIR[out.d][1]; d = out.d; } };
    const fit = (M, t) => { const o = []; for (let r = 0; r < 4; r++) doorsOf(M, r).forEach((q, i) => { if ((q.d + 2) % 4 === d) o.push([r, i, cx - q.x, cz - q.z]); }); while (o.length) { const [r, i, x0, z0] = o.splice(Math.floor(R() * o.length), 1)[0], w = r % 2 ? M.h : M.w, h = r % 2 ? M.w : M.h; let good = true; for (let a = 0; a < w && good; a++) for (let b = 0; b < h; b++) if (!free(x0 + a, z0 + b)) { good = false; break; } if (!good) continue;
        const out = doorsOf(M, r).filter((_, j) => j !== i)[0]; if (out && !free(x0 + out.x + DIR[out.d][0], z0 + out.z + DIR[out.d][1])) continue; place(M, x0, z0, r, t, i); return true; } return false; };
    const walk = () => { for (let n = pick([0, 1, 1, 2, 2, 3]); n > 0; n--) { const opt = [d, d, (d + 1) % 4, (d + 3) % 4].filter(e => free(cx + DIR[e][0], cz + DIR[e][1])); if (!opt.length || !free(cx, cz)) return; const e = pick(opt); used.set(K(cx, cz), 'hall'); halls.push({ x: cx, z: cz, from: (d + 2) % 4, to: e, t: base }); cx += DIR[e][0]; cz += DIR[e][1]; d = e; } };
    place(START, 0, 0, ri(0, 3), base, -1);
    for (let i = 0; i < want && ok; i++) { walk(); if (!bag.length) bag.push(...mids.map(m => [R(), m]).sort((a, b) => a[0] - b[0]).map(q => q[1])); let done = false; for (let j = 0; j < Math.min(7, bag.length) && !done; j++) if (fit(bag[j], R() < .5 ? base : other)) { bag.splice(j, 1); done = true; } ok = done; }
    if (ok) { walk(); ok = fit(END, base); } if (!ok) continue;
    const xs = rooms.flatMap(q => [q.x, q.x + q.w]), zs = rooms.flatMap(q => [q.z, q.z + q.h]), area = (Math.max(...xs) - Math.min(...xs)) * (Math.max(...zs) - Math.min(...zs)), fill = used.size / area; if (!best || fill > best.fill) best = { rooms, halls, fill, used }; if (best && tryN > 45) break;
  }
  const out = []; for (const h of best.halls) { const e = ['W', 'W', 'W', 'W']; e[h.from] = 'O'; e[h.to] = 'O'; const st = (h.from + 2) % 4 === h.to, n = st ? (R() < .55 ? pick(OBH) : R() < .5 ? 'Hall_Light' : 'Hall') : 'Hall_Corner'; out.push({ t: h.t, n, x: h.x + .5, z: h.z + .5, r: turnTo(st ? 'OWOW' : 'WOOW', e), e }); }
  for (const q of best.rooms) out.push({ t: q.t, n: q.M.n, x: q.x + q.w / 2, z: q.z + q.h / 2, r: q.r, M: q.M });
  const cells = best.halls.map(h => ({ x: h.x, z: h.z, t: h.t })); for (const q of best.rooms) for (let a = 0; a < q.w; a++) for (let b = 0; b < q.h; b++) cells.push({ x: q.x + a, z: q.z + b, t: q.t }); return { out, cells, rooms: best.rooms, halls: best.halls, mixed: mixed && best.rooms.some(q => q.t !== base), base };
}

  return layout(seed, th);
}
