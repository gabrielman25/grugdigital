// The sheets on a canvas: the same drawing calls as Page in ../src/pdf.js, so what is on the screen is what the PDF holds.
const css = c => `rgb(${c.map(Math.round).join()})`;
export class Paint {
  // sx, sy: canvas pixels for one mm
  constructor(ctx, sx, sy = sx) { this.c = ctx; this.sx = sx; this.sy = sy; ctx.setTransform(sx, 0, 0, sy, 0, 0); }
  fill(c) { this.c.fillStyle = css(c); return this; }
  pen(c, w, cap = 1) { this.c.strokeStyle = css(c); this.c.lineWidth = w; this.c.lineCap = cap ? 'round' : 'butt'; this.c.lineJoin = 'round'; return this; }
  // edges on whole canvas pixels, so that no thin light line shows between two colours
  rect(x, y, w, h) { const { sx, sy } = this, a = Math.round(x * sx) / sx, b = Math.round(y * sy) / sy; this.c.fillRect(a, b, Math.round((x + w) * sx) / sx - a, Math.round((y + h) * sy) / sy - b); return this; }
  trace(P, close) { const c = this.c; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close) c.closePath(); }
  path(P, how = 'f', close = true) { this.trace(P, close); if (how !== 'S') this.c.fill(); if (how !== 'f') this.c.stroke(); return this; }
  line(a, b) { return this.path([a, b], 'S', false); }
  circle(x, y, r, how = 'S') { this.c.beginPath(); this.c.arc(x, y, r, 0, 7); how === 'f' ? this.c.fill() : this.c.stroke(); return this; }
  clip(P, draw) { this.c.save(); this.trace(P, true); this.c.clip(); draw(); this.c.restore(); return this; }
  curve(a, ...b) { this.c.beginPath(); this.c.moveTo(...a); for (const q of b) this.c.bezierCurveTo(...q); this.c.stroke(); return this; }
  text(t, x, y, size, turn = 0) { const c = this.c; c.save(); c.translate(x, y); c.rotate(turn); c.font = `700 ${size / .716}px Helvetica, Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(t, 0, size / 2); c.restore(); return this; }
}
