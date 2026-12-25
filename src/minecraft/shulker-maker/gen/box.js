// Paints one box: the six faces of a closed box and what is inside, then cuts them into the game's picture.
import { hash } from './brush.js'; import { Face, clamp } from './face.js'; import { ramp, lightRamp, COLORS, labOf } from './colors.js'; import { WALLS, PATTERNS } from './walls.js'; import * as P from './parts.js'; import { inside } from './inside.js'; import { LID, BASE, HEAD, SIZE, CELL, SIDES } from './layout.js';
/* which color a part really has: its own, or the dye when the design dyes that part */
export const DYED = { wall: { name: 'Walls', parts: ['wall'] }, lid: { name: 'Lid', parts: ['lid'] }, frame: { name: 'Frame', parts: ['frame'] }, bands: { name: 'Bands', parts: ['bandColor'] }, second: { name: 'Second color', parts: ['color2'] }, stripe: { name: 'Painted stripe', parts: ['stripe'] }, built: { name: 'What is built in', parts: ['front'] } };
const inkFor = id => labOf(id, 3)[0] > .6 ? 'charcoal' : 'cream';
export function paint(p, seed, d, dye) {
  const on = k => dye && p.dyeOn === k ? 'dye_' + dye : null, wall = on('wall') || p.color, lid = on('lid') || (p.lidColor !== 'same' ? p.lidColor : wall), frame = on('frame') || (p.frameColor === 'same' ? wall : p.frameColor), band = on('bands') || p.bandColor, stripeC = on('stripe') || p.stripeColor, metal = p.metal, W = WALLS[p.wall], two = p.halves === 'two';
  const R = { wall: ramp(wall), lid: ramp(lid), frame: ramp(frame), band: ramp(band), stripe: ramp(stripeC), metal: ramp(metal), dark: ramp('charcoal'), rope: ramp('rope'), paper: ramp('paper'), glow: lightRamp(p.glow), second: ramp(on('second') || p.color2), front: ramp(on('built') || (p.builtColor === 'same' ? wall : p.builtColor)), lock: ramp(p.lock === 'same' ? metal : p.lock) }, faces = {};
  const latchBusy = p.latch !== 'none', B = P.BUILT[p.built], fronts = side => B.all || (p.builtOn === 'all' ? side !== 'top' : side === 'south');
  for (const side of [...SIDES, 'top']) {
    const f = new Face(32, 32, d), s = seed + (side === 'top' ? 90 : SIDES.indexOf(side) * 13); f.side = side; f.top = side === 'top'; f.end = side === 'west' || side === 'east'; f.shade = p.shade; f.tongue = new Uint8Array(f.w * f.h); f.flat = new Uint8Array(f.w * f.h); f.crack = new Uint8Array(f.w * f.h);
    const pat = PATTERNS[p.pattern].at, dir = f.top && p.topTurn, S0 = W.make(s, d), surf = dir ? (u, v, x, y) => S0(v, u, y, x) : S0, rimmed = { rim: W.open ? .3 : .55, drop: 0, near: 0 };
    P.put(f, 'wall', () => true, (u, v, x, y) => { const t = surf(u, v, x, y); if (W.kind === 'wood' && t !== null && t <= .5) f.crack[v * f.w + u] = 1; if (t === null) return null; const k = pat ? +pat(x, y, seed, f) : 0; return [k === 1 || k === 2 ? R.second : f.top || y < 16 ? R.lid : R.wall, k > 1 ? t - 1 : t]; }, rimmed);
    const c = { s, d, two: two && !f.top, metal: R.metal, dark: R.dark, rope: R.rope, glow: R.glow, wall: R.lid, lock: R.lock, tab: ramp('brown'), wood: ramp(W.kind === 'wood' && p.color !== 'teak' ? 'teak' : 'oak'), paper: R.paper, band: R.band, F: R.front, grainy: W.kind === 'wood', pip: ramp(inkFor(wall)), pipTone: inkFor(wall) === 'cream' ? 4 : 1.6, gem: ramp(p.glow) };
    P.stripe(f, p.stripe, R.stripe);
    // paint on the wall itself comes first, so frames and metal lie over it. Only a barrel is painted over its hoops, or little would show
    const under = f.top || p.mark === 'text' && !p.markLow || p.stripe === 'lid' || p.stripe === 'wrap' && !f.end ? ((f.top ? !['none', 'base'].includes(p.stripe) : p.stripe === 'lid' || p.stripe === 'wrap' && !f.end) ? stripeC : lid) : wall, ink = p.markColor === 'auto' ? inkFor(under) : p.markColor, put = o => P.mark(f, { R: ramp(ink), ...o });
    const seen = p.markOn === 'all' || (p.markOn === 'top') === f.top, big = p.markSize; const paintMark = () => { if (p.mark !== 'none' && seen && !(p.built !== 'none' && fronts(side)) && (f.top ? p.crown === 'none' : p.mark === 'text' && !p.markLow ? f.end || side === 'north' || ['none', 'clips'].includes(p.latch) : !(side === 'south' && latchBusy) && !(f.end && p.handles !== 'none'))) p.mark === 'text' ? put({ text: p.text, size: 1, y: f.top ? 16 : p.stripe === 'lid' ? 8 : p.markLow ? 24 : 8 }) : put({ icon: p.mark === 'own' ? 'own:' + p.drawing : p.mark, size: big }); }; if (p.bands !== 'hoops') paintMark();
    if (fronts(side)) B.put(f, c); P.BRACES[f.top && !p.braceTop ? 'none' : p.brace].put(f, { ...c, R: R.frame });
    P.FRAMES[p.frame].put(f, { ...c, R: R.frame });
    P.CAPS[p.caps].put(f, { ...c, R: R.metal });
    P.BANDS[p.bands].put(f, { ...c, R: R.band, metal: R.metal, at: p.bandAt === 'wide' ? [5, 24] : p.bandAt === 'near' ? [9, 20] : [14.5 | 0] });
    if (p.bands === 'hoops') paintMark(); if (p.label && side === (p.label === 'west' ? 'west' : 'south')) P.label(f, { paper: R.paper, ink: R.dark }, 18, 19); if (p.label && f.top) P.label(f, { paper: R.paper, ink: R.dark }, p.bands === 'tape' ? 20 : 17, 19);
    if (side === 'south') P.LATCHES[p.latch].put(f, { ...c, R: R.metal });
    if (f.end) if (!(p.built !== 'none' && fronts(side) && B.busy)) P.HANDLES[p.handles].put(f, { ...c, R: R.metal });
    if (f.top) P.CROWNS[p.crown].put(f, { ...c, R: R.metal });
    P.wear(f, p.wear, s + 40, ramp(W.kind === 'wood' ? 'ash' : W.kind === 'metal' ? (labOf(wall)[0] > .7 ? 'iron' : 'steel') : wall));
    P.cover(f, p.cover, s + 60, p.coverColor === 'own' ? null : p.coverColor);
    f.tone((u, v, x, y, i) => f.flat[i] ? 0 : f.top ? .45 - Math.hypot(x - 14, y - 14) * .018 : .5 - y / 32 * 1.15 - (x > 30 ? .35 : 0));
    faces[side] = f;
  }
  const { deck, floor } = inside(p, d, seed + 200, { wall: R.wall, rim: p.frame !== 'none' ? R.frame : R.wall, kind: W.kind }); faces.deck = deck; faces.floor = floor; faces.R = R; return faces;
}
/* how much of what one sees of a box takes the dye, 0 to 1: top, front and one end */
export function dyedShare(p) { const F = paint(p, 7, 1, 'red'), R = ramp('dye_red'); let n = 0; for (const s of ['top', 'south', 'west']) for (const r of F[s].R) if (r === R) n++; return n / (3 * 32 * 32); }
/* { S, px }: the game's picture */
export function sheet(faces, d) {
  const z = CELL * d, S = SIZE * z, px = new Uint8Array(S * S * 4), set = (x, y, c) => px.set([c[0], c[1], c[2], 255], (y * S + x) * 4);
  const copy = (f, [X, Y, w, h], at, ok = () => true) => { for (let v = 0; v < h * z; v++) for (let u = 0; u < w * z; u++) { const [a, b] = at(u, v), i = b * f.w + a; if (f.R[i] && ok(a, b, i)) set(X * z + u, Y * z + v, f.color(a, b)); } }, id = (u, v) => [u, v], M = 16 * d;
  copy(faces.top, LID.top, id); copy(faces.deck, BASE.top, id); copy(faces.floor, BASE.bottom, id);
  for (const s of SIDES) { copy(faces[s], LID[s], id, (a, b, i) => b < M || faces[s].tongue[i]); copy(faces[s], BASE[s], (u, v) => [u, v + M]); }
  // the head of the End's shulker, which wears the undyed picture: a plain block in the wall's color with two lit eyes
  for (const [k, [X, Y, w, h]] of Object.entries(HEAD)) for (let v = 0; v < h * z; v++) for (let u = 0; u < w * z; u++) { const x = (u + .5) / d, y = (v + .5) / d, eye = k === 'south' && y > 4 && y < 7 && ((x > 2 && x < 4) || (x > 8 && x < 10)), t = k === 'top' ? 4.2 : k === 'bottom' ? 1 : 3.6 - y * .14 + (y < 1 ? 1 : 0); set(X * z + u, Y * z + v, (eye ? faces.R.glow : faces.R.lid).C[clamp(Math.round(eye ? 5 : t + (hash(u, v, 5) > .85 ? -.6 : 0)), -2, 6) + 2]); }
  return { S, px };
}
/* the small picture whose crumbs fly when the box breaks: a piece of the wall, 16 cells across */
export function crumbs(faces, d) { const f = faces.east, S = 16 * d, px = new Uint8Array(S * S * 4); for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) { let a = u + 8 * d, b = v + 4 * d, n = 0; while (!f.R[b * f.w + a] && n++ < 40) { b = (b + 1) % f.h; if (n % 8 === 0) a = (a + 1) % f.w; } px.set([...f.color(a, b), 255], (v * S + u) * 4); } return { S, px }; }
