// Draws leaf outlines and branching venation into a source atlas.
// Channels: R = coverage, G = vein strength, B = per-leaflet tone. The GPU baker turns this into finished maps.
// Leaf space: y runs 0 (petiole) to 1 (tip), x is centred, and one unit is the leaf's length.
import { RNG, noise1, clamp, mix } from './util.js';
const TAU = Math.PI * 2;
const c = (r, g, b) => `rgb(${r * 255 | 0},${g * 255 | 0},${b * 255 | 0})`;

export function halfWidth(o, t) {
  t = clamp(t, 0, 1); const a = o.a ?? .6, b = o.b ?? 1, p = a / (a + b);
  let w = Math.pow(t, a) * Math.pow(1 - t, b) / (Math.pow(p, a) * Math.pow(1 - p, b));
  if (o.lobe) w *= 1 - o.lobe * Math.pow(.5 + .5 * Math.cos(TAU * Math.pow(t, .85) * Math.round(o.lobes)), 1.4) * Math.min(1, t * 6);
  return w * (o.w ?? .3) * .5;
}
// A vein is stroked in soft layers, so the baked height has a rounded profile and not a flat step.
function vein(x, pts, w0, w1, str) {
  x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
  for (const [k, a] of [[3.2, .16], [1.8, .28], [.8, .56]]) {
    x.strokeStyle = c(0, str * a, 0); const n = pts.length - 1, step = n > 6 ? 2 : 1;
    for (let i = 0; i < n; i += step) { x.lineWidth = Math.max(.0009, mix(w0, w1, i / n) * k); x.beginPath(); x.moveTo(...pts[i]); for (let j = 1; j <= step && i + j <= n; j++) x.lineTo(...pts[i + j]); x.stroke(); }
  }
  x.globalCompositeOperation = 'source-over';
}
function stalk(x, pts, w0, w1, tone = .5) {
  x.lineCap = 'round'; const n = pts.length - 1;
  for (const [k, g] of [[1, .55], [.6, .8], [.25, 1]]) for (let i = 0; i < n; i++) { x.strokeStyle = c(1, g, tone); x.lineWidth = mix(w0, w1, i / n) * k; x.beginPath(); x.moveTo(...pts[i]); x.lineTo(...pts[i + 1]); x.stroke(); }
}

