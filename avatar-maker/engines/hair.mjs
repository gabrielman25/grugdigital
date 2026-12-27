
/* ===== util.js ===== */
/* Small helpers shared by every file. */
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const clone = o => JSON.parse(JSON.stringify(o));
const rgbOf = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const hexOf = (r, g, b) => '#' + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
const mixHex = (a, b, t) => { const A = rgbOf(a), B = rgbOf(b); return hexOf(...A.map((v, i) => v + (B[i] - v)*t)); };
const lumOf = h => { const [r, g, b] = rgbOf(h); return (0.299*r + 0.587*g + 0.114*b)/255; };
function hslHex(h, s, l) { const a = s*Math.min(l, 1 - l), f = n => { const k = (n + h/30) % 12; return 255*(l - a*Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return hexOf(f(0), f(8), f(4)); }
function hexHsl(hex) { const [r, g, b] = rgbOf(hex).map(x => x/255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn)/2, d = mx - mn; let h = 0, s = 0;
  if (d) { s = d/(1 - Math.abs(2*l - 1)); h = mx === r ? ((g - b)/d) % 6 : mx === g ? (b - r)/d + 2 : (r - g)/d + 4; } return [(h*60 + 360) % 360, s, l]; }
/* random numbers: from a seed for tests, from Math.random otherwise */
function rng(seed) { let a = seed >>> 0; const f = seed == null ? Math.random : () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; };
  return { f, r: (a, b) => a + (b - a)*f(), i: (a, b) => Math.floor(a + (b - a + 1)*f()), pick: l => l[Math.floor(f()*l.length)], chance: p => f() < p,
    weigh: L => { let t = 0; for (const e of L) t += e[1]; let x = f()*t; for (const e of L) if ((x -= e[1]) < 0) return e[0]; return L[0][0]; } }; }
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ===== hair-engine.js ===== */
/* The hair engine from the live hair maker (Grug Avatar Studio's procedural hair), brought over as is.
   The one addition is `q`, how finely a style is meshed. FULL is the live maker's own density, so hair on screen looks
   exactly the same; LIGHT and the steps after it are the same shape with fewer triangles, for saving under a limit. */
const HairGen = (() => {
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
  const v3sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  const v3cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const v3norm = a => { const l = Math.hypot(a[0],a[1],a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
  const H0 = 4, H1 = 5.25, HR = 0.65, HB = 0.32, HRC = HR - HB, YB = H1 - HB;
  const CH = { head: 0 }, HEADS = [{ name: 'Classic' }];
const DEG = 180/Math.PI, YE = 4.8, HAIR_YMIN = 2.3, HAIR_YMAX = 5.2, TUFT_MAX = 10;
const mix = (a, b, t) => a + (b - a)*t;
const wrapA = a => ((a + 180) % 360 + 360) % 360 - 180;
const frontW = a => 1 - sm(65, 115, Math.abs(a));                 // 1 on the fringe, 0 at the back
const drapeW = a => sm(80, 96, Math.abs(a));                     // how far a column may fall behind the shoulders
const hemFloor = a => mix(4.1, HAIR_YMIN, sm(96, 114, Math.abs(a)));
const headR = y => y >= YB ? HRC + Math.sqrt(Math.max(0, HB*HB - (y - YB)*(y - YB))) : HR;
/* the chosen head shape against the classic one: radial scale in direction th at height y, then its real radius there */
function headK(th, y){
  const S = HEADS[CH.head]; if (!S || !S.f || y >= YB) return 1;
  const u = clamp((y - H0)/(YB - H0), 0, 1), w = 1 - sm(.8, 1, u), x = Math.sin(th), z = Math.cos(th); let [kx, kz] = S.f(u);
  kx = 1 + (kx - 1)*w; kz = 1 + (kz - 1)*w;
  if (S.sq){ const c = Math.max(Math.abs(x), Math.abs(z)), s = Math.pow(1/c, .5)/1.1; kx *= 1 + w*S.sq*(s - 1); kz *= 1 + w*S.sq*(s - 1); }
  return Math.hypot(x*kx, z*kz);
}
const headBulge = (th, y) => { const d = HR*(headK(th, y) - 1); return .5*(d + Math.sqrt(d*d + .0004)); };   // only ever outwards, eased in
const headRad = (th, y) => y < H0 - .02 ? 0 : (y >= YB ? headR(y) : y < H0 + HB ? HRC + Math.sqrt(Math.max(0, HB*HB - (H0 + HB - y)*(H0 + HB - y))) : HR)*headK(th, y);

const hp = (a, y, s) => ({ a, y, s: s ? 1 : 0 });
const TUFT0 = { a: 90, q: 1, mirror: false, len: .8, rad: .16, lift: 0, sweep: 0, droop: 1.5, curl: 0, pinch: .5, point: .5, flat: 0 };
const TUFT_KINDS = [
  ['Pigtail',  { a: 98, q: 1.0, mirror: true, len: 1.05, rad: .2, lift: 5, sweep: 6, droop: 3.2, curl: .4, pinch: .7, point: .6, flat: .1 }],
  ['Ponytail', { a: 180, q: .95, len: 1.25, rad: .2, lift: 28, droop: 2.3, curl: .3, pinch: .7, point: .6, flat: .12 }],
  ['Bun',      { a: 180, q: .6, len: .44, rad: .27, lift: 30, droop: 0, pinch: .78, point: .5 }],
  ['Spike',    { a: 0, q: .2, len: .5, rad: .17, lift: 75, droop: 0, pinch: 0, point: 1 }],
  ['Lock',     { a: 62, q: .95, len: .75, rad: .11, lift: -55, sweep: -8, droop: 1.2, curl: .8, pinch: .15, point: .7, flat: .45 }],
  ['Antenna',  { a: 0, q: .08, len: .7, rad: .06, lift: 82, sweep: 0, droop: 2.6, curl: 0, pinch: 0, point: .7, flat: .3 }],
  ['Braid',    { a: 150, q: 1.2, mirror: true, len: 1.2, rad: .13, lift: -30, droop: 2.5, pinch: .2, point: .35 }],
];
const tuft = (kind, o) => Object.assign({}, TUFT0, (TUFT_KINDS.find(k => k[0] === kind) || [0, {}])[1], { kind }, o || {});
const hair0 = o => { const h = Object.assign({ on: true, sym: true, top: .12, round: 2.5, wide: .03, part: 0, partA: 0, pts: [hp(0, 4.98), hp(180, 4.4)], tufts: [] }, o || {});
  h.front = Object.assign({ vol: .1, flare: 0, jag: 0, jagN: 5 }, o && o.front); h.back = Object.assign({ vol: .1, flare: 0, jag: 0, jagN: 7, wave: 0, waveN: 5 }, o && o.back); return h; };
const cloneHair = h => JSON.parse(JSON.stringify(h));

/* the control points all the way round, sorted by angle; in mirror mode the stored (right-hand) half is reflected */
function hairPts(h){
  const out = [];
  h.pts.forEach((p, i) => { if (h.sym){ const a = clamp(Math.abs(p.a), 0, 180); out.push({ a: a >= 180 ? -180 : a, y: p.y, s: p.s, i, m: false }); if (a > .01 && a < 179.99) out.push({ a: -a, y: p.y, s: p.s, i, m: true }); }
    else out.push({ a: wrapA(p.a), y: p.y, s: p.s, i, m: false }); });
  return out.sort((u, v) => u.a - v.a);
}
/* hem height as a function of the angle round the head: smooth points use a monotone curve (no overshoot), sharp points make corners */
function hairHem(h){
  const pts = hairPts(h), n = pts.length, F = h.front, B = h.back, keys = pts.map(p => p.a);
  const span = i => ((pts[(i + 1) % n].a - pts[i].a) + 360) % 360 || 360, sec = i => (pts[(i + 1) % n].y - pts[i].y)/span(i);
  const mR = [], mL = [];
  for (let i = 0; i < n; i++){ const sp = sec((i + n - 1) % n), sn = sec(i);
    if (pts[i].s){ mL.push(sp); mR.push(sn); } else { const m = sp*sn <= 0 ? 0 : 2*sp*sn/(sp + sn); mL.push(m); mR.push(m); } }
  const base = a => {
    if (n < 2) return n ? pts[0].y : 4.6;
    let i = n - 1; for (let k = 0; k < n; k++) if (pts[k].a <= a) i = k;
    const j = (i + 1) % n, da = span(i), t = clamp((((a - pts[i].a) + 360) % 360)/da, 0, 1), t2 = t*t, t3 = t2*t;
    return (2*t3 - 3*t2 + 1)*pts[i].y + (t3 - 2*t2 + t)*mR[i]*da + (-2*t3 + 3*t2)*pts[j].y + (t3 - t2)*mL[j]*da;
  };
  const tri = u => 1 - 4*Math.abs(u - Math.floor(u) - .5);              // zig-zag, -1..1, peaks at whole numbers
  const nF = Math.round(F.jagN), nB = Math.round(B.jagN);
  if (F.jag) for (let k = 0; k <= nF*2; k++) keys.push(-90 + k*90/nF);
  if (B.jag) for (let k = 0; k <= nB*2; k++) keys.push(wrapA(90 + k*90/nB));
  const hem = a => { const w = frontW(a);
    let y = base(a);
    if (F.jag && w > 0) y += F.jag*w*.5*tri((a + 90)/180*nF);
    if (B.jag && w < 1) y += B.jag*(1 - w)*.5*tri((wrapA(a - 180) + 90)/180*nB);
    return clamp(y, hemFloor(a), HAIR_YMAX); };
  return { hem, base, keys, pts };
}
/* the shell's profile: q runs from 0 at the crown to 1 at the "equator" (y = YE), then 1 per unit straight down */
const hairDome = h => { const top = H1 + .03 + h.top; return { top, Ht: top - YE, e: 2/h.round }; };
const qOfY = (D, y) => y >= YE ? Math.acos(Math.pow(clamp((y - YE)/D.Ht, 0, 1), 1/D.e))/(Math.PI/2) : 1 + (YE - y);
function capRY(h, D, a, q, hq, inset){
  const th = a/DEG, sn = Math.sin(th), w = frontW(a), F = h.front, B = h.back, Re = HR + mix(B.vol, F.vol, w) + h.wide*sn*sn;
  let r, y;
  if (q <= 1){ const ph = q*Math.PI/2; r = Re*Math.pow(Math.sin(ph), D.e); y = YE + D.Ht*Math.pow(Math.cos(ph), D.e); } else { r = Re; y = YE - (q - 1); }
  const d = Math.max(0, hq - q), low = sm(0, .35, q), fl = mix(B.flare, F.flare, w);
  if (fl){ const t = 1 - Math.min(1, d/.5); r += fl*t*t*low; }
  if (B.wave && w < 1){ const t = 1 - Math.min(1, d/.9); r += B.wave*(1 - w)*Math.cos(Math.round(B.waveN)*(th + Math.PI))*Math.pow(t, 1.5)*low; }
  if (h.part){ const da = wrapA(a - h.partA)/11, g = h.part*Math.exp(-da*da)*sm(.1, .32, q)*(1 - sm(.85, 1.25, q)); r -= g*.6; y -= g*.5; }
  r += headBulge(th, y);
  if (inset) return [r - inset, y];
  /* keep clear of the head: its sides, its rounded shoulder and its flat top */
  const G = .018;
  if (y <= YB) r = Math.max(r, HR + headBulge(th, y) + G);
  else if (r <= HRC) y = Math.max(y, H1 + .02 + G);
  else { const dx = r - HRC, dy = y - YB, l = Math.hypot(dx, dy), need = HB + .02 + G; if (l < need){ if (l < 1e-6){ y = YB + need; } else { r = HRC + dx/l*need; y = YB + dy/l*need; } } }
  return [r, y];
}
function capXYZ(a, r, y, inner){
  const th = a/DEG; let x = Math.sin(th)*r, z = Math.cos(th)*r;
  if (false && y < 4.14){ const t = sm(4.14, 4.0, y)*drapeW(a); if (t > 0){ const zl = inner ? -.545 : -.64, e = zl - z; z = mix(z, zl - .5*(e + Math.sqrt(e*e + .006)) + .035, t); } }
  return [x, y, z];
}
/* a piece of mesh: smooth normals from the faces (corners welded by position), pointing out of the closed shape */
function addPiece(out, pts, tris){
  const n = pts.length, key = new Map(), idx = new Int32Array(n), acc = [], q = 2e4;
  for (let v = 0; v < n; v++){ const p = pts[v], k = Math.round(p[0]*q) + ',' + Math.round(p[1]*q) + ',' + Math.round(p[2]*q); let j = key.get(k); if (j === undefined){ j = acc.length; key.set(k, j); acc.push([0, 0, 0]); } idx[v] = j; }
  let cen = [0, 0, 0]; pts.forEach(p => { cen[0] += p[0]/n; cen[1] += p[1]/n; cen[2] += p[2]/n; });
  let vol = 0; const keep = [];
  for (let t = 0; t < tris.length; t += 3){ const a = pts[tris[t]], b = pts[tris[t+1]], c = pts[tris[t+2]], fn = v3cross(v3sub(b, a), v3sub(c, a));
    if (fn[0]*fn[0] + fn[1]*fn[1] + fn[2]*fn[2] < 1e-16) continue;
    keep.push(tris[t], tris[t+1], tris[t+2]); vol += dot(fn, v3sub(a, cen));
    for (let k = 0; k < 3; k++){ const A = acc[idx[tris[t+k]]]; A[0] += fn[0]; A[1] += fn[1]; A[2] += fn[2]; } }
  const sg = vol < 0 ? -1 : 1, o = out.p.length/3;
  for (let v = 0; v < n; v++){ const p = pts[v], A = v3norm(acc[idx[v]]); out.p.push(p[0], p[1], p[2]); out.n.push(A[0]*sg, A[1]*sg, A[2]*sg); out.t.push(.5, .5); }
  for (let t = 0; t < keep.length; t += 3){ if (sg > 0) out.i.push(o + keep[t], o + keep[t+1], o + keep[t+2]); else out.i.push(o + keep[t], o + keep[t+2], o + keep[t+1]); }
}
/* rows are spread down each column by this density: finer on the dome and where the hair folds back over the shoulders */
const ROWQ = (() => { const N = 380, c = [0]; for (let i = 0; i < N; i++){ const q = (i + .5)/100; c.push(c[i] + (q < 1 ? 1.5 : .8) + (q > 1.56 && q < 1.9 ? 4 : 0)); }
  const at = q => { const x = clamp(q*100, 0, N), i = Math.min(N - 1, Math.floor(x)); return c[i] + (c[i+1] - c[i])*(x - i); };
  const inv = v => { let lo = 0, hi = N; while (hi - lo > 1){ const m = (lo + hi) >> 1; if (c[m] <= v) lo = m; else hi = m; } return (lo + (v - c[lo])/((c[lo+1] - c[lo]) || 1))/100; };
  return { at, inv }; })();
const FULL = { ring: 96, near: .2, steep: 6, R: 30, LIP: 3, INN: 5, even: false, N: 30, K: 16 };
const LADDER = [[72, 20, 18, 12], [64, 19, 16, 10], [56, 17, 16, 10], [50, 15, 14, 9], [44, 14, 14, 8], [40, 13, 12, 8], [36, 12, 10, 7], [34, 11, 9, 6], [30, 10, 8, 6], [28, 9, 7, 5], [24, 8, 6, 5], [20, 7, 5, 4]].map(([ring, R, N, K]) => ({ ring, near: 2.6, steep: 2, R, LIP: 2, INN: 1, even: true, N, K }));
function capGeo(out, h, D, H, Q){
  /* columns: an even ring, plus every control point and zig-zag corner, plus extras wherever the hem is steep */
  let A = []; for (let k = 0; k < Q.ring; k++) A.push(-180 + k*360/Q.ring);
  if (Q.near > .2) A = A.filter(a => !H.keys.some(b => Math.abs(wrapA(a - b)) < Q.near));   // a corner stands in for the plain columns beside it
  H.keys.forEach(a => A.push(wrapA(a)));
  A.sort((u, v) => u - v); A = A.filter((a, i) => !i || a - A[i-1] > .2);
  for (let pass = 0; pass < 2; pass++){ const add = [];
    for (let i = 0; i < A.length; i++){ const a0 = A[i], a1 = i + 1 < A.length ? A[i+1] : A[0] + 360, dy = Math.abs(H.hem(wrapA(a1)) - H.hem(a0)), k = Math.min(Q.steep, Math.floor(dy/(Q.steep < 6 ? .22 : .1)));
      for (let j = 1; j <= k; j++) if ((a1 - a0)/(k + 1) > .12) add.push(wrapA(a0 + (a1 - a0)*j/(k + 1))); }
    A = A.concat(add).sort((u, v) => u - v).filter((a, i, L) => !i || a - L[i-1] > .1); }
  const { R, LIP, INN } = Q, W = R + 1 + LIP + INN + 1, S = A.length, pts = [], tris = [];
  for (let s = 0; s < S; s++){
    const a = A[s], th = a/DEG, hy = H.hem(a), hq = qOfY(D, hy), cq = ROWQ.at(hq), T = mix(h.back.vol, h.front.vol, frontW(a)), tk = clamp(.035 + .4*T, .045, .09);
    for (let j = 0; j <= R; j++){ const q = j === R ? hq : Q.even ? evenQ(hq, j/R) : ROWQ.inv(cq*j/R), [r, y] = capRY(h, D, a, q, hq); pts.push(j ? capXYZ(a, r, y) : [0, D.top, 0]); }
    /* the rounded lip at the hem, then the underside back in to the head */
    const E = capRY(h, D, a, hq, hq), E0 = capRY(h, D, a, Math.max(0, hq - .03), hq); let t = [E[0] - E0[0], E[1] - E0[1]]; const tl = Math.hypot(t[0], t[1]) || 1; t = [t[0]/tl, t[1]/tl]; const nr = [-t[1], t[0]];
    let last = E;
    for (let k = 1; k <= LIP; k++){ const al = Math.PI*k/LIP, c = Math.cos(al), sN = Math.sin(al); last = [E[0] - nr[0]*tk/2 + tk/2*(nr[0]*c + t[0]*sN), E[1] - nr[1]*tk/2 + tk/2*(nr[1]*c + t[1]*sN)]; pts.push(capXYZ(a, last[0], last[1], true)); }
    if (hy < 4.3){   // hangs below the head: an inner wall up to the nape, then tucked into the head
      for (let k = 1; k <= INN; k++){ const q = mix(hq, qOfY(D, 4.3), k/INN), [r, y] = capRY(h, D, a, q, hq, tk); pts.push(capXYZ(a, r, y, true)); }
      pts.push(capXYZ(a, .3, 4.36, true));
    } else {
      let tuck; const y = last[1];
      if (y <= YB) tuck = [Math.min(last[0] - .01, headRad(th, y + .03) - .05), y + .03];
      else if (last[0] <= HRC) tuck = [last[0], H1 - .03];
      else { const dx = last[0] - HRC, dy = y - YB, l = Math.hypot(dx, dy) || 1, rr = Math.min(l - .01, HB - .04); tuck = [HRC + dx/l*rr, YB + dy/l*rr]; }
      for (let k = 1; k <= INN + 1; k++) pts.push(capXYZ(a, mix(last[0], tuck[0], k/(INN + 1)), mix(last[1], tuck[1], k/(INN + 1)), true));
    }
  }
  for (let s = 0; s < S; s++){ const s1 = (s + 1) % S; for (let j = 0; j < W - 1; j++){ const a = s*W + j, b = s1*W + j; tris.push(a, a + 1, b + 1, a, b + 1, b); } }
  addPiece(out, pts, tris);
}
/* the light mesh's rows: a little closer together on the dome and at the hem, where the shape turns */
const evenQ = (hq, u) => { const dome = Math.min(1, hq), k = hq > 1 ? 1.35/(1.35 + (hq - 1)*.8) : 1; return u < k ? dome*Math.pow(u/k, .92) : 1 + (hq - 1)*(u - k)/(1 - k); };
/* where a tuft is rooted on the shell, and which way "out" is there */
function tuftRoot(h, D, H, tf, side){
  const a = side*tf.a, hq = Math.max(tf.q, qOfY(D, H.hem(wrapA(a)))), [r, y] = capRY(h, D, a, tf.q, hq), [r1, y1] = capRY(h, D, a, tf.q + .02, hq);
  let t = [r1 - r, y1 - y]; const l = Math.hypot(t[0], t[1]) || 1, th = a/DEG, nr = -t[1]/l, ny = t[0]/l;
  return { p: capXYZ(a, r, y), n: v3norm([Math.sin(th)*nr, ny, Math.cos(th)*nr]) };
}
const tuftW = (tf, t) => { const b0 = 1 - .85*tf.pinch, tp = .1 + .35*tf.pinch, u = Math.max(0, (t - tp)/(1 - tp)), k = Math.pow(5, 1 - tf.point);
  return (t < tp ? mix(b0, 1, sm(0, 1, t/tp)) : 1)*Math.pow(Math.max(0, 1 - Math.pow(u, k)), 1/k); };
function tuftSpine(h, D, H, tf, side){
  const root = tuftRoot(h, D, H, tf, side), N = 30, hd = side*(tf.a + tf.sweep)/DEG, lf = tf.lift/DEG, sd = [Math.cos(hd), 0, -Math.sin(hd)];
  let d = [Math.sin(hd)*Math.cos(lf), Math.sin(lf), Math.cos(hd)*Math.cos(lf)], p = [root.p[0] - root.n[0]*tf.rad*.55, root.p[1] - root.n[1]*tf.rad*.55, root.p[2] - root.n[2]*tf.rad*.55];
  const sp = [p.slice()], ts = [0]; let t0 = 0;
  for (let i = 1; i <= N; i++){
    const t = 1 - Math.pow(1 - i/N, 1.5), ds = tf.len*(t - t0); t0 = t;
    d[1] -= tf.droop*ds;
    if (tf.curl){ const an = tf.curl*ds*3.2*t, c = Math.cos(an), s = Math.sin(an), k = dot(sd, d), cr = v3cross(sd, d); d = [d[0]*c + cr[0]*s + sd[0]*k*(1 - c), d[1]*c + cr[1]*s + sd[1]*k*(1 - c), d[2]*c + cr[2]*s + sd[2]*k*(1 - c)]; }
    d = v3norm(d); const prev = p; p = [p[0] + d[0]*ds, p[1] + d[1]*ds, p[2] + d[2]*ds];
    const rw = tf.rad*Math.max(.25, tuftW(tf, t)); let hit = false;
    /* stay out of the head... */
    if (t > .1 && p[1] > H0 - rw*.5 && p[1] < H1 + .05){ const rr = Math.hypot(p[0], p[2]), mg = .03 + rw*.45;
      if (p[1] <= YB){ const lim = HR + headBulge(Math.atan2(p[0], p[2]), p[1]) + mg; if (rr < lim){ if (rr < 1e-4){ p[0] = root.n[0]*lim; p[2] = root.n[2]*lim; } else { p[0] *= lim/rr; p[2] *= lim/rr; } hit = true; } }
      else if (rr <= HRC){ p[1] = H1 + .05; hit = true; }
      else { const dx = rr - HRC, dy = p[1] - YB, l = Math.hypot(dx, dy), need = HB + mg; if (l < need){ const nr = HRC + dx/l*need; p[0] *= nr/rr; p[2] *= nr/rr; p[1] = YB + dy/l*need; hit = true; } } }
    /* ...and out of the shoulders: slide round to the back (or the front) of the body instead of going through it */
    const top = 4.02 + rw;
    if (false && p[1] < top + .14 && Math.abs(p[0]) < 2.1 + rw){ const lim = .53 + rw, k = sm(top + .14, top - .02, p[1]), az = Math.abs(p[2]);
      if (az < lim && k > 0){ p[2] = mix(p[2], (p[2] > .15 ? 1 : -1)*lim, k); hit = true; } }
    if (hit){ const nd = v3norm(v3sub(p, prev)); d = v3norm([d[0] + nd[0], d[1] + nd[1], d[2] + nd[2]]); }
    sp.push(p.slice()); ts.push(t);
  }
  for (let pass = 0; pass < 2; pass++){ const c = sp.map(q => q.slice()); for (let i = 1; i < N; i++) for (let k = 0; k < 3; k++) sp[i][k] = c[i][k]*.5 + (c[i-1][k] + c[i+1][k])*.25; }
  return { sp, ts, sd, root };
}
function tuftGeo(out, h, D, H, tf, side, Q){
  let { sp, ts, sd } = tuftSpine(h, D, H, tf, side); if (Q.N < 30){ const at = Array.from({ length: Q.N + 1 }, (_, i) => Math.round(i*30/Q.N)); sp = at.map(i => sp[i]); ts = at.map(i => ts[i]); }
  const N = sp.length - 1, K = Q.K, pts = [], tris = [];
  let X = null;
  for (let i = 0; i <= N; i++){
    const T = v3norm(v3sub(sp[Math.min(N, i + 1)], sp[Math.max(0, i - 1)]));
    let x = X || sd; const k = dot(x, T); x = v3norm([x[0] - T[0]*k, x[1] - T[1]*k, x[2] - T[2]*k]); X = x;
    const Y = v3cross(T, x), w = i === N ? 0 : tf.rad*tuftW(tf, ts[i]), rx = w, ry = w*(1 - .75*tf.flat);
    for (let j = 0; j < K; j++){ const an = Math.PI*2*j/K, c = Math.cos(an)*rx, s = Math.sin(an)*ry; pts.push([sp[i][0] + x[0]*c + Y[0]*s, sp[i][1] + x[1]*c + Y[1]*s, sp[i][2] + x[2]*c + Y[2]*s]); }
  }
  for (let j = 0; j < K; j++) pts.push(sp[0].slice());   // closes the buried root
  const ring = i => i < 0 ? (N + 1)*K : i*K;
  for (let i = -1; i < N; i++) for (let j = 0; j < K; j++){ const j1 = (j + 1) % K, a = ring(i) + j, b = ring(i) + j1, c = ring(i + 1) + j, d2 = ring(i + 1) + j1; tris.push(a, c, d2, a, d2, b); }
  addPiece(out, pts, tris);
}
function hairGeo(h, Q){
  if (!h || !h.on) return null; Q = Q || FULL;
  const out = { p: [], n: [], t: [], i: [] }, D = hairDome(h), H = hairHem(h);
  capGeo(out, h, D, H, Q); out.capN = out.p.length/3; out.tuftR = [];
  (h.tufts || []).slice(0, TUFT_MAX).forEach(tf => { const s0 = out.p.length/3; tuftGeo(out, h, D, H, tf, 1, Q); if (tf.mirror) tuftGeo(out, h, D, H, tf, -1, Q); out.tuftR.push([s0, out.p.length/3]); });
  return out;
}
/* the finest mesh that stays under a triangle limit */
function hairUnder(h, max){ let g = null; for (const Q of LADDER){ g = hairGeo(h, Q); if (g.i.length/3 <= max) break; } return g; }
/* mirror a whole style left to right */
function flipHair(h){ if (!h.sym) h.pts.forEach(p => { p.a = wrapA(-p.a); }); h.partA = -h.partA; h.tufts.forEach(t => { if (!t.mirror) t.a = -t.a; }); return h; }

/* ---------- the templates ---------- */
const HAIR = [
  { name: 'None', spec: { on: false } },
  /* the three reference looks */
  { name: 'Swept & long', spec: hair0({ sym: false, top: .14, round: 2.3, wide: .06, part: .05, partA: 38,
      front: { vol: .15, flare: .03 }, back: { vol: .13, flare: .13, wave: .05, waveN: 6 },
      pts: [hp(-180, 3.42), hp(-128, 3.5), hp(-104, 4.12), hp(-66, 4.14), hp(-54, 4.62, 1), hp(-20, 4.86), hp(22, 5.04), hp(38, 5.2, 1), hp(50, 5.0), hp(60, 4.74, 1), hp(70, 4.14), hp(104, 4.12), hp(128, 3.5)] }) },
  { name: 'Bob & fringe', spec: hair0({ top: .15, round: 2.25, wide: .1, front: { vol: .13 }, back: { vol: .15, flare: -.02 },
      pts: [hp(0, 4.93), hp(40, 4.93), hp(54, 4.9, 1), hp(60, 4.14), hp(180, 4.14)] }) },
  { name: 'Swoop & flick', spec: hair0({ sym: false, top: .16, round: 2.3, wide: .08, part: .05, partA: -34,
      front: { vol: .16, flare: .02 }, back: { vol: .15, flare: .17, wave: .06, waveN: 5 },
      pts: [hp(-180, 4.0), hp(-125, 4.02), hp(-104, 4.12), hp(-66, 4.16), hp(-56, 4.8, 1), hp(-46, 5.02), hp(-34, 5.2, 1), hp(-14, 5.04), hp(24, 4.9), hp(52, 4.7), hp(60, 4.56, 1), hp(68, 4.16), hp(104, 4.12), hp(125, 4.02)] }) },
  /* short */
  { name: 'Buzz', spec: hair0({ top: .02, round: 3, wide: 0, front: { vol: .025 }, back: { vol: .025 }, pts: [hp(0, 5.1), hp(44, 5.08), hp(58, 4.8, 1), hp(72, 4.86), hp(88, 4.7), hp(180, 4.6)] }) },
  { name: 'Crop', spec: hair0({ top: .1, round: 2.6, front: { vol: .09 }, back: { vol: .08 }, pts: [hp(0, 5.06), hp(40, 5.02), hp(58, 4.62, 1), hp(74, 4.78), hp(90, 4.54), hp(135, 4.42), hp(180, 4.32)] }) },
  { name: 'Side part', spec: hair0({ sym: false, top: .12, round: 2.5, part: .04, partA: -40, front: { vol: .12, flare: .02 }, back: { vol: .09 },
      pts: [hp(-180, 4.3), hp(-135, 4.42), hp(-90, 4.54), hp(-74, 4.78), hp(-58, 4.62, 1), hp(-40, 5.14, 1), hp(0, 4.98), hp(42, 4.84), hp(58, 4.58, 1), hp(74, 4.78), hp(90, 4.54), hp(135, 4.42)] }) },
  { name: 'Spiky', spec: hair0({ top: .1, round: 2.5, front: { vol: .1, jag: .2, jagN: 5, flare: .05 }, back: { vol: .09, jag: .14, jagN: 6, flare: .05 }, pts: [hp(0, 5.0), hp(44, 4.98), hp(58, 4.62, 1), hp(74, 4.76), hp(90, 4.52), hp(180, 4.36)],
      tufts: [tuft('Spike', { a: 0, q: .12, len: .5, rad: .2, lift: 78 }), tuft('Spike', { a: 62, q: .34, len: .46, rad: .19, lift: 58, mirror: true }), tuft('Spike', { a: 125, q: .36, len: .46, rad: .19, lift: 55, mirror: true }), tuft('Spike', { a: 180, q: .62, len: .44, rad: .19, lift: 30 })] }) },
  { name: 'Bowl', spec: hair0({ top: .13, round: 2.3, wide: .05, front: { vol: .13 }, back: { vol: .13, flare: -.02 }, pts: [hp(0, 4.92), hp(70, 4.86), hp(120, 4.8), hp(180, 4.78)] }) },
  { name: 'Puff', spec: hair0({ top: .34, round: 2.05, wide: .06, front: { vol: .3 }, back: { vol: .34 }, pts: [hp(0, 5.06), hp(46, 5.0), hp(62, 4.66), hp(90, 4.52), hp(180, 4.44)] }) },
  /* medium and long */
  { name: 'Curtains', spec: hair0({ top: .13, round: 2.4, wide: .05, part: .05, partA: 0, front: { vol: .13, flare: .03 }, back: { vol: .11 },
      pts: [hp(0, 5.2, 1), hp(16, 5.04), hp(40, 4.82), hp(56, 4.58, 1), hp(66, 4.4), hp(90, 4.4), hp(135, 4.36), hp(180, 4.3)] }) },
  { name: 'Choppy bob', spec: hair0({ top: .14, round: 2.3, wide: .08, front: { vol: .13, jag: .09, jagN: 6 }, back: { vol: .14, jag: .16, jagN: 8, flare: .06 },
      pts: [hp(0, 4.94), hp(44, 4.93), hp(56, 4.88, 1), hp(62, 4.24), hp(180, 4.24)] }) },
  { name: 'Long & straight', spec: hair0({ top: .12, round: 2.4, wide: .04, part: .04, partA: 0, front: { vol: .11 }, back: { vol: .11 },
      pts: [hp(0, 5.2, 1), hp(18, 5.06), hp(44, 4.9), hp(58, 4.8, 1), hp(64, 4.12), hp(106, 4.12), hp(128, 3.2), hp(180, 3.1)] }) },
  { name: 'Wavy & long', spec: hair0({ top: .15, round: 2.3, wide: .08, front: { vol: .14 }, back: { vol: .15, flare: .1, wave: .08, waveN: 7 },
      pts: [hp(0, 4.95), hp(42, 4.94), hp(54, 4.9, 1), hp(60, 4.12), hp(106, 4.12), hp(128, 3.4), hp(180, 3.3)] }) },
  /* tufts */
  { name: 'Pigtails', spec: hair0({ top: .13, round: 2.4, wide: .04, front: { vol: .12 }, back: { vol: .1 }, pts: [hp(0, 4.96), hp(44, 4.95), hp(58, 4.62, 1), hp(74, 4.76), hp(90, 4.56), hp(180, 4.5)], tufts: [tuft('Pigtail')] }) },
  { name: 'Twin tails', spec: hair0({ top: .13, round: 2.4, wide: .04, front: { vol: .12, jag: .06, jagN: 5 }, back: { vol: .1 }, pts: [hp(0, 4.96), hp(44, 4.95), hp(58, 4.62, 1), hp(74, 4.76), hp(90, 4.56), hp(180, 4.5)],
      tufts: [tuft('Pigtail', { a: 112, q: .62, len: 2.1, rad: .2, lift: 30, sweep: 6, droop: 2.6, curl: .2, pinch: .75, point: .7 })] }) },
  { name: 'Ponytail', spec: hair0({ top: .1, round: 2.6, part: 0, front: { vol: .09 }, back: { vol: .08 }, pts: [hp(0, 5.1), hp(40, 5.06), hp(58, 4.64, 1), hp(74, 4.8), hp(90, 4.64), hp(180, 4.58)], tufts: [tuft('Ponytail')] }) },
  { name: 'High pony & fringe', spec: hair0({ top: .12, round: 2.4, front: { vol: .12 }, back: { vol: .09 }, pts: [hp(0, 4.95), hp(44, 4.94), hp(58, 4.62, 1), hp(74, 4.78), hp(90, 4.62), hp(180, 4.56)],
      tufts: [tuft('Ponytail', { q: .5, len: 1.5, lift: 55, droop: 2.6, rad: .21 })] }) },
  { name: 'Top bun', spec: hair0({ top: .1, round: 2.6, front: { vol: .09 }, back: { vol: .08 }, pts: [hp(0, 5.1), hp(40, 5.06), hp(58, 4.64, 1), hp(74, 4.8), hp(90, 4.64), hp(180, 4.58)], tufts: [tuft('Bun', { q: .3, lift: 62, rad: .29, len: .46 })] }) },
  { name: 'Twin buns', spec: hair0({ top: .12, round: 2.4, front: { vol: .12 }, back: { vol: .1 }, pts: [hp(0, 4.96), hp(44, 4.95), hp(58, 4.62, 1), hp(74, 4.76), hp(90, 4.56), hp(180, 4.5)],
      tufts: [tuft('Bun', { a: 78, q: .5, lift: 48, rad: .25, len: .42, mirror: true })] }) },
  { name: 'Braids', spec: hair0({ top: .12, round: 2.4, part: .04, partA: 0, front: { vol: .11 }, back: { vol: .1 }, pts: [hp(0, 5.2, 1), hp(16, 5.06), hp(42, 4.88), hp(58, 4.62, 1), hp(74, 4.74), hp(90, 4.54), hp(180, 4.46)], tufts: [tuft('Braid')] }) },
  { name: 'Sprout', spec: hair0({ top: .11, round: 2.5, front: { vol: .1, jag: .08, jagN: 4 }, back: { vol: .09 }, pts: [hp(0, 5.02), hp(42, 5.0), hp(58, 4.62, 1), hp(74, 4.78), hp(90, 4.54), hp(135, 4.42), hp(180, 4.32)], tufts: [tuft('Antenna')] }) },
  { name: 'Mohawk', spec: hair0({ top: .02, round: 3, wide: 0, front: { vol: .025 }, back: { vol: .025 }, pts: [hp(0, 5.1), hp(44, 5.08), hp(58, 4.8, 1), hp(72, 4.86), hp(88, 4.7), hp(180, 4.6)],
      tufts: [[0, .42, 62], [0, .12, 84], [180, .2, 80], [180, .5, 56], [180, .82, 30]].map(([a, q, lift]) => tuft('Spike', { a, q, lift, len: .56, rad: .19 })) }) },
];
  const HAIRCOL = ['#1b1b1f', '#2a1d18', '#5a3a22', '#7a4b2a', '#a8703a', '#d9a441', '#f1d27a', '#c2452d', '#e8743b', '#8e8e96', '#ece8df', '#ff8fc2', '#8AA8FF', '#4FD8C4', '#9BE338', '#C59BFF'];
  return { FULL, LADDER, hairUnder, TUFT_MAX, hairHem, hairGeo, hair0, hp, tuft, cloneHair, flipHair, HAIR, HAIRCOL, TUFT_KINDS, qOfY, hairDome, HAIR_YMIN, HAIR_YMAX, DEG, hairPts, capRY, capXYZ, tuftSpine, hemFloor, wrapA, v3norm };
})();


/* ===== hair.js ===== */
/* The hair being made, as parts a kid can mix: Style (the back and the shape), Fringe, Extras and Color.
   The engine works from one `spec`; the parts here read and write that spec, so a pick, a slider and a dragged dot all
   change the same hair and none of them undoes another. */
const Hair = (() => {
  const G = HairGen, { hp, hairPts, HAIR_YMIN, HAIR_YMAX, wrapA } = G;
  const STYLES = G.HAIR.filter(h => h.name !== 'None');
  const T = 60;   // the temple: control points inside it are the fringe, the rest is the back

  /* a style made as a right half is opened out to both sides (the same shape), so each side can move on its own */
  const open = h => { if (h.sym) { h.pts = hairPts(h).map(p => ({ a: p.a >= 179.99 ? -180 : p.a, y: p.y, s: p.s })); h.sym = false; } h.pts.sort((u, v) => u.a - v.a); return h; };
  const isFront = p => { const a = Math.abs(p.a); return a < T - .5 || (a <= T + .5 && !!p.s); };

  /* ---------- extras: the buns, tails and spikes of the 22 styles, each as a set that goes on or comes off together */
  const from = n => clone(STYLES.find(s => s.name === n).spec.tufts), tuft = G.tuft;
  const EXTRAS = [
    { id: 'pony', name: 'Ponytail', tufts: from('Ponytail') }, { id: 'highpony', name: 'High ponytail', tufts: from('High pony & fringe') },
    { id: 'pigtails', name: 'Pigtails', tufts: from('Pigtails') }, { id: 'twintails', name: 'Twin tails', tufts: from('Twin tails') },
    { id: 'braids', name: 'Braids', tufts: from('Braids') }, { id: 'bun', name: 'Top bun', tufts: from('Top bun') }, { id: 'buns', name: 'Twin buns', tufts: from('Twin buns') },
    { id: 'spikes', name: 'Spikes', tufts: from('Spiky') }, { id: 'mohawk', name: 'Mohawk', tufts: from('Mohawk') },
    { id: 'sprout', name: 'Sprout', tufts: from('Sprout') }, { id: 'locks', name: 'Side locks', tufts: [tuft('Lock', { mirror: true })] },
  ];
  EXTRAS.forEach(e => e.tufts.forEach((t, k) => { t.g = e.id; t.k = k; }));
  const styleExtra = { Ponytail: 'pony', 'High pony & fringe': 'highpony', Pigtails: 'pigtails', 'Twin tails': 'twintails', Braids: 'braids', 'Top bun': 'bun', 'Twin buns': 'buns', Spiky: 'spikes', Mohawk: 'mohawk', Sprout: 'sprout' };

  /* ---------- fringes: taken from the styles they belong to, plus their mirror images */
  const flipF = f => Object.assign(clone(f), { pts: f.pts.map(p => ({ a: -p.a, y: p.y, s: p.s })).sort((u, v) => u.a - v.a), partA: -f.partA });
  const fringeOf = spec => { const h = open(clone(spec)); return { front: { flare: h.front.flare, jag: h.front.jag, jagN: h.front.jagN }, part: h.part, partA: h.partA, pts: h.pts.filter(isFront) }; };
  const F = n => fringeOf(STYLES.find(s => s.name === n).spec);
  const FRINGES = [
    ['Clear', F('Buzz')], ['Straight', F('Bob & fringe')], ['Swept', F('Swept & long')], ['Swept left', flipF(F('Swept & long'))], ['Side part', F('Side part')], ['Swoop', F('Swoop & flick')],
    ['Curtains', F('Curtains')], ['Middle part', F('Long & straight')], ['Choppy', F('Choppy bob')], ['Spiky', F('Spiky')], ['Sprouty', F('Sprout')],
    ['Peekaboo', { front: { flare: .02, jag: 0, jagN: 5 }, part: .05, partA: -46, pts: [hp(-58, 4.62, 1), hp(-46, 5.16, 1), hp(-20, 4.94), hp(8, 4.76), hp(32, 4.5), hp(50, 4.3), hp(58, 4.24, 1)] }],
  ].map(([name, f]) => ({ name, f }));

  /* ---------- putting parts on */
  const maxTufts = L => { let n = 0; return L.filter(t => (n += 1) <= G.TUFT_MAX); };
  function setFringe(spec, f) {
    const back = spec.pts.filter(p => !isFront(p)), front = clone(f.pts), lim = Math.min(...back.map(p => Math.abs(p.a)));
    // a corner at the temple needs a little room before the side hair starts
    for (const p of front) if (Math.abs(p.a) > lim - 4) p.a = Math.sign(p.a)*(lim - 4);
    spec.pts = back.concat(front).sort((u, v) => u.a - v.a); Object.assign(spec.front, f.front); spec.part = f.part; spec.partA = f.partA; return spec;
  }
  // the style without its fringe or its extras: shape, back and sides
  function setBack(spec, s) {
    const h = open(clone(s)); spec.pts = spec.pts.filter(isFront).concat(h.pts.filter(p => !isFront(p)));
    const fr = { front: { flare: spec.front.flare, jag: spec.front.jag, jagN: spec.front.jagN }, part: spec.part, partA: spec.partA, pts: spec.pts.filter(isFront) };
    spec.top = h.top; spec.round = h.round; spec.wide = h.wide; spec.back = clone(h.back); spec.front.vol = h.front.vol; return setFringe(spec, fr);
  }
  const has = (spec, id) => spec.tufts.some(t => t.g === id);
  function addExtra(spec, id) { if (has(spec, id)) return; const e = EXTRAS.find(x => x.id === id); spec.tufts = maxTufts(clone(e.tufts).concat(spec.tufts)); }
  const dropExtra = (spec, id) => { spec.tufts = spec.tufts.filter(t => t.g !== id); };

  const fresh = () => { const S = { v: 2, spec: open(clone(STYLES[0].spec)), color: '#7a4b2a', color2: '#ff8fc2', where: 'none', style: 0, fringe: 2, own: [], lock: {} }; return S; };

  /* a whole style from the pictures. Extras that were added on purpose stay; the ones that came with the last style go */
  function pickStyle(S, i) {
    const s = STYLES[i], keep = S.lock.extras ? S.spec.tufts : S.spec.tufts.filter(t => S.own.includes(t.g)); S.style = i;
    if (S.lock.fringe) setBack(S.spec, s.spec); else { const was = S.spec; S.spec = open(clone(s.spec)); S.fringe = -1; void was; }
    S.spec.tufts = keep; const x = styleExtra[s.name]; if (x && !S.lock.extras) addExtra(S.spec, x);
  }
  const pickFringe = (S, i) => { setFringe(S.spec, FRINGES[i].f); S.fringe = i; };
  function toggleExtra(S, id) { if (has(S.spec, id)) { dropExtra(S.spec, id); S.own = S.own.filter(x => x !== id); return false; } addExtra(S.spec, id); S.own.push(id); return true; }

  /* ---------- sliders: 0 to 1 for the kid, whatever the engine needs underneath */
  const half = (spec, front) => spec.pts.filter(p => isFront(p) === front);
  const SPAN = { front: [4.3, 5.14], back: [2.75, 4.98] };
  const avg = L => L.reduce((s, p) => s + p.y, 0)/Math.max(1, L.length);
  // length moves the part's own outline up and down as one piece, so the cut keeps its shape; the back moves more than the sides
  function lenGet(spec, front) { const L = half(spec, front).filter(p => front ? Math.abs(p.a) < 50 : Math.abs(p.a) > 120); const [lo, hi] = SPAN[front ? 'front' : 'back']; return clamp((hi - avg(L.length ? L : half(spec, front)))/(hi - lo), 0, 1); }
  function lenSet(spec, front, v) { const d = (lenGet(spec, front) - v)*(SPAN[front ? 'front' : 'back'][1] - SPAN[front ? 'front' : 'back'][0]);
    for (const p of half(spec, front)) { const a = Math.abs(p.a), k = front ? (a < 50 ? 1 : .35) : (a > 120 ? 1 : .45); p.y = clamp(p.y + d*k, front ? 4.12 : HAIR_YMIN + .1, front ? 5.2 : 5.05); } }
  const lin = (o, k, lo, hi) => ({ get: s => clamp((o(s)[k] - lo)/(hi - lo), 0, 1), set: (s, v) => { o(s)[k] = lo + (hi - lo)*v; } });
  const SLIDE = {
    style: [
      { id: 'len', name: 'Length', get: s => lenGet(s, false), set: (s, v) => lenSet(s, false, v) },
      { id: 'puff', name: 'Puffy', get: s => clamp((s.back.vol - .02)/.36, 0, 1), set: (s, v) => { const d = .02 + .36*v; s.back.vol = d; s.front.vol = .02 + .30*v; s.top = .02 + .38*v; } },
      { id: 'wave', name: 'Wavy', get: s => clamp(s.back.wave/.15, 0, 1), set: (s, v) => { s.back.wave = .15*v; if (v) s.back.waveN = Math.round(5 + 3*v); } },
      { id: 'mess', name: 'Messy', get: s => clamp(s.back.jag/.42, 0, 1), set: (s, v) => { s.back.jag = .42*v; if (v) s.back.jagN = Math.round(6 + 3*v); } },
      Object.assign({ id: 'flick', name: 'Flick' }, lin(s => s.back, 'flare', -.06, .3)),
    ],
    fringe: [
      { id: 'flen', name: 'Length', get: s => lenGet(s, true), set: (s, v) => lenSet(s, true, v) },
      { id: 'fmess', name: 'Messy', get: s => clamp(s.front.jag/.36, 0, 1), set: (s, v) => { s.front.jag = .36*v; if (v) s.front.jagN = Math.round(4 + 3*v); } },
      Object.assign({ id: 'fflick', name: 'Flick' }, lin(s => s.front, 'flare', 0, .24)),
      Object.assign({ id: 'fpart', name: 'Parting' }, lin(s => s, 'part', 0, .1)),
    ],
  };
  // the chosen extra: every piece of the set changes together, keeping its own proportions
  const base = (id, k) => { const e = EXTRAS.find(x => x.id === id); return e.tufts.map(t => t[k]); };
  function exSlide(id, k, name, get, set, only) { const B = base(id, k), of = s => s.tufts.map((t, i) => [t, i]).filter(e => e[0].g === id && (only == null || e[1] === only)).map(([t], i) => [t, B[t.k == null ? i : t.k]]);
    return { id: k, name, get: s => { const t = of(s)[0]; return t ? clamp(get(t[0][k], t[1]), 0, 1) : 0; }, set: (s, v) => { for (const [t, b] of of(s)) t[k] = set(v, b == null ? t[k] : b); } }; }
  const extraSlides = (id, only) => [
    exSlide(id, 'len', 'Length', (v, b) => (v/b - .4)/1.4, (v, b) => clamp(b*(.4 + 1.4*v), .1, 2.8), only),
    exSlide(id, 'rad', 'Thick', (v, b) => (v/b - .5)/1.1, (v, b) => clamp(b*(.5 + 1.1*v), .03, .42), only),
    exSlide(id, 'lift', 'Up', (v, b) => (v - b + 60)/110, (v, b) => clamp(b - 60 + 110*v, -90, 90), only),
    exSlide(id, 'curl', 'Curly', v => (v + .2)/3.2, v => -.2 + 3.2*v, only),
    exSlide(id, 'q', 'Move', (v, b) => (v - b + .45)/.9, (v, b) => clamp(b - .45 + .9*v, .03, 2), only),
  ];

  const baseOf = t => { const L = EXTRAS.find(x => x.id === t.g).tufts; return L[t.k] || L[0]; };   // the piece as it was before anyone touched it
  const extraPanel = (id, only) => extraSlides(id, only).filter(s => s.id === 'curl');   // the rest is done by dragging the piece itself

  /* ---------- color: a main color, and a second one that goes somewhere */
  const COLORS = ['#1b1b1f', '#4a2f22', '#7a4b2a', '#a8703a', '#d9a441', '#f1d27a', '#ece8df', '#8e8e96', '#c2452d', '#e8743b', '#ff8fc2', '#c59bff', '#6c3fe0', '#5f8dff', '#4fd8c4', '#9be338'];
  const WHERES = ['none', 'tips', 'streaks', 'roots', 'fringe', 'extras'];
  function layer(S) {   // what the engine needs to know about where the second color goes
    const w = S.where, c = S.color2; if (w === 'none') return []; if (w === 'fringe') return [{ type: 'bangs', color: c }]; if (w === 'extras') return [{ type: 'tufts', color: c }];
    if (w === 'streaks') return [{ type: 'streaks', angles: [-150, -112, -74, -38, 0, 38, 74, 112, 150].map(a => a + 9), width: 15, color: c }];
    if (w === 'roots') return [{ type: 'roots', y: 5.0, color: c }];
    const ys = S.spec.pts.filter(p => Math.abs(p.a) > 90).map(p => p.y), lo = Math.min(...ys); return [{ type: 'tips', y: Math.min(4.92, lo + .62), color: c }]; }

  /* ---------- Random: every part that isn't locked is rolled on its own, then nudged, so two rolls are never the same */
  const NATURAL = [['#1b1b1f', 5], ['#4a2f22', 5], ['#7a4b2a', 6], ['#a8703a', 4], ['#d9a441', 4], ['#f1d27a', 3], ['#c2452d', 3], ['#e8743b', 2], ['#ece8df', 1.5], ['#8e8e96', 1]];
  const BRIGHT = ['#ff8fc2', '#ff5fa2', '#c59bff', '#6c3fe0', '#5f8dff', '#2f4be0', '#4fd8c4', '#9be338', '#ffc833', '#ef5023'];
  const near = (R, s, o, amt, lo, hi) => { const v = o.get(s); o.set(s, clamp(v + R.r(-amt, amt), lo == null ? 0 : lo, hi == null ? 1 : hi)); };
  const S_ = (part, id) => SLIDE[part].find(o => o.id === id);
  const roll = {
    style(S, R) {
      let i; do i = R.i(0, STYLES.length - 1); while (i === S.style); S.style = i; setBack(S.spec, STYLES[i].spec); const s = S.spec;
      near(R, s, S_('style', 'len'), .16, .02, .98); near(R, s, S_('style', 'puff'), .14, 0, .92);
      const long = S_('style', 'len').get(s) > .34; S_('style', 'wave').set(s, long && R.chance(.4) ? R.r(.25, .8) : 0);
      S_('style', 'mess').set(s, R.chance(.36) ? R.r(.15, .6) : 0); if (R.chance(.5)) S_('style', 'flick').set(s, R.r(.2, .72));
      if (!S.lock.fringe) return; },
    fringe(S, R) { let i; do i = R.i(0, FRINGES.length - 1); while (i === S.fringe); pickFringe(S, i); const s = S.spec; near(R, s, S_('fringe', 'flen'), .1, .04, .62);
      if (S_('fringe', 'fmess').get(s) > 0 || R.chance(.3)) S_('fringe', 'fmess').set(s, R.r(.12, .6)); if (R.chance(.35)) S_('fringe', 'fflick').set(s, R.r(.1, .6)); },
    extras(S, R) {
      S.spec.tufts = []; S.own = []; const n = R.weigh([[0, 40], [1, 46], [2, 14]]); if (!n) return;
      const main = R.weigh([['pony', 6], ['highpony', 6], ['pigtails', 6], ['twintails', 6], ['braids', 6], ['bun', 6], ['buns', 7], ['spikes', 6], ['mohawk', 3], ['sprout', 5], ['locks', 4]]), ids = [main];
      if (n > 1) { const goes = { pony: ['sprout', 'locks'], highpony: ['locks'], pigtails: ['sprout', 'bun', 'locks'], twintails: ['locks', 'sprout'], braids: ['buns', 'sprout', 'bun'], bun: ['locks', 'braids'], buns: ['locks', 'braids', 'sprout'], spikes: ['locks', 'pony'], mohawk: ['braids', 'locks'], sprout: ['locks', 'pigtails'], locks: ['bun', 'sprout'] }[main]; ids.push(R.pick(goes)); }
      for (const id of ids) { addExtra(S.spec, id); S.own.push(id); const L = extraSlides(id); near(R, S.spec, L[0], .22, .1, .85); near(R, S.spec, L[1], .2, .15, .8); near(R, S.spec, L[2], .14, .2, .9); if (['pony', 'highpony', 'pigtails', 'twintails', 'braids'].includes(id) && R.chance(.4)) L[3].set(S.spec, R.r(.3, .85)); } },
    color(S, R) {
      const natural = R.chance(.52); S.color = natural ? R.weigh(NATURAL) : R.pick(BRIGHT); { const [h, s, l] = hexHsl(S.color); S.color = hslHex((h + R.r(-7, 7) + 360) % 360, clamp(s + R.r(-.06, .06), 0, 1), clamp(l + R.r(-.04, .04), .08, .92)); }
      const opts = [['none', 56], ['tips', 14], ['streaks', 11], ['roots', 7], ['fringe', 6]]; if (S.spec.tufts.length) opts.push(['extras', 9]); S.where = R.weigh(opts);
      let c, n = 0; do c = natural ? R.pick(R.chance(.35) ? NATURAL.map(x => x[0]) : BRIGHT) : R.pick(BRIGHT.concat(['#1b1b1f', '#ece8df'])); while (n++ < 12 && Math.abs(lumOf(c) - lumOf(S.color)) < .14 && Math.abs(hexHsl(c)[0] - hexHsl(S.color)[0]) < 40); S.color2 = c; },
  };
  const PARTS = ['style', 'fringe', 'extras', 'color'];
  function random(S, only, seed) { const R = rng(seed), was = JSON.stringify([S.spec, S.color, S.color2, S.where]); let n = 0; do { for (const p of PARTS) if (only ? p === only : !S.lock[p]) roll[p](S, R); } while (JSON.stringify([S.spec, S.color, S.color2, S.where]) === was && ++n < 3); return S; }

  return { STYLES, FRINGES, EXTRAS, COLORS, WHERES, PARTS, SLIDE, extraSlides, extraPanel, baseOf, fresh, open, pickStyle, pickFringe, toggleExtra, has, layer, random, isFront, setFringe, setBack, addExtra };
})();


/* ===== hair-mesh.js ===== */
/* From a hair spec to a three.js mesh. Two colors live in one small picture: every vertex gets a weight for the second
   color, and the picture blends from the first to the second, so there are no seams. (From the live hair maker.) */
const HairMesh = (() => {
  const smh = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
  const angDist = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
  function weight(l, x, y, z, ang, isTuft) {
    if (l.type === 'streaks') { let d = 1e9; for (const a of l.angles) d = Math.min(d, angDist(ang, a)); const hw = l.width/2; return (1 - smh(hw, hw + 7, d))*(1 - smh(5.3, 5.48, y)); }
    if (l.type === 'tips') return smh(l.y, l.y - .28, y);
    if (l.type === 'roots') return smh(l.y - .06, l.y + .2, y);
    if (l.type === 'bangs') return isTuft ? 0 : (1 - smh(42, 62, Math.abs(ang)))*smh(5.24, 5.02, y);
    if (l.type === 'tufts') return isTuft ? 1 : 0; return 0;
  }
  function picture(c, c2) { const S = 32, cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d'), im = x.createImageData(S, S), A = rgbOf(c), B = rgbOf(c2);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = i/(S - 1), o = (j*S + i)*4; for (let k = 0; k < 3; k++) im.data[o + k] = A[k]*(1 - a) + B[k]*a; im.data[o + 3] = 255; } x.putImageData(im, 0, 0); return cv; }
  /* the plain numbers: positions, normals, uvs, triangles. `how` is a triangle limit, or a mesh density of the engine's */
  function data(S, how) {
    const g = typeof how === 'number' ? HairGen.hairUnder(S.spec, how) : HairGen.hairGeo(S.spec, how), L = Hair.layer(S)[0], n = g.p.length/3, uv = new Float32Array(n*2);
    for (let v = 0; v < n; v++) { const x = g.p[v*3], y = g.p[v*3 + 1], z = g.p[v*3 + 2]; uv[v*2] = .03 + .94*(L ? weight(L, x, y, z, Math.atan2(x, z)*180/Math.PI, v >= g.capN) : 0); uv[v*2 + 1] = .5; }
    return { p: new Float32Array(g.p), n: new Float32Array(g.n), uv, i: new Uint32Array(g.i), tris: g.i.length/3, tuftR: g.tuftR, tuftG: S.spec.tufts.map(t => t.g), tuftM: S.spec.tufts.map(t => !!t.mirror), color: S.color, color2: L ? L.color : S.color };
  }
  function mesh(S, how) {
    const d = data(S, how), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(d.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.n, 3)); g.setAttribute('uv', new THREE.BufferAttribute(d.uv, 2)); g.setIndex(new THREE.BufferAttribute(d.i, 1)); g.computeBoundingBox();
    const t = new THREE.CanvasTexture(picture(d.color, d.color2)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t })); m.userData = d; return m;
  }
  const drop = m => { if (!m) return; m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); };
  return { data, mesh, drop, picture };
})();


export { HairGen,Hair,HairMesh };
