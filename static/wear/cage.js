/* Roblox's fitting cage, read out of Roblox's own mannequin file in the visitor's browser. Nothing of Roblox's is on this site or in this repo: their terms keep
   their content for use on Roblox, so the visitor gets the file from Roblox's page (create.roblox.com/docs/avatar/resources) once and drops it in here.
     await readFile(ArrayBuffer of ClassicMannequin_With-Cages.fbx, or of the .zip it comes in) -> plain data for readCage() in ugc.js
   P, F, uv: the cage exactly as it is in the file. Q: the same cage laid over the square avatar our clothes are cut on. S: which limbs each point belongs to.
   J: the R15 joints, worked out from where the mannequin's limbs meet. A: the two attachment points clothes use. No DOM; runs in Node too. */
const inflate = async (b, how = 'deflate') => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream(how))).arrayBuffer()), text = (b, a, z) => { let s = ''; for (; a < z; a++) s += String.fromCharCode(b[a]); return s; };
export class WrongFile extends Error {}

/* ---- a zip: the first file whose name says it is the mannequin ---- */
async function unzip(buf) {
  const b = new Uint8Array(buf), v = new DataView(buf); let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new WrongFile('zip'); let p = v.getUint32(e + 16, true); const all = [];
  for (let i = v.getUint16(e + 10, true); i--;) { if (v.getUint32(p, true) !== 0x02014b50) break; const n = v.getUint16(p + 28, true); all.push({ how: v.getUint16(p + 10, true), size: v.getUint32(p + 20, true), at: v.getUint32(p + 42, true), name: text(b, p + 46, p + 46 + n) }); p += 46 + n + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  const fbx = all.filter(f => /\.fbx$/i.test(f.name) && !/__MACOSX/.test(f.name)), f = fbx.find(f => /classic/i.test(f.name)); if (!f) throw new WrongFile('name');
  const s = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true), d = b.slice(s, s + f.size); return (f.how ? await inflate(d, 'deflate-raw') : d).buffer;
}

/* ---- a binary FBX: only the meshes ---- */
async function meshes(buf) {
  const b = new Uint8Array(buf), v = new DataView(buf); if (text(b, 0, 18) !== 'Kaydara FBX Binary') throw new WrongFile('fbx'); const big = v.getUint32(23, true) >= 7500, later = []; let p = 27;
  const num = () => { const n = big ? Number(v.getBigUint64(p, true)) : v.getUint32(p, true); p += big ? 8 : 4; return n; };
  const prop = () => { const t = String.fromCharCode(b[p++]); let r; switch (t) { case 'Y': r = v.getInt16(p, true); p += 2; return r; case 'C': return b[p++]; case 'I': r = v.getInt32(p, true); p += 4; return r; case 'F': r = v.getFloat32(p, true); p += 4; return r; case 'D': r = v.getFloat64(p, true); p += 8; return r; case 'L': r = v.getBigInt64(p, true); p += 8; return r; case 'S': case 'R': { const l = v.getUint32(p, true); p += 4 + l; return t === 'S' ? text(b, p - l, p) : null; } }
    const n = v.getUint32(p, true), packed = v.getUint32(p + 4, true), c = v.getUint32(p + 8, true); p += 12; const o = { t, n, packed, d: b.slice(p, p + c), v: null }; p += c; later.push(o); return o; };
  const node = () => { const end = num(), n = num(); num(); const l = b[p++], name = text(b, p, p + l); p += l; if (!end) return null; const props = [], kids = []; for (let i = 0; i < n; i++) props.push(prop()); while (p < end) { const k = node(); if (!k) break; kids.push(k); } p = end; return { name, props, kids }; };
  const top = []; while (p < b.length - 160) { const k = node(); if (!k) break; top.push(k); }
  await Promise.all(later.map(async o => { if (!'dfi'.includes(o.t)) return; const d = o.packed ? await inflate(o.d) : o.d; o.v = new { d: Float64Array, f: Float32Array, i: Int32Array }[o.t](d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength)); }));
  const get = (n, k) => n?.kids.find(x => x.name === k), val = (n, k) => get(n, k)?.props[0].v, O = get({ kids: top }, 'Objects'), L = get({ kids: top }, 'Connections'), model = {}, up = {}, out = {}; if (!O || !L) throw new WrongFile('fbx');
  for (const n of O.kids) if (n.name === 'Model') model[n.props[0]] = n.props[1].split('\0')[0]; for (const c of L.kids) if (c.props[0] === 'OO') up[c.props[1]] = c.props[2];
  for (const g of O.kids) if (g.name === 'Geometry' && get(g, 'Vertices')) { const V = val(g, 'Vertices'), I = val(g, 'PolygonVertexIndex'), U = get(g, 'LayerElementUV'), uv = U && val(U, 'UV'), ui = U && get(U, 'UVIndex') && val(U, 'UVIndex'), P = [], F = []; for (let i = 0; i < V.length; i += 3) P.push([V[i], V[i + 1], V[i + 2]]); let f = [], u = []; I.forEach((a, k) => { const end = a < 0, j = ui ? ui[k] : k; f.push(end ? ~a : a); if (uv) u.push([uv[j * 2], uv[j * 2 + 1]]); if (end) { F.push({ v: f, uv: u }); f = []; u = []; } }); out[model[up[g.props[0]]] ?? g.props[0]] = { P, F }; }
  return out;
}

