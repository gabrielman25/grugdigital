// The smallest PDF that does the job: pages of plain vector shapes, so every pixel of the skin is a sharp square at any printer's resolution.
const enc = s => { const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
const join = l => { const o = new Uint8Array(l.reduce((n, b) => n + b.length, 0)); let i = 0; for (const b of l) { o.set(b, i); i += b.length; } return o; };
const N = n => { const s = (Math.round(n * 1000) / 1000).toString(); return s === '-0' ? '0' : s; };

// A page to draw on, in mm from its top left corner
export class Page {
  constructor(w, h) { this.w = w; this.h = h; this.o = []; this.f = this.s = ''; }
  fill(c) { const t = c.map(v => N(v / 255)).join(' ') + ' rg'; if (t !== this.f) this.o.push(this.f = t); return this; }
  pen(c, w, cap = 1) { const t = c.map(v => N(v / 255)).join(' ') + ` RG ${N(w)} w ${cap} J ${cap} j`; if (t !== this.s) this.o.push(this.s = t); return this; }
  rect(x, y, w, h) { this.o.push(`${N(x)} ${N(y)} ${N(w)} ${N(h)} re f`); return this; }
  path(P, how = 'f', close = true) { this.o.push(P.map((p, i) => `${N(p[0])} ${N(p[1])} ${i ? 'l' : 'm'}`).join(' ') + (close ? ' h ' : ' ') + how); return this; }
  line(a, b) { return this.path([a, b], 'S', false); }
  circle(x, y, r, how = 'S') { const k = r * .5523, c = (...a) => a.map(N).join(' '); this.o.push(`${c(x + r, y)} m ${c(x + r, y + k, x + k, y + r, x, y + r)} c ${c(x - k, y + r, x - r, y + k, x - r, y)} c ${c(x - r, y - k, x - k, y - r, x, y - r)} c ${c(x + k, y - r, x + r, y - k, x + r, y)} c h ${how}`); return this; }
  clip(P, draw) { this.o.push('q'); this.path(P, 'W n'); const f = this.f, s = this.s; draw(); this.o.push('Q'); this.f = f; this.s = s; return this; }
  // a bent line: where it starts, then two handles and an end for each bend
  curve(a, ...c) { this.o.push(`${a.map(N).join(' ')} m ${c.map(q => q.map(N).join(' ') + ' c').join(' ')} S`); return this; }
  // words or a number with its middle at x, y. size: the height of a digit. turn: by how much, clockwise
  text(t, x, y, size, turn = 0) { const pt = size / .716, wide = [...t].reduce((n, c) => n + (c === ' ' ? .278 : /[il.]/.test(c) ? .278 : /m/.test(c) ? .889 : .556), 0) * pt, c = Math.cos(turn), s = Math.sin(turn), a = -wide / 2, b = size / 2, M = v => (Math.round(v * 1e5) / 1e5).toString(); this.o.push(`BT /F ${N(pt)} Tf ${M(c)} ${M(s)} ${M(s)} ${M(-c)} ${N(x + a * c - b * s)} ${N(y + a * s + b * c)} Tm (${t.replace(/[()\\]/g, '\\$&')}) Tj ET`); return this; }
}
const deflate = async b => { if (typeof CompressionStream === 'undefined') return null; try { return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()); } catch { return null; } };

export async function pdf(pages, title) {
  const out = [enc('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')], at = []; let len = out[0].length;
  const obj = (n, ...body) => { at[n] = len; const b = join([enc(`${n} 0 obj\n`), ...body.map(x => typeof x === 'string' ? enc(x) : x), enc('\nendobj\n')]); out.push(b); len += b.length; }, mm = 72 / 25.4;
  obj(1, '<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>');   // printed at its true size
  obj(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${5 + 2 * i} 0 R`).join(' ')}] >>`);
  obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'); obj(4, `<< /Title (${title.replace(/[()\\]/g, '\\$&')}) >>`);
  for (const [i, p] of pages.entries()) {
    const raw = enc(`${N(mm * 1000) / 1000} 0 0 ${-N(mm * 1000) / 1000} 0 ${N(p.h * mm)} cm\n` + p.o.join('\n')), z = await deflate(raw), b = z || raw;
    obj(5 + 2 * i, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${N(p.w * mm)} ${N(p.h * mm)}] /Resources << /Font << /F 3 0 R >> >> /Contents ${6 + 2 * i} 0 R >>`);
    obj(6 + 2 * i, `<< /Length ${b.length}${z ? ' /Filter /FlateDecode' : ''} >>\nstream\n`, b, '\nendstream');
  }
  const n = at.length; out.push(enc(`xref\n0 ${n}\n0000000000 65535 f \n${at.slice(1).map(a => String(a).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${n} /Root 1 0 R /Info 4 0 R >>\nstartxref\n${len}\n%%EOF\n`));
  return join(out);
}
