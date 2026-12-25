// Puts a bed together from its settings: frame, mattress, blanket, pillows and the small things.
import { Model } from './model.js';
import { Rng } from './rng.js';
import { CLOTHS, FRAMES, TRIMS, hash, metal, plush, ramp, solid, trimPaint, wood } from './materials.js';
import { cloth, EDGES } from './cloth.js';
import { BASE, BASES, BED, EXTRAS, FB, FEET, HEADS, PETS, POSTS, TOPS, X0, X1, ball } from './frame.js';
import { pillows } from './pillows.js';
export const GEMS = ['ruby', 'emerald', 'sapphire', 'amethyst'];
const E = .06, UP = 10;                     // the blanket's design counts from this height down the sides
export function build(item, { density = item.density || 16, high = true, shade = true, rays = 28 } = {}) { return compose(item, density, high).M.finish({ shade, rays }); }
/* the boxes alone, before anything is painted: { M, o }, o with the paints they use */
export function compose(item, density = item.density || 16, high = true) {
  const P = item.params, d = density === 8 ? 1 : 2, M = new Model(d), rng = new Rng(item.seed + ':parts'), sd = new Rng(item.seed + ':paint').int(1, 9999), C = n => CLOTHS[n] || n;
  const head = HEADS[P.head], over = TOPS[P.over] || TOPS.none, foot = over.tall && FEET[P.foot].open ? FEET.board : FEET[P.foot], W = FRAMES[P.frame].make(sd), T = trimPaint(P.trim, sd + 1), S = clothSide(P, sd, d);
  const books = ['#a33b3b', '#3a6ea5', '#4d8a4f', '#d0a240', '#6d4a8c'].map(c => solid(c, 3.4));
  const o = { M, P, d, W, T, S, rng, H: P.height, F: 9.3 + (P.height - 9.3) * .36, G: trimPaint(P.gem && P.gem !== 'same' ? P.gem : GEMS.includes(P.trim) ? P.trim : 'ruby', sd + 2), C: plush(ramp(C(P.cushion === 'same' ? P.blanket2 : P.cushion)), { seed: sd }), dark: solid('#3a3440', 2.6), glow: solid('#ffdf8a', 5, .4), leaf: leafy('#4f8a4a', sd), flower: solid(C(P.pillow1) === C('forest') ? '#efa3bd' : C(P.blanket2), 4.4), shape: solid(P.headColor === 'same' ? TRIMS[P.trim] : C(P.headColor), 3.8), pale: solid('#ece6d8', 4, .8), wood: wood(ramp('#7a5233'), { seed: sd }), fire: solid('#ee7d2e', 4.2, .5), night: solid('#2c3566', 3, .3), orange: solid('#e0812f', 3.7), fur: solid(['#3a363c', '#d98a45', '#e9e4da', '#8d8a90'][sd % 4], 3.6), bear: solid('#b07a48', 3.6), page: lined, sweet: swirl(C(P.headColor === 'same' ? P.blanket : P.headColor)), snow: solid('#eaf3fb', 4.6, .5), book: i => books[i], box: (n, a, b, p, s) => M.box(n, a, b, p, s) };

  // the body: always filled, so the game's own shape never shows. Wood below, mattress above
  const sheetR = ramp(C(P.sheet || 'white')), mat = c => c.f === 'up' ? [sheetR, 4.1 + ((Math.floor(c.x * d) + Math.floor(c.z * d)) % 2 ? .12 : -.12)] : [sheetR, 3.3 + (Math.abs(c.y - 8.6) < .5 / d + .01 ? -1 : 0) + (hash(c.z * d / 2, c.x * d / 2, sd) > .8 ? -.4 : 0)];
  M.box('frame', [X0, BASE, X0], [X1, 6, 32 + E], W, { along: 2 });
  M.box('mattress', [X0, 6, 1], [X1, BED - .1, 31], mat);
  M.box('head end', [X0, 6, X0], [X1, BED, 2], W, { along: 0 });
  if (!foot.open) M.box('foot end', [X0, 6, 30], [X1, BED, FB], W, { along: 0 }); else M.box('mattress end', [X0, 6, 31], [X1, BED - .1, 32 + E], mat);
  for (const s of [-1, 1]) M.box(s < 0 ? 'left rail' : 'right rail', [s < 0 ? -.55 : 16, 3, 2.6], [s < 0 ? 0 : 16.55, 5.6, foot.open ? 31.4 : 29.4], W, { along: 2 });
  BASES[P.base].make(o); 

  // head and foot
  const H0 = o.H; if (over.tall) o.H = Math.min(o.H, 19); o.top = o.H + (P.head === 'cushion' ? .8 : P.head === 'planks' ? -.25 : 0); if (P.head === 'low') o.top = BED + 1.7; void H0;
  head.make(o); foot.make(o);
  if (over.tall) { if (high) over.make(o); else for (const [x, z] of [[1.2, 1.2], [14.8, 1.2], [1.2, 30.8], [14.8, 30.8]]) M.box('tall post', [x < 8 ? X0 : 13.6, BASE, z < 16 ? X0 : 29.6], [x < 8 ? 2.4 : X1, BED + 2, z < 16 ? 2.4 : FB], W, { along: 1 }); }
  else if (P.posts !== 'none') { const p = POSTS[P.posts], low = foot.open ? BED + 1 : Math.max(BED + 2.4, o.F + .5); if (!head.free) { p.make(o, 1.44, 1.44, Math.max(o.H - (P.head === 'arch' || P.head === 'gable' || P.head === 'fan' ? 3 : 0) + .6, BED + 3), 'post 1'); p.make(o, 14.56, 1.44, Math.max(o.H - (P.head === 'arch' || P.head === 'gable' || P.head === 'fan' ? 3 : 0) + .6, BED + 3), 'post 2'); } if (!foot.open) { p.make(o, 1.44, 31.12, low, 'post 3'); p.make(o, 14.56, 31.12, low, 'post 4'); } }

  blanket(o, foot, sd); 
const pi = !P.pillowIcon || P.pillowIcon === 'same' ? P.icon : P.pillowIcon;
  pillows({ box: o.box, P: { ...P, icon: pi }, d, y: BED - .1 }, [{ shape: P.pillow, design: P.pillowDesign, colors: [C(P.pillow1), C(P.pillow2), C(P.blanket)], icon: pi, weave: P.pillowWeave }, { shape: P.small || P.pillow, design: P.smallDesign || 'plain', colors: [C(P.pillow2), C(P.pillow1), C(P.blanket)], icon: pi, weave: P.pillowWeave }, { shape: P.front || P.small || P.pillow, design: P.frontDesign || 'plain', colors: [C(P.pillow3 || P.blanket2), C(P.pillow1), C(P.pillow2)], icon: pi, weave: P.pillowWeave }].map(L => ({ ...L, d })));
  const X = EXTRAS[P.extra]; o.head = head; o.wide = head.wall && head.wall[1] - head.wall[0] > 15; if (!(X.wall && !head.wall) && !(X.wide && !o.wide)) X.make(o);
  const pet = PETS[P.pet]; pet.make(o, BED + (P.throw !== 'none' && !pet.near ? 1.05 : .5));   // near: it lies in front of the second blanket
  void metal; void wood; void TRIMS; void EDGES;
  return { M, o };
}
/* skirts, canopies and banners: the blanket's second color with a bright hem */
function clothSide(P, sd, d) { const C = n => CLOTHS[n] || n, A = ramp(C(P.skirt || P.blanket2)), B = ramp(C(P.blanket)); return c => { const hem = c.f !== 'up' && c.k < d; return [hem ? B : A, 3.4 + (hash(c.x * d / 2, c.z * d / 2, sd) - .5) * .8 + (c.l === 0 ? .6 : c.r === 0 ? -.8 : 0) + (c.t === 0 ? .4 : 0)]; }; }
const lined = (() => { const A = ramp('#efe8d8'); return c => [A, 4.2 - (c.f === 'up' && c.d > 1 && Math.floor(c.z * 2) % 2 ? 1.2 : 0) - (c.k === 0 ? .8 : 0)]; })();
const swirl = col => { const A = ramp(col), B = ramp('#f0ebe0'); return c => { const x = c.x - (c.box.a[0] + c.box.b[0]) / 2, y = c.y - (c.box.a[1] + c.box.b[1]) / 2, q = Math.floor(Math.atan2(y, x) / Math.PI * 4 + Math.hypot(x, y) * 1.4 + 8); return [q & 1 ? A : B, 3.9]; }; };
const leafy = (c, s) => { const A = ramp(c); return q => [A, 3 + (hash(q.x * q.d, q.y * q.d + q.z * 3, s) - .5) * 3.4 + (q.t === 0 ? .8 : 0)]; };