// One lamina with its own veins, drawn at (px,py) pointing along `ang`.
export function lamina(x, o, rng, px, py, ang, len, tone, detail = 2) {
  x.save(); x.translate(px, py); x.rotate(ang); x.scale(len, len);
  const N = detail > 1 ? 220 : detail ? 60 : 22, nz = noise1(rng), nz2 = noise1(rng), bend = (o.arc ?? .04) * rng.n(), wob = o.wob ?? .03;
  const mid = t => bend * Math.sin(Math.PI * t), side = {};
  const teeth = Math.round(o.teeth || 0);
  for (const s of [-1, 1]) {
    const asym = 1 + rng.n() * .05, pts = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N; let w = halfWidth(o, t) * asym, y = t;
      w *= 1 + wob * (nz(t * 5 + s * 40) + .6 * nz2(t * 17 + s * 90) + (o.frill || 0) * nz(t * 60 + s * 70));
      if (teeth) { const q = t * teeth, f = q - Math.floor(q), e = (o.serr || .02) * Math.sin(Math.PI * Math.min(1, t * 1.05)) * (1 + .4 * nz(Math.floor(q) * 3.7 + s)); w += e * (f < .82 ? f / .82 : (1 - f) / .18) - e * .3; y += f * e * .7; }
      pts.push([mid(t) + s * Math.max(0, w), Math.min(y, 1)]);
    }
    side[s] = pts;
  }
  const path = () => { x.beginPath(); side[-1].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); for (let i = N; i >= 0; i--) x.lineTo(...side[1][i]); x.closePath(); };
  path(); x.fillStyle = c(1, 0, tone); x.fill(); x.save(); path(); x.clip();
  const vw = o.veinW ?? .012, line = (f, n) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  if (o.parallel) {
    const m = Math.round(o.parallel);
    for (let i = -m; i <= m; i++) if (i) { const k = i / (m + .5) + rng.n() * .01; vein(x, line(t => [mid(t) + k * halfWidth(o, t), t], 24), vw * (i % 4 ? .16 : .3), vw * .1, i % 4 ? .3 : .55); }
  } else if (detail) {
    const n = Math.round(o.veins ?? 9), rise = o.rise ?? .2, secs = { '-1': [], '1': [] };
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
      const t0 = (o.v0 ?? .03) + .9 * Math.pow((i + (s > 0 ? .4 : 0) + rng.n() * .12) / n, o.vp ?? 1.05); if (t0 < 0) continue;
      const t1 = Math.min(.995, t0 + rise * (1 - t0 * .45) * (1 + rng.n() * .1)), hw = halfWidth(o, t1) + .01, hook = rng.n() * .012;
      const pts = line(u => { const v = Math.pow(u, 1.25); return [mid(t0) + s * hw * u, t0 + (t1 - t0) * mix(u, v, .8) + hook * Math.sin(u * 7)]; }, 12);
      secs[s].push(pts); vein(x, pts, vw * .55, vw * .14, .78);
    }
    if (detail > 1) for (const s of [-1, 1]) for (let i = 0; i < secs[s].length; i++) {
      const A = secs[s][i], B = secs[s][i + 1]; const m = 9 + rng.i(0, 5);
      for (let k = 1; k < m; k++) {                                             // tertiary ladder between neighbouring secondaries
        const u = (k + rng.n() * .3) / m * 11.9, i0 = clamp(Math.floor(u), 0, 11), f = u - i0, p = [mix(A[i0][0], A[i0 + 1][0], f), mix(A[i0][1], A[i0 + 1][1], f)];
        const e = B ? B[clamp(i0 + rng.i(-1, 1), 0, 12)] : [p[0] * .9, p[1] + .08], j = () => rng.n() * .008;
        const mx = mix(p[0], e[0], .5) + j(), my = mix(p[1], e[1], .5) + j();
        vein(x, [p, [mix(p[0], mx, .5) + j(), mix(p[1], my, .5)], [mx, my], e], vw * .16, vw * .12, .42);
        if (rng.r() < .7) vein(x, [[mx, my], [mx + s * rng.f(.01, .03), my + j()], [mx + s * rng.f(.02, .05), my + j() * 2]], vw * .12, vw * .07, .3);
      }
    }
  }
  vein(x, line(t => [mid(t), t * .985], detail > 1 ? 30 : 6), vw * (o.ribW ?? 1.5), vw * .2, 1);
  x.restore();
  if (o.cuts) { // split and holed leaves such as monstera
    const n = Math.round(o.veins ?? 9); x.fillStyle = '#000';
    for (const s of [-1, 1]) for (let i = 0; i < n - 1; i++) {
      const t0 = .1 + .82 * (i + .75) / n, t1 = Math.min(1, t0 + .13), hw = halfWidth(o, t1); if (rng.r() < .12) continue;
      const inn = rng.f(.3, .5), wd = rng.f(.02, .032);
      x.beginPath(); const q = u => [s * hw * u * 1.35, mix(t0, t1, u * 1.35)];
      const a = q(inn), b = q(1.0), nx = -.3 * s, ny = 1; x.moveTo(...a); x.quadraticCurveTo(a[0] + s * .02, a[1] + wd * 1.6, b[0], b[1] + wd * 1.7); x.lineTo(b[0] + s * .1, b[1]); x.lineTo(b[0], b[1] - wd * .8); x.quadraticCurveTo(a[0] + s * .02, a[1] - wd * 1.2, ...a); x.fill();
      if (rng.r() < .65) { const h = q(rng.f(.2, .28)); x.beginPath(); x.ellipse(h[0], h[1], rng.f(.018, .034), rng.f(.007, .013), s * .55, 0, TAU); x.fill(); }
    }
  }
  x.restore();
}

