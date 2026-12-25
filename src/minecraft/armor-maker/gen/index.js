// The one file other code needs. Settings and a seed in, Minecraft armor out. Reads and writes no files, so it runs in Node, a page or a worker.
import { hashStr, Rng } from './rng.js'; import { Part, Sheet, Face } from './canvas.js'; import { Kit } from './kit.js'; import { MUST, KEEP, PIECES, PIECE_IDS } from './layout.js'; import { HELMETS, CRESTS } from './helmets.js'; import { CHESTS, SHOULDERS, ARMS, HEMS } from './chests.js'; import { BELTS, LEGS, BOOTS } from './legs.js'; import { stamp } from './emblem.js'; import { headSign, shoulderBand } from './marks.js'; import { SPEC, STYLES, THEMES, ROOM, defaults, clean, random } from './spec.js'; import { finish } from './finish.js';
export { SPEC, STYLES, THEMES, ROOM, defaults, clean, random, Rng, PIECES, PIECE_IDS }; export { BADGE_ICONS } from './signs.js'; export { COLORS, ramp } from './colors.js';
export { armorPart, packFiles, iconOf, plainIcon, alsoChanges, SLOTS, MATERIALS, FORMAT } from './pack.js'; export { GAME_TRIMS, TRIM_STYLES, TRIM_SPEC, TRIM_COLORS, makeTrim, rollTrim, randomTrim, cleanTrim, paintTrim, trimDefaults, showColor, showTrim, calmFor } from './trims.js';
import { idOf } from './marks.js';
// a vest with pouches has more room on the pack on its back
const back = (p, x) => x > 12 && { carrier: 6, power: 4.6 }[p.chest] || null;
const full = item => clean({ ...defaults(), ...STYLES[item.style]?.params, ...item.params });
const base = (K, P, must) => P.ring.lay(must, K.under(() => -.4), { drop: 0, rim: .4 });
/* each piece by itself: { box: Part }. keep: the game's own picture lies under this one, so nothing of it may peek out */
const PAINT = {
  helmet(K, p, d) { const P = new Part('head', d), Q = new Part('hat', d); K.on('head'); base(K, P, MUST.head); P.top.lay(() => true, K.under(() => 0)); HELMETS[p.helmet].art(K, P); headSign(K, P.ring); CRESTS[p.crest].art?.(K, Q); return { head: P, hat: Q }; },
  chestplate(K, p, d) { const P = new Part('body', d), A = new Part('arm', d); K.on('body'); base(K, P, MUST.body); CHESTS[p.chest].art(K, P); const y = ROOM[p.chest];
    if (p.emblem !== 'none' && y) for (const x of p.spot === 'both' ? [8, 20] : p.spot === 'back' ? [20] : [8]) { const f = P.ring, M = new Uint8Array(f.w * f.h); if (back(p, x)) { /* a clean pack to paint on, without its vents and lights */ const C = f.lay((a, b) => Math.abs(a - x) < 2.9 && b >= 1.6 && b < 8.8, K.of(p.chest === 'power' ? 'main' : 'second', p.chest === 'power' ? 0 : 'cloth', (a, b) => .7 - b * .06)); f.halo.forEach((_, i) => { if (C[i]) f.halo[i] = 0; }); } const room = f.mask((a, b) => Math.abs(a - x) < 4 && b > .4 && b < (back(p, x) ?? y) + 4.6); stamp(f, M, idOf(p, 'emblem'), x, back(p, x) ?? y, p.size, { room }); f.lay(M, K.plain('emblem', 3.4), { rim: 0, drop: .7 }); }
    const hem = HEMS[p.hem].y; P.ring.cut((x, y) => y >= hem(x, K.s) && !MUST.body(x, y)); K.on('arm'); base(K, A, MUST.arm); A.top.lay(() => true, K.under(() => 0)); SHOULDERS[p.shoulder].art(K, A); shoulderBand(K, A.ring); ARMS[p.arms].art?.(K, A); return { body: P, arm: A }; },
  leggings(K, p, d) { const P = new Part('body', d), A = new Part('leg', d); K.on('hips'); base(K, P, MUST.hips); K.on('leg'); base(K, A, MUST.leg); LEGS[p.legs].art(K, A, P.ring); K.on('hips'); BELTS[p.belt].art(K, P); P.ring.cut((x, y) => y < 7); return { body: P, leg: A }; },
  boots(K, p, d) { const A = new Part('leg', d); K.on('leg'); base(K, A, MUST.boot); BOOTS[p.boots].art(K, A); return { leg: A }; }
};
const COVER = { head: 'head', body: 'body', arm: 'arm' };
/* item: { id, style, seed, params, density: 8 | 16 }, keep: see PAINT
   back: { id, params, parts: { piece: { box: Part } }, outer: Sheet, inner: Sheet }. outer: helmet, chestplate and boots. inner: leggings */
export function make(item, { keep = false, pieces = PIECE_IDS } = {}) {
  const params = full(item), d = item.density === 16 ? 2 : 1, n = hashStr(item.seed + '|armor') % 1e6, K = new Kit(params, n, d), parts = {}, outer = new Sheet(d), inner = new Sheet(d);
  for (const id of pieces) { const P = parts[id] = PAINT[id](K, params, d); if (keep) for (const [b, part] of Object.entries(P)) { const M = id === 'boots' ? KEEP.boot : id === 'leggings' ? b === 'body' ? KEEP.hips : KEEP.leg : KEEP[COVER[b]]; if (M) { const f = part.ring, has = f.painted(); f.lay((x, y, u, v) => M(x, y) && !has[v * f.w + u], K.under(() => -.8), { rim: 0, drop: 0 }); } } finish(K, id, P); for (const part of Object.values(P)) (PIECES[id].sheet === 'inner' ? inner : outer).put(part); }
  return { id: item.id, params, parts, outer, inner, pieces };
}
/* one piece at any fineness, for the icons */
export function paint(item, piece, d) { const params = full(item), n = hashStr(item.seed + '|armor') % 1e6, K = new Kit(params, n, d), P = PAINT[piece](K, params, d); finish(K, piece, P); return P; }
/* a flat piece of an armor's material with its pattern, 8 x 8 units, or of what lies under it: for small pictures beside a choice */
export function swatch(item, under = false) { const p = full(item), d = item.density === 16 ? 2 : 1, K = new Kit(p, hashStr(item.seed + '|armor') % 1e6, d), f = new Face(24, 12, d, true), n = 8 * d, px = new Uint8Array(n * n * 4); K.on('body'); f.lay(() => true, under ? K.under(() => .9) : K.of('main', 0, () => .2), { rim: 0, drop: 0 }); for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) px.set([...f.color((v + d) * f.w + u + 4 * d), 255], (v * n + u) * 4); return { w: n, h: n, px }; }
/* a random armor: the seed is the whole recipe. hold: settings that stay, and { theme } */
export const roll = (seed, density = 8, hold) => ({ id: 'random', seed, density, params: random(new Rng('armor|' + seed), hold) });