export const LIMBS = ['UpperTorso', 'LowerTorso', 'Head', 'LeftUpperArm', 'LeftLowerArm', 'LeftHand', 'RightUpperArm', 'RightLowerArm', 'RightHand', 'LeftUpperLeg', 'LeftLowerLeg', 'LeftFoot', 'RightUpperLeg', 'RightLowerLeg', 'RightFoot'];
export async function readFile(buf) {
  const z = new Uint8Array(buf, 0, 4); if (z[0] === 80 && z[1] === 75) buf = await unzip(buf); const M = await meshes(buf), C = M._InnerCage; if (!C || LIMBS.some(l => !M[l + '_OuterCage'])) throw new WrongFile('cages');
  const P = C.P, sub = (a, b) => a.map((v, i) => v - b[i]), len = a => Math.hypot(...a), cl = (v, a, b) => Math.min(b, Math.max(a, v)), of = k => M[k + '_OuterCage'].P;
  const S = P.map(p => { const d = LIMBS.map(n => { let m = 9; for (const q of of(n)) m = Math.min(m, len(sub(p, q))); return [m, n]; }), s = d.filter(a => a[0] < 2e-3).map(a => a[1]); return s.length ? s : [d.sort((a, b) => a[0] - b[0])[0][1]]; });
  // joints: the middle of the seam between two limbs
  const span = L => [0, 1, 2].map(k => [Math.min(...L.map(p => p[k])), Math.max(...L.map(p => p[k]))]), mid = L => span(L).map(([a, b]) => (a + b) / 2), seam = (a, b) => mid(of(a).filter(p => of(b).some(q => len(sub(p, q)) < 2e-3))), J = {};
  for (const s of ['Left', 'Right']) for (const [a, b] of [['UpperTorso', s + 'UpperArm'], [s + 'UpperArm', s + 'LowerArm'], [s + 'LowerArm', s + 'Hand'], ['LowerTorso', s + 'UpperLeg'], [s + 'UpperLeg', s + 'LowerLeg'], [s + 'LowerLeg', s + 'Foot']]) J[b] = seam(a, b);
  for (const k in J) if (k[0] === 'L') { const r = 'Right' + k.slice(4), a = J[k], b = J[r], m = [(a[0] - b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; J[k] = m; J[r] = [-m[0], m[1], m[2]]; }
  for (const s of ['Left', 'Right']) { const [a, b, c] = ['UpperArm', 'LowerArm', 'Hand'].map(k => J[s + k]); J[s + 'UpperArm'] = a.map((v, i) => v + (v - b[i]) * .15); J[s + 'Hand'] = c.map((v, i) => v + (b[i] - v) * .08); }   // a shoulder turns a little inside its seam
  const waist = seam('UpperTorso', 'LowerTorso'), chest = span(of('UpperTorso')); J.UpperTorso = [0, waist[1], waist[2]]; J.LowerTorso = [0, (waist[1] + J.LeftUpperLeg[1]) / 2, waist[2]]; J.Head = [0, span(of('Head'))[1][0], mid(of('Head'))[2]];
  const y = chest[1][0] * .35 + chest[1][1] * .65, A = { BodyFront_Att: [0, y, chest[2][1]], WaistCenter_Att: [...J.LowerTorso] };
  // the same cage over the square avatar: torso 2 x 2 x 1, arms and legs 1 x 1, arms hanging straight
  const lerp = (x, X, Y) => { if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y.at(-1); };
  const lin = y => lerp(y, [-2.377, -.585, 1.45, 1.6], [-3, -1, 1, 1.12]), zf = y => lerp(y, [-2.4, -1, -.1, .5, 1.1, 1.45], [.32, .36, .385, .45, .51, .4]), zb = y => lerp(y, [-2.4, -1, 0, 1.45], [.34, .33, .39, .37]);
  function box(p, c, lo, hi, r = .13) { let v = sub(p, c), a = 0, b = 8; const l = Math.max(len(v), 1e-9); v = v.map(x => x / l); for (let i = 0; i < 40; i++) { const m = (a + b) / 2, q = c.map((x, k) => x + v[k] * m), e = q.map((x, k) => Math.max(lo[k] + r - x, x - hi[k] + r, -9)), out = len(e.map(x => Math.max(x, 0))) + Math.min(Math.max(...e), 0) - r; out > 0 ? b = m : a = m; } return c.map((x, k) => x + v[k] * a); }
  const zz = (y, z) => .5 * (z > 0 ? z / zf(y) : z / zb(y));
  const torso = ([x, y, z]) => { const q = [x / .665, lin(y), zz(y, z)]; return box(q, [q[0] * .5, cl(q[1], -.6, .55), 0], [-1, -9, -.5], [1, 1, .5]); };
  const leg = ([x, y, z], s) => { x *= s; const Y = lin(y), q = [.5 + (x - .362) / .334 * .5, Y, zz(y, z)], b = box(q, [.5, Math.max(Y, -2.6), 0], [0, -3, -.5], [1, 9, .5], .1); return [b[0] * s, b[1], b[2]]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = len(a); return a.map(v => v / l); };
  const arm = (p, s) => { const [a0, b0, h0] = ['UpperArm', 'LowerArm', 'Hand'].map(k => J['Left' + k]); p = [p[0] * s, p[1], p[2]]; let best;
    for (const [a, b, y0, y1, lo, hi] of [[a0, b0, .763, .035, -9, 1], [b0, h0, .035, -.74, 0, 99]]) { let d = sub(b, a); const L = len(d); d = d.map(v => v / L); const t = dot(sub(p, a), d) / L, tc = cl(t, lo, hi), e = len(p.map((v, k) => v - a[k] - d[k] * L * tc)); if (!best || e < best[0] - 1e-9) best = [e, a, d, L, t, y0, y1]; }
    const [, a, d, L, t, y0, y1] = best; let u = unit(cross(d, [0, 0, 1])); u = u.map(v => v * Math.sign(u[0])); let v = cross(u, d); v = v.map(x => x * Math.sign(v[2])); const q = p.map((x, k) => x - a[k] - d[k] * t * L); let Y = y0 + (y1 - y0) * t; const h = p[1] < h0[1] + .02 || Y < -.74 ? [.3, .3] : [.225, .25]; if (Y < -.74) Y = -.74 + (Y + .74) * .45;
    const w = [1.5 + .5 * dot(q, u) / h[0], Y, .5 * dot(q, v) / h[1]], b = box(w, [1.5, cl(Y, -.7, .55), 0], [1, -1, -.5], [2, 1, .5], .16); return [b[0] * s, b[1], b[2]]; };
  const head = p => [p[0] / .584 * .62, 1 + (p[1] - 1.45) * 1.05, p[2] / .58 * .62];
  const Q = P.map((p, i) => { const o = S[i].map(k => { const s = k.startsWith('Right') ? -1 : 1; return /Torso/.test(k) ? torso(p) : k === 'Head' ? head(p) : /Arm|Hand/.test(k) ? arm(p, s) : leg(p, s); }), q = [0, 1, 2].map(c => o.reduce((a, b) => a + b[c], 0) / o.length);
    if (o.length > 1 && S[i].some(k => /UpperArm/.test(k)) && S[i].some(k => /Torso/.test(k))) { q[0] = Math.sign(q[0]) * Math.max(Math.abs(q[0]), 1); if (Math.abs(q[2]) > .27) q[2] = Math.sign(q[2]) * .5; if (q[1] > .8) q[1] = 1; } return q; });
  const r = v => +v.toFixed(6); return { limbs: LIMBS, P: P.flat(), Q: Q.flat(), S: S.map(s => s.reduce((a, k) => a | 1 << LIMBS.indexOf(k), 0)), F: C.F.map(f => f.v), uv: C.F.map(f => f.uv.flat()), J: Object.fromEntries(Object.entries(J).map(([k, p]) => [k, p.map(r)])), A };
}
