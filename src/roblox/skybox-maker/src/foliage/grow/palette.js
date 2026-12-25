// Colour reduction: median cut refined by k-means, 15-bit entries, ordered dithering.
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export function quantize(px, w, h, colours, dither) { // px: RGBA bytes, alpha is 0 or 255
  const N = w * h, pts = []; for (let i = 0; i < N; i++) if (px[i * 4 + 3]) pts.push([px[i * 4], px[i * 4 + 1], px[i * 4 + 2]]);
  const out = new Uint8ClampedArray(N * 4); if (!pts.length) return { out, pal: [] };
  const step = Math.max(1, Math.floor(pts.length / 9000)), sub = pts.filter((_, i) => i % step === 0), boxes = [sub];
  const span = b => { let best = [0, 0]; for (let c = 0; c < 3; c++) { let lo = 255, hi = 0; for (const p of b) { if (p[c] < lo) lo = p[c]; if (p[c] > hi) hi = p[c]; } const s = (hi - lo) * [.9, 1.2, .7][c]; if (s > best[0]) best = [s, c]; } return best; };
  while (boxes.length < colours) { let bi = -1, bs = 0, bc = 0; boxes.forEach((b, i) => { if (b.length < 2) return; b.sp ??= span(b); const s = b.sp[0] * Math.pow(b.length, .35); if (s > bs) { bs = s; bi = i; bc = b.sp[1]; } }); if (bi < 0) break; const b = boxes[bi].slice().sort((p, q) => p[bc] - q[bc]), m = b.length >> 1; boxes.splice(bi, 1, b.slice(0, m), b.slice(m)); }
  let pal = boxes.map(b => [0, 1, 2].map(c => b.reduce((s, p) => s + p[c], 0) / b.length));
  const near = (r, g, b) => { let k = 0, d = 1e9; for (let i = 0; i < pal.length; i++) { const p = pal[i], x = (p[0] - r) * .9, y = (p[1] - g) * 1.2, z = (p[2] - b) * .7, q = x * x + y * y + z * z; if (q < d) { d = q; k = i; } } return k; };
  for (let t = 0; t < 4; t++) { const s = pal.map(() => [0, 0, 0, 0]); for (const p of sub) { const k = s[near(...p)]; k[0] += p[0]; k[1] += p[1]; k[2] += p[2]; k[3]++; } pal = pal.map((p, i) => s[i][3] ? s[i].slice(0, 3).map(x => x / s[i][3]) : p); }
  pal = pal.map(p => p.map(x => Math.round(x / 255 * 31) / 31 * 255));
  const amp = dither * 150 / Math.cbrt(colours * 2.5);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (!px[i + 3]) continue; const o = (B4[(y & 3) * 4 + (x & 3)] / 15 - .5) * amp, p = pal[near(px[i] + o, px[i + 1] + o, px[i + 2] + o)]; out[i] = p[0]; out[i + 1] = p[1]; out[i + 2] = p[2]; out[i + 3] = 255; }
  return { out, pal };
}
