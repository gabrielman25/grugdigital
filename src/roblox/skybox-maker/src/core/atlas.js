// Packs charts into square atlases at an even texel density.
export function packSets(prop, size, { pad, maxDensity = 0 } = {}) {
  const sets = {}; pad = pad ?? Math.max(2, Math.round(size / 512));
  for (const part of prop.parts) {
    const m = part.mesh, S = sets[part.set] ||= { name: part.set, charts: [], size }; const lo = Array.from({ length: m.charts }, () => [1e9, 1e9, -1e9, -1e9]);
    for (let i = 0; i < m.verts; i++) { const b = lo[m.c[i]], u = m.u[i * 2], v = m.u[i * 2 + 1]; if (u < b[0]) b[0] = u; if (v < b[1]) b[1] = v; if (u > b[2]) b[2] = u; if (v > b[3]) b[3] = v; }
    part.charts = lo.map(b => { if (b[0] > b[2]) return null; const w = (b[2] - b[0]) * part.density, h = (b[3] - b[1]) * part.density, c = { u0: b[0], v0: b[1], rot: h > w, w: Math.max(w, h), h: Math.min(w, h), k: part.density }; S.charts.push(c); return c; });
  }
  for (const S of Object.values(sets)) {
    const n = S.size, order = S.charts.slice().sort((a, b) => b.h - a.h || b.w - a.w); let area = 0; for (const c of order) area += c.w * c.h;
    const attempt = s => { // skyline, bottom-left
      const sk = [{ x: 0, y: 0, w: n }];
      for (const c of order) {
        const w = Math.max(1, Math.ceil(c.w * s)) + 1 + pad * 2, h = Math.max(1, Math.ceil(c.h * s)) + 1 + pad * 2; let best = null;
        for (const [W, H, r] of [[w, h, 0], [h, w, 1]]) { if (W > n || H > n) continue; for (let i = 0; i < sk.length; i++) { const x = sk[i].x; if (x + W > n) break; let y = 0, left = W, j = i, waste = 0; while (left > 0) { y = Math.max(y, sk[j].y); left -= sk[j].w; j++; } if (y + H > n) continue; left = W; for (let q = i; left > 0; q++) { const g = Math.min(left, sk[q].w); waste += (y - sk[q].y) * g; left -= g; } const sc = (y + H) * 1e3 + waste / W * 300; if (!best || sc < best.sc) best = { x, y, W, H, r, i, sc }; } }
        if (!best) return false;
        c.px = best.x + pad; c.py = best.y + pad; c.r2 = best.r; const top = { x: best.x, y: best.y + best.H, w: best.W }, out = []; for (const q of sk) { const a = q.x, b = q.x + q.w; if (b <= top.x || a >= top.x + top.w) out.push(q); else { if (a < top.x) out.push({ x: a, y: q.y, w: top.x - a }); if (b > top.x + top.w) out.push({ x: top.x + top.w, y: q.y, w: b - top.x - top.w }); } } out.push(top); out.sort((a, b) => a.x - b.x);
        for (let i = 0; i < out.length - 1; i++) if (out[i].y === out[i + 1].y) { out[i].w += out[i + 1].w; out.splice(i + 1, 1); i--; } sk.length = 0; sk.push(...out);
      } return true;
    };
    let a = 1, b = Math.min(n / Math.sqrt(area), maxDensity || 1e9), ok = false; for (let i = 0; i < 22 && b - a > .4; i++) { const m = i ? (a + b) / 2 : b * .999; if (attempt(m)) { a = m; ok = true; if (!i) break; } else b = m; } if (!attempt(a) && !ok) throw new Error('Atlas is too small for set ' + S.name);
    S.density = a; S.fill = area * a * a / n / n;
  }
  // write final pixel coordinates: part.px = [x, y] per vertex; part.ppm = pixels per metre
  for (const part of prop.parts) { const m = part.mesh, S = sets[part.set], s = S.density; part.ppm = s * part.density; part.px = new Float32Array(m.verts * 2); for (let i = 0; i < m.verts; i++) { const c = part.charts[m.c[i]]; let x = (m.u[i * 2] - c.u0) * c.k * s, y = (m.u[i * 2 + 1] - c.v0) * c.k * s, t; if (c.rot) { t = x; x = y; y = c.h * s - t; } if (c.r2) { t = x; x = y; y = c.w * s - t; } part.px[i * 2] = c.px + .5 + x; part.px[i * 2 + 1] = c.py + .5 + y; } }
  return sets;
}
