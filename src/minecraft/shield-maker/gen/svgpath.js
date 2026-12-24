// Turns the kit's icon paths into closed lines of points, on their own 16 x 16 grid. Only used when emblems.js is written.
export function lines(d, step = .35) {
  const N = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || [], out = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, P = null, lx, ly, last = '';
  // the flags of an arc may be written with nothing between them, so numbers are read by hand there
  const src = d; let p = 0; const ws = () => { while (/[\s,]/.test(src[p] || '')) p++; }, num = () => { ws(); const m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(src.slice(p)); if (!m) throw new Error('number at ' + p); p += m[0].length; return +m[0]; }, flag = () => { ws(); return +src[p++]; }, more = () => { ws(); return /[\d.+-]/.test(src[p] || ''); };
  const to = (a, b) => { P.push([a, b]); x = a; y = b; }, bez = (a, b, e, f, g, h) => { const n = Math.max(2, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(e - a, f - b) + Math.hypot(g - e, h - f)) / step)), X = x, Y = y; for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; P.push([u ** 3 * X + 3 * u * u * t * a + 3 * u * t * t * e + t ** 3 * g, u ** 3 * Y + 3 * u * u * t * b + 3 * u * t * t * f + t ** 3 * h]); } x = g; y = h; };
  const arc = (rx, ry, rot, big, sweep, X, Y) => { if (!rx || !ry) return to(X, Y); const f = rot * Math.PI / 180, C = Math.cos(f), S = Math.sin(f), dx = (x - X) / 2, dy = (y - Y) / 2, a = C * dx + S * dy, b = -S * dx + C * dy; rx = Math.abs(rx); ry = Math.abs(ry); const l = a * a / rx / rx + b * b / ry / ry; if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); } const q = (big === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))), cx = q * rx * b / ry, cy = -q * ry * a / rx, mx = C * cx - S * cy + (x + X) / 2, my = S * cx + C * cy + (y + Y) / 2, t0 = Math.atan2((b - cy) / ry, (a - cx) / rx); let dt = Math.atan2((-b - cy) / ry, (-a - cx) / rx) - t0; if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI; const n = Math.max(2, Math.ceil(Math.abs(dt) * Math.max(rx, ry) / step)); for (let k = 1; k <= n; k++) { const t = t0 + dt * k / n; P.push([C * rx * Math.cos(t) - S * ry * Math.sin(t) + mx, S * rx * Math.cos(t) + C * ry * Math.sin(t) + my]); } x = X; y = Y; };
  for (;;) { ws(); if (p >= src.length) break; if (/[a-zA-Z]/.test(src[p])) c = src[p++]; const r = c === c.toLowerCase(), k = c.toUpperCase(), ox = r ? x : 0, oy = r ? y : 0;
    if (k === 'Z') { x = sx; y = sy; last = k; c = ''; continue; }
    if (k === 'M') { x = ox + num(); y = oy + num(); sx = x; sy = y; P = [[x, y]]; out.push(P); c = r ? 'l' : 'L'; } else {
      if (last === 'Z') { P = [[x, y]]; out.push(P); }
      if (k === 'L') to(ox + num(), oy + num()); else if (k === 'H') to(ox + num(), y); else if (k === 'V') to(x, oy + num());
      else if (k === 'C') { const a = ox + num(), b = oy + num(), e = ox + num(), f = oy + num(), g = ox + num(), h = oy + num(); bez(a, b, e, f, g, h); lx = e; ly = f; }
      else if (k === 'S') { const a = 'CS'.includes(last) ? 2 * x - lx : x, b = 'CS'.includes(last) ? 2 * y - ly : y, e = ox + num(), f = oy + num(), g = ox + num(), h = oy + num(); bez(a, b, e, f, g, h); lx = e; ly = f; }
      else if (k === 'Q') { const a = ox + num(), b = oy + num(), g = ox + num(), h = oy + num(); bez(x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, g + (a - g) * 2 / 3, h + (b - h) * 2 / 3, g, h); lx = a; ly = b; }
      else if (k === 'A') { const rx = num(), ry = num(), q = num(), b = flag(), s = flag(); arc(rx, ry, q, b, s, ox + num(), oy + num()); } else throw new Error('command ' + c); }
    last = k; }
  return out.filter(l => l.length > 2);
}