/* the blanket: a flat top, a side piece on each side that is a little lower (so two beds next to each other hide it), the end where no footboard is, a turned-down edge, and a second blanket at the foot */
function blanket(o, foot, sd) {
  const { M, P, d } = o, C = n => CLOTHS[n] || n, open = !!foot.open, chest = P.foot === 'chest', top = P.long ? 8 : 10, zb = open ? 32.3 : chest ? 28.6 : 30, Y = BED + .55, low = P.drape === 'long' ? 3.2 : P.drape === 'short' ? 6.6 : 4.8;
  const under = o.d, use = cloth({ design: P.design, weave: P.weave, colors: [P.blanket, P.blanket2, P.blanket3, P.blanket4 === 'same' ? P.blanket2 : P.blanket4].map(C), icon: P.icon, seed: sd, d: under, top, end: P.throw !== 'none' ? 23 : zb });
  const hem = ramp(C(P.edgeColor || P.blanket2)), band = P.edge === 'trim' ? 1 : 0, st = sheetAt(use, { d, hem, band, low, end: zb, open, fold: true });
  M.box('blanket', [X0, BED - .3, top], [X1, Y, zb], st);
  for (const s of [-1, 1]) M.box(s < 0 ? 'blanket left' : 'blanket right', [s < 0 ? -1 : 16, low, top], [s < 0 ? 0 : 17, Y - .4, open ? 32 : zb - .04], st);
  if (open) M.box('blanket end', [X0, low, 32], [X1, Y - .4, 33], st);
  edge(o, { s: P.edge, low, z0: top, z1: open ? 32.6 : zb, open, hem });
  if (P.fold !== 'none') { const w = P.fold === 'wide' ? 3.5 : 2, R = ramp(C(P.foldColor || P.sheet || 'white')), f = c => [R, 4 + (c.f === 'up' ? 0 : -.5) + (c.z > top + w - .9 && c.f === 'up' ? -.5 : c.z < top + .1 ? .5 : 0) + (hash(c.z * d, c.x * d / 3, sd) > .8 ? -.5 : 0)]; M.box('fold', [X0, Y - .3, top - .4], [X1, Y + .5, top + w], f); for (const s of [-1, 1]) M.box('fold side', [s < 0 ? -1.3 : 16, low + (P.edge === 'trim' ? 0 : .5), top - .4], [s < 0 ? 0 : 17.3, Y + .1, top + w], f); }
  if (P.throw !== 'none') { const z0 = chest ? 20 : 22, z1 = chest ? 25.5 : 27.5, use2 = cloth({ design: P.throwDesign || 'plain', weave: P.throwWeave || 'fluffy', colors: [P.throw, P.throw2 || P.blanket, P.blanket3].map(C), icon: P.icon, seed: sd + 9, d, top: z0, end: z1 }), hem2 = ramp(C(P.throw2 || P.blanket)), l2 = low - .3, st2 = sheetAt(use2, { d, hem: hem2, band: 0, low: l2, end: z1 }); M.box('throw', [X0, Y - .3, z0], [X1, Y + .55, z1], st2); for (const s of [-1, 1]) { M.box('throw side', [s < 0 ? -1.4 : 16, l2, z0 + .02], [s < 0 ? 0 : 17.4, Y + .15, z1 - .02], st2); for (let i = 0; i < 5; i++) M.box('throw tassel', [s < 0 ? -1.3 : 16.6, l2 - .9, z0 + .3 + i * 1.1], [s < 0 ? -.6 : 17.3, l2, z0 + .8 + i * 1.1], solid(C(P.throw2 || P.blanket), 3.2)); } }
}
/* finds the place on the flat cloth for a pixel on the top, a side or the end */
function sheetAt(use, { d, hem, band, low, end, open }) {
  return c => { let s = c.x - 8, t = c.z, drop = 0; if (c.f === 'west' || c.f === 'east') { drop = UP - c.y; s = c.f === 'west' ? -8 - drop : 8 + drop; } else if (c.f === 'south' || c.f === 'north') { drop = UP - c.y; t = (c.f === 'south' ? 32 : c.z) + drop; if (!open) t = c.z; } else if (c.x < 0 || c.x > 16) s = c.x < 0 ? -8 - .4 : 8.4;
    let [R, e] = use(s, t); const side = c.f !== 'up' && c.f !== 'down'; if (band && side && c.y < low + 1) { R = hem; e = 3.9; }
    if (side) { const a = c.f === 'south' ? c.x : c.z, q = hash(Math.floor(a / 2.5), 3, 11), f = (a / 2.5 % 1 + 1) % 1; e += (f < .3 ? .45 : f > .75 ? -.65 : 0) * (.5 + q) - (c.y < low + 1 / d ? .8 : 0) + (drop < 1.3 ? .4 : 0); }
    void end; return [R, e]; };
}
/* what hangs along the lower rim of a blanket. Made of boxes: the game may draw see-through pixels of a bed solid */
function edge(o, { s, low, z0, z1, open, hem }) {
  const { M, d } = o, one = t => c => [hem, t + (c.t < d ? .4 : 0) + (c.k === 0 ? -.8 : 0)]; if (s === 'plain' || s === 'trim') return;
  const run = (step, f) => { for (let z = z0 + .3; z + step <= z1 + .01; z += step) for (const q of [-1, 1]) f(q, z, 'side'); if (open) for (let x = .4; x + step <= 15.9; x += step) f(0, x, 'end'); };
  const put = (name, q, a, w, y0, y1, t, thick = .5) => { const e = [.9 - thick, .9]; if (q) M.box(name, [q < 0 ? -e[1] : 16 + e[0], y0, a], [q < 0 ? -e[0] : 16 + e[1], y1, a + w], one(t)); else M.box(name, [a, y0, 32 + e[0]], [a + w, y1, 32 + e[1]], one(t)); };
  if (s === 'fringe') { run(1, (q, a) => put('fringe', q, a, .55, low - 1.3, low, 3.6)); }
  if (s === 'scallop') run(3, (q, a) => { put('scallop', q, a + .1, 2.8, low - .7, low, 3.9); put('scallop low', q, a + .7, 1.6, low - 1.3, low - .7, 3.7); });
  if (s === 'teeth') run(2, (q, a) => { put('point', q, a, 1.9, low - .6, low, 3.9); put('point low', q, a + .5, .9, low - 1.3, low - .6, 3.6); });
  if (s === 'pompoms') run(2.6, (q, a) => { const p = q ? [q < 0 ? -.5 : 16.5, low - .55, a + .8] : [a + .8, low - .55, 32.5]; ball({ box: o.box }, 'pompom', p, .72, one(4.1)); });
  if (s === 'lace') run(2, (q, a) => { put('lace', q, a, 2, low - .6, low, 4.2); put('lace low', q, a + .2, .6, low - 1.2, low - .6, 4); put('lace low', q, a + 1.2, .6, low - 1.2, low - .6, 4); });
  if (s === 'icicles') run(1.5, (q, a) => { const l = [2, 1, 1.6, .8][Math.round(a / 1.5) & 3]; put('icicle', q, a + .2, .9, low - l, low, 4.4); });
  if (s === 'leaves') run(2.4, (q, a) => { const p = q ? [q < 0 ? -.9 : 16.3, a] : [a, 32.3]; void p; const e = q ? [[q < 0 ? -1 : 16.2, low - 1.2, a], [q < 0 ? -.2 : 17, low + .3, a + 1.7]] : [[a, low - 1.2, 32.2], [a + 1.7, low + .3, 33]]; M.box('leaf', e[0], e[1], o.leaf); });
  if (s === 'ruffle') run(1.4, (q, a) => put('ruffle', q, a, 1.4, low - 1.1, low, 3.5 + (Math.round(a / 1.4) & 1 ? .7 : 0), Math.round(a / 1.4) & 1 ? .85 : .55));
}