const T = {
  simple(x, o, r) { const p = o.pet ?? .1; if (p > .005) stalk(x, [[0, 0], [r.n() * .01, p * .5], [0, p + .03]], o.petW ?? .016, (o.petW ?? .016) * .8); lamina(x, o, r, 0, p, 0, .985 - p, r.f(.35, .65), 2); },
  // Fan of overlapping lobes joined by a web: maple, grape, pumpkin, cotton.
  palmate(x, o, r) {
    const p = o.pet ?? .2, n = Math.round(o.n ?? 5) | 1, L = .97 - p, arcs = [], tone = r.f(.4, .6);
    for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) / ((n - 1) / 2 || 1); arcs.push({ a: k * (o.fan ?? 1.9) + r.n() * .04, l: L * (1 - (o.fall ?? .4) * Math.pow(Math.abs(k), 1.2)) * (1 + r.n() * .03) }); }
    const tip = (q, f) => [-Math.sin(q.a) * q.l * f, p + Math.cos(q.a) * q.l * f];
    const web = o.web ?? .5; x.fillStyle = c(1, 0, tone); x.beginPath(); x.moveTo(0, p + .01);
    arcs.forEach((q, i) => { const m = tip(q, web * 1.18); if (!i) x.lineTo(...m); else { const g = { a: (q.a + arcs[i - 1].a) / 2, l: (q.l + arcs[i - 1].l) / 2 }; x.quadraticCurveTo(...tip(g, web * .97), ...m); } });
    x.closePath(); x.fill();
    const order = arcs.map((q, i) => [Math.abs(q.a), q]).sort((a, b) => b[0] - a[0]);
    for (const [, q] of order) lamina(x, { ...o, pet: 0 }, r, 0, p, q.a, q.l, tone, 2);
    for (const [, q] of order) vein(x, Array.from({ length: 13 }, (_, i) => tip(q, i / 12 * .96)), (o.veinW ?? .012) * 1.3, .002, 1);
    stalk(x, [[0, 0], [r.n() * .012, p * .5], [0, p]], o.petW ?? .016, o.petW ?? .016);
  },
  // Leaflets along a rachis: tomato, rose, walnut; `sub` recurses for fern and carrot.
  pinnate(x, o, r, depth = 0) {
    const p = o.pet ?? .12, n = Math.round(o.pairs ?? 5), L = .96 - p, cv = r.n() * .03, mid = t => cv * Math.sin(Math.PI * t), end = o.noTip ? 1 : 1 - (o.tip ?? .28);
    for (let i = 0; i < n; i++) for (const s of r.r() < .5 ? [-1, 1] : [1, -1]) {
      const t = (i + .3 + s * (o.alt ?? .1) + r.n() * .08) / n, y = p + L * end * Math.pow(clamp(t), o.sp ?? .95);
      const prof = Math.pow(Math.sin(Math.PI * clamp(mix(o.lo ?? .3, 1, t) * .97)), o.pf ?? .7), len = (o.leaflet ?? .3) * prof * (1 + r.n() * .08), a = -s * ((o.ang ?? 1.05) - t * (o.close ?? .35) + r.n() * .07);
      if (len < .008) continue;
      if (o.sub) { x.save(); x.translate(mid(t), y); x.rotate(a); x.scale(len, len); T.pinnate(x, { ...o.sub, pet: .02 }, r, depth + 1); x.restore(); }
      else lamina(x, o, r, mid(t), y, a, len, r.f(.25, .75), depth ? 0 : o.lod ?? 2);
    }
    if (!o.noTip) { const y = p + L * end; if (o.sub) { x.save(); x.translate(mid(end), y); x.scale(o.tip ?? .28, o.tip ?? .28); T.pinnate(x, { ...o.sub, pet: .02 }, r, depth + 1); x.restore(); } else lamina(x, o, r, 0, y, r.n() * .08, L * (o.tip ?? .28) + .02, r.f(.35, .65), depth ? 0 : o.lod ?? 2); }
    stalk(x, Array.from({ length: 9 }, (_, i) => [mid(i / 8), i / 8 * (p + L * end)]), o.petW ?? .014, .004);
  },
  // Needles around a twig, back to front so each one overlaps the last.
  needles(x, o, r) {
    const n = Math.round(o.count ?? 160), y1 = o.tuft ? .2 : .8; stalk(x, [[0, 0], [0, y1 * .5], [0, y1]], .022, .012, .1);
    for (let i = 0; i < n; i++) {
      const s = r.sign(), t = o.tuft ? r.f(.02, 1) : i / n, y = t * y1, a = -s * (o.tuft ? r.f(0, 1.15) * (1.1 - t * .5) : mix(o.ang ?? .95, .25, t * t) * r.f(.55, 1.1)), l = (o.len ?? .2) * r.f(.75, 1.1) * (o.tuft ? 1 : 1 - t * t * .35), b = r.n() * .12;
      const ex = -Math.sin(a) * l, ey = Math.cos(a) * l, m = [ex * .5 - ey * b * .5, y + ey * .5 + ex * b * .5]; const w = o.nw ?? .01, tn = r.r();
      for (const [k, g] of [[1, 0], [.35, .5]]) { x.strokeStyle = c(1, g, tn); x.lineCap = 'round'; x.lineWidth = w * k; x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(...m, ex, y + ey); x.stroke(); }
    }
  }
};

export function* leafAtlas(o, seed) {
  const cols = o.cols, rows = o.rows, W = o.px, H = o.px, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); const tw = W / cols, th = H / rows;
  for (let i = 0; i < cols * rows; i++) {
    const cx = (i % cols + .5) * tw, cy = (Math.floor(i / cols) + 1) * th;
    x.save(); x.beginPath(); x.rect(cx - tw / 2, cy - th, tw, th); x.clip();
    x.translate(cx, cy); x.scale(tw / o.aspect, -th); x.translate(0, .006); x.lineJoin = 'round';
    (T[o.type] || T.simple)(x, o, new RNG(seed + i * 977)); x.restore(); yield;
  }
  return cv;
}
