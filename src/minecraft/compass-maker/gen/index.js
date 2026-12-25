// The one file other code needs. Settings and a seed in; the model of every step, its picture and the files of a Minecraft pack out. Reads and writes no files and uses no page, so it runs in Node, a page or a worker.
import './skins.js'; import { Rng } from './rng.js'; import { png } from './png.js'; import { kit } from './kit.js'; import { hold } from './hold.js'; import { solid, lay, paintFace, cull, settle, pack, turn, Shape } from './shape.js';
import { KINDS } from './kinds.js'; import { SPEC, SCHEMES, DESIGNS, clean, random, options, defaults } from './spec.js';
export { title } from './names.js';
export { KINDS, SPEC, SCHEMES, DESIGNS, clean, random, options, defaults, Rng };
export const STEPS = { compass: 32, clock: 64 }, NS = 'clock_compass', FORMAT = { min: 15, max: 999 };
const R4 = v => +v.toFixed(3) + 0, pad = n => String(n).padStart(2, '0');
const find = what => { const D = typeof what === 'string' ? DESIGNS.find(x => x.id === what) : what; if (!D) throw new Error('no design ' + what); return D; };
/* Everything that stays the same through all steps, painted once, and a way to get any one step after it: b.step(i) gives [{ e: a box, faces: { side: its picture } }].
   Settings: a finished design by its id, or { kind, ...settings }. density: 8 or 16 */
