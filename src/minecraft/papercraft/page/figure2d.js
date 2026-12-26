// The finished figure as a flat picture, without a graphics card: for the small pictures, and for the big one where there is no WebGL.
import { fold, place, stand, move, aim } from '../src/fold.js'; import { onPage } from '../src/sheet.js';
// a side: where it is seen, and its rectangle on the page. For a piece that lies turned on its page the rectangle's own corners, so that it needs no turning later
function face(it, q, [x, y, w, h], light, page, cut) {
  const at = onPage(it), a = at([x, y]); if (!it.turn) return { q, light, page, uv: [...a, w, h], cut };
  const [A, B, C] = q; return { q: [C, A, C.map((v, i) => v + B[i] - A[i])], light, page, uv: [a[0] - h, a[1], h, w], cut: cut?.map(([s, t]) => [1 - t, s]) };
}
const SUN = [-.45, -.75, -.6].map(v => v / Math.hypot(.45, .75, .6));
/* ctx: a canvas of w x h pixels. pics: the sheets as canvases, `scale` pixels for a mm. yaw: which way it faces, pitch: from how far above it is seen. only: these pieces. foot: this many times nearer, with the base at the bottom */
export function figure2d(ctx, w, h, m, pics, { pose = m.pose, yaw = .5, pitch = .22, only, fill = .92, extra, foot = 0 } = {}) {
  const T = stand(m.pieces, pose), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), scale = pics[0].width / m.size[0];
  const see = p => { const x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy; return [x, p[1] * cp - z * sp, z * cp + p[1] * sp]; }, faces = [];
  // arms lie wholly beside the rest, so whatever is farther away goes first: the far arm, everything in the middle from the ground up, the near arm
  const far = sy > 0 ? 'armR' : 'armL', near = sy > 0 ? 'armL' : 'armR', hand = s => { const h = m.pieces.find(p => p.id === 'hold' + s); return h ? { id: h.id, front: aim(T[h.id], [0, 0, h.flip ? 1 : -1])[2] < -.3 } : null; }, ha = hand(far.slice(3)), hb = hand(near.slice(3)), base = ['step', 'wallB', 'wallF', 'stand'];
  const order = [...base, ...(ha && !ha.front ? [ha.id] : []), far, 'body', 'head', ...(ha?.front ? [ha.id] : []), near, ...(hb ? [hb.id] : [])];   // what is held lies in front of its hand, or beside it
  for (const id of order) { if (only && !only.includes(id)) continue; let page = -1, it; m.pages.forEach((p, n) => p.items.forEach(i => { if (i.piece.id === id) { page = n; it = i; } })); if (!it) continue; const piece = it.piece, F = fold(piece);
    for (const p of piece.panels) { const f = F.panels[p.id], N = aim(T[id], f.N), v = see(N); if (v[2] > -.001) continue; const light = .72 + .28 * Math.max(0, N[0] * SUN[0] + N[1] * SUN[1] + N[2] * SUN[2]); let a = 0;
      if (p.cut) { const q = [[p.x, p.y], [p.x + p.w, p.y], [p.x, p.y + p.h]].map(c => see(move(T[id], place(f, c)))); faces.push(face(it, q, [p.x, p.y, p.w, p.h], light, page, p.cut.map(([x, y]) => [x / p.w, y / p.h]))); continue; }
      for (let i = 1; i <= p.cols; i++) if (i === p.cols || p.from[i] !== p.from[a] || p.to[i] !== p.to[a]) { const [x0, y0, x1, y1] = [p.x + a * p.cw, p.y + p.from[a] * p.ch, p.x + i * p.cw, p.y + p.to[a] * p.ch], q = [[x0, y0], [x1, y0], [x0, y1]].map(c => see(move(T[id], place(f, c)))); faces.push(face(it, q, [x0, y0, x1 - x0, y1 - y0], light, page)); a = i; } } }
  if (extra) faces.push(...extra(see, T));
  let l = 1e9, r = -1e9, t = 1e9, b = -1e9; for (const { q, cut } of faces) for (const p of (cut || [[0, 0], [1, 0], [0, 1], [1, 1]]).map(([x, y]) => [0, 1].map(i => q[0][i] + (q[1][i] - q[0][i]) * x + (q[2][i] - q[0][i]) * y))) { l = Math.min(l, p[0]); r = Math.max(r, p[0]); t = Math.min(t, p[1]); b = Math.max(b, p[1]); }
  const k = Math.min(w / (r - l), h / (b - t)) * fill * (foot || 1), ox = w / 2 - (foot ? 0 : (l + r) / 2) * k, oy = foot ? h * .97 - b * k : h / 2 - (t + b) / 2 * k; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  for (const { q: [A, B, C], light, page, uv, pic, s = scale, cut } of faces) { const X = [(B[0] - A[0]) * k, (B[1] - A[1]) * k], Y = [(C[0] - A[0]) * k, (C[1] - A[1]) * k], lx = Math.hypot(...X) || 1, ly = Math.hypot(...Y) || 1, gx = .35 / lx, gy = .35 / ly;   // a hair wider, so that no line shows between two sides
    ctx.setTransform(X[0], X[1], Y[0], Y[1], ox + A[0] * k, oy + A[1] * k); if (cut) { ctx.save(); ctx.beginPath(); cut.forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.clip(); } ctx.drawImage(pic || pics[page], uv[0] * s, uv[1] * s, uv[2] * s, uv[3] * s, -gx, -gy, 1 + 2 * gx, 1 + 2 * gy); if (light < .995 && !pic) { ctx.fillStyle = `rgba(20,16,30,${(1 - light).toFixed(3)})`; ctx.fillRect(-gx, -gy, 1 + 2 * gx, 1 + 2 * gy); } if (cut) ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
