// Lays rectangles of the same scale on a square sheet. it: [{ w, h }] in metres. Returns px per metre and each one's place
export function pack(items, S, { best = 1e9, pad = 1, lo = 3 } = {}) {
  const order = items.map((_, i) => i).sort((a, b) => items[b].h - items[a].h), fit = k => { let x = 0, y = 0, row = 0; const out = []; for (const i of order) { const m = items[i].k ?? 1, w = Math.max(lo, Math.min(S - pad * 2, Math.round(items[i].w * k * m))) + pad * 2, h = Math.max(lo, Math.min(S - pad * 2, Math.round(items[i].h * k * m))) + pad * 2; if (x + w > S) { x = 0; y += row; row = 0; } if (y + h > S) return null; out[i] = { x: x + pad, y: y + pad, w: w - pad * 2, h: h - pad * 2 }; x += w; row = Math.max(row, h); } return out; };
  let a = 0, b = best, r = fit(best); if (r) return { k: best, at: r }; for (let i = 0; i < 22; i++) { const k = i ? (a + b) / 2 : Math.min(best, 4 * S); const q = fit(k); if (q) { a = k; r = q; } else b = k; } return r ? { k: a, at: r } : null;
}