export function builder(what, { density = 8, seed } = {}) {
  const D = find(what); if (density !== 8 && density !== 16) throw new Error('density is 8 or 16');
  const P = clean(D), sd = seed ?? D.seed ?? 0, d = density / 8, K = KINDS[P.kind], N = STEPS[K.item], o = kit({ P, d, seed: new Rng(sd + '|look').int(1, 9999), rng: new Rng(sd + '|' + P.kind) }), move = K.build(o), info = i => ({ step: i, t: i / N, deg: i / N * 360 });
  const parts = i => { o.M = new Shape(d); move(info(i)); const M = o.M.parts; o.M = null; return M; }, corners = (e, out) => { for (let i = 0; i < 8; i++) out.push(turn([0, 1, 2].map(k => (i >> k & 1 ? e.to : e.from)[k]), e.rot)); };
  let shown = null; const b = { P, d, N, K, name: D.name, uses: o.uses, tidy: true };
  /* where it sits in the hand and in a slot. It looks at every step, so the item keeps its place while it turns */
  b.display = () => { if (!shown) { const dots = []; for (const e of still) corners(e, dots); for (let i = 0; i < N; i++) for (const e of parts(i)) corners(e, dots); shown = hold(dots, K.hold); } return shown; };
  o.S.parts = cull(o.S.parts); b.tidy = settle(o.S.parts); const still = o.S.parts, stillSolid = still.filter(e => !e.cut && !e.ghost).map(solid), stillLamps = still.filter(e => e.lamp).map(e => ({ ...e.lamp, e })), fixed = still.map(e => { if (e.live) return null; const faces = {}; for (const F of lay(e)) faces[F.f] = paintFace(F, d, stillSolid, stillLamps, info(0)); return faces; });
  b.step = i => { let M = parts(i); if (!settle(M, still)) b.tidy = false; M = cull(M, [...still, ...M]); const all = [...stillSolid, ...M.filter(e => !e.cut && !e.ghost).map(solid)], lamps = [...stillLamps, ...M.filter(e => e.lamp).map(e => ({ ...e.lamp, e }))], paint = e => { const faces = {}; for (const F of lay(e)) faces[F.f] = paintFace(F, d, all, lamps, info(i)); return faces; }; return [...still.map((e, k) => ({ e, faces: fixed[k] || paint(e) })), ...M.map(e => ({ e, faces: paint(e) }))]; };
  return b;
}
/* puts the pictures of some steps into one square picture, each different one once, and gives the boxes as the game's files want them */
export function sheet(steps) {
  const cells = new Map(), put = img => { if (img.cell) return img.cell; const px = img.px, key = `${img.w}x${img.h}|` + String.fromCharCode.apply(null, px.length < 60000 ? px : px.subarray(0, 60000)); let c = cells.get(key); if (!c) cells.set(key, c = { w: img.w, h: img.h, px }); return img.cell = c; };
  for (const st of steps) if (st) for (const { faces } of st) for (const f in faces) faces[f].cell = null;
  for (const st of steps) if (st) for (const { faces } of st) for (const f in faces) put(faces[f]);
  const list = [...cells.values()], S = pack(list), px = new Uint8Array(S * S * 4); for (const c of list) for (let y = 0; y < c.h; y++) px.set(c.px.subarray(y * c.w * 4, (y + 1) * c.w * 4), ((c.at[1] + y) * S + c.at[0]) * 4);
  const q = 16 / S, models = steps.map(st => st && ({ elements: st.map(({ e, faces }) => ({ name: e.name, from: e.from.map(v => R4(v + 8)), to: e.to.map(v => R4(v + 8)), ...(e.rot ? { rotation: { origin: e.rot[2].map(v => R4(v + 8)), axis: e.rot[0], angle: e.rot[1] } } : {}), ...(e.light ? { light_emission: e.light } : {}), faces: Object.fromEntries(Object.entries(faces).map(([f, { cell: { at: [x, y] }, uw, uh }]) => [f, { uv: [x, y, x + uw, y + uh].map(v => +(v * q).toFixed(5)), texture: '#0' }])) })) }));
  return { S, px, models, pictures: list.length };
}
/* all steps of one item, ready for a pack. only: just these steps, for quick pictures. tell(done, all): how far it is */
export function make(what, { density = 8, seed, only, tell } = {}) {
  const b = builder(what, { density, seed }), steps = Array.from({ length: b.N }, (_, i) => { if (only && !only.includes(i)) return null; const s = b.step(i); tell?.(i + 1, b.N); return s; }), { S, px, models, pictures } = sheet(steps);
  return { P: b.P, item: b.K.item, kind: b.P.kind, name: b.name, sheet: { S, px }, models, display: b.display(), uses: b.uses, count: { parts: Math.max(...steps.filter(Boolean).map(s => s.length)), pictures, S }, tidy: b.tidy, N: b.N };
}
/* which step the game shows for a value from 0 to 1, by the file */
const J = v => new TextEncoder().encode(JSON.stringify(v));
/* The files of one item. id: the game's item (compass, recovery_compass or clock). Both forms are written: overrides for the versions up to 1.21.3, items/ for 1.21.4 on. Each version reads its own. names: true keeps the names of the parts, which only the checks read */
export function itemFiles(r, id = r.item, { names = false, ns = NS } = {}) {
  const F = {}, N = r.N, M = i => `${ns}:item/${id}_${pad(i % N)}`, key = r.item === 'clock' ? 'time' : 'angle', A = `assets/${ns}/`;
  F[`${A}textures/item/${id}.png`] = png(r.sheet.px, r.sheet.S, r.sheet.S, 4); F[`${A}models/item/${id}.json`] = J({ gui_light: 'front', textures: { 0: `${ns}:item/${id}`, particle: `${ns}:item/${id}` }, display: r.display });
  r.models.forEach((m, i) => { F[`${A}models/item/${id}_${pad(i)}.json`] = J({ parent: `${ns}:item/${id}`, elements: names ? m.elements : m.elements.map(({ name, ...e }) => e) }); });
  const edges = Array.from({ length: N + 1 }, (_, i) => [i ? i - .5 : 0, i % N]);
  F[`assets/minecraft/models/item/${id}.json`] = J({ parent: M(0), overrides: edges.map(([e, i]) => ({ predicate: { [key]: e / N }, model: M(i) })) });
  const range = set => ({ type: 'minecraft:range_dispatch', ...set, scale: N, entries: edges.map(([threshold, i]) => ({ threshold, model: { type: 'minecraft:model', model: M(i) } })) }), here = (when, a, b) => ({ type: 'minecraft:select', property: 'minecraft:context_dimension', cases: [{ when, model: a }], fallback: b }), way = target => range({ property: 'minecraft:compass', target }), time = source => range({ property: 'minecraft:time', source });
  F[`assets/minecraft/items/${id}.json`] = J({ model: id === 'clock' ? here('minecraft:overworld', time('daytime'), time('random')) : id === 'recovery_compass' ? way('recovery') : { type: 'minecraft:condition', property: 'minecraft:has_component', component: 'minecraft:lodestone_tracker', on_true: way('lodestone'), on_false: here('minecraft:overworld', way('spawn'), way('none')) } });
  return F;
}
/* a whole pack from up to three results: { compass, recovery_compass, clock } */
export function packFiles(items, { title = 'My compass and clock', names } = {}) { const F = { 'pack.mcmeta': J({ pack: { pack_format: 15, supported_formats: { min_inclusive: 15, max_inclusive: 999 }, min_format: 15, max_format: 999, description: title } }) }; for (const [id, r] of Object.entries(items)) if (r) Object.assign(F, itemFiles(r, id, { names })); return F; }
