// Everything heavy, off the page's thread: totems for the big view, the small pictures, the catalog's cards and its endless part, and the finished files.
/* asks: { n, job, ... }
     'people'                                          → { people: { key: { S, px, slim } } }   the samples
     'skin'    { key, skin: { S, px, slim } }          keeps a character for later asks: 'me' or 'file'
     'model'   { who, o }                              → { model, sheet, dots, show, plan }
     'picture' { who, o, view, w, h, small, left }     → { w, h, px }. view: 'look' | 'eyes' | 'others' | 'slot'
     'pack' | 'part' | 'models' { list, name, format, version, more }   → { step } ... { zip } or { part }. As the other makers' workers (static/pack-shack/shack.js)
   o: what gen's plan() takes.
   from the catalog (static/pack-shack/catalog.js): { n, list: 'totem', skin }, with the visitor's character as the browser keeps it, or null
     { ..., card: id }                                 → { n, w, h, px }   a finished one, made of them
     { ..., want: { type, style, color, tag }, turn }  → { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing new fits
   Answers carry the same n; on trouble { n, err } */
import { build, plan } from '../gen/index.js'; import { display } from '../gen/display.js'; import { picture as slot } from '../gen/pack.js'; import { eyes, seen, behind, sky } from '../gen/scene.js'; import { fresh } from '../catalog/fresh.js';
import { H, W, card } from '../../catalog/totem-pose.js'; import { SAMPLES, code, finished, ready, settle, toMake } from './items.js'; import { pack, part, models, zip } from './packs.js'; import { sample } from './people.js'; import { decode } from './skins.js'; import { totemFacts } from './facts.js'; import { title } from './names.js';
const own = {}, person = k => own[k] || sample(SAMPLES.includes(k) ? k : 'ash'), made = new Map(), backs = {};
/* the same totem in another hold is the same model: only its place in the hand changes */
function totem(who, o, small) { const P = plan(o), k = JSON.stringify([who, own[who]?.at, P.style, P.seed, P.set, o.density, small]); let b = made.get(k); if (!b) { b = build({ skin: person(who), ...o, density: small ? 8 : o.density, ...(small ? { rays: 16 } : {}) }); made.set(k, b); if (made.size > 8) made.delete(made.keys().next().value); } return { ...b, plan: P, model: { ...b.model, display: display(b.dots, b.show, P.hold, P.own) } }; }
export function answer(q) {
  if (q.job === 'people') return { people: Object.fromEntries(SAMPLES.map(k => [k, sample(k)])) };
  if (q.job === 'skin') { own[q.key] = { ...q.skin, at: (own[q.key]?.at || 0) + 1 }; return { ok: true }; }
  if (q.job === 'model') { const b = totem(q.who, q.o); return { model: b.model, sheet: { S: b.sheet.S, px: b.sheet.px.slice() }, dots: b.dots, show: b.show, plan: b.plan }; }
  const { w, h, view = 'look' } = q, b = totem(q.who, q.o, q.small !== false);
  if (view === 'slot') return { w, h, px: slot(b, w) };
  if (view === 'eyes') { const back = backs[w + 'x' + h] ||= behind(w, h); return { w, h, px: eyes(b, w, h, { left: q.left, back, ss: 2 }) }; }
  if (view === 'others') return { w, h, px: seen(b, person(q.player || q.who), w, h, { left: q.left, turned: q.left ? -30 : 30, ss: 2, high: 2.35, at: 1.04, bg: sky }) };
  return { w, h, px: card(b, w, h, 2) };
}
/* ---- the catalog ---- */
let whose = null, me = null; const visitor = s => { if (!s) return null; const k = s.png + s.slim; if (k !== whose) { whose = k; me = decode(s); } return me; }, turns = new Map();
function shelf({ card: id, skin, want }) {
  const mine = visitor(skin); if (id) { const d = ready(id); return { w: W, h: H, px: card(build({ skin: mine || person(d.who), ...toMake(d) }), W, H) }; }
  const k = JSON.stringify([want.type, want.style, want.tag]); if (!turns.has(k)) turns.set(k, fresh({ turn: crypto.getRandomValues(new Uint32Array(1))[0], filter: { style: want.type }, seen: finished().map(d => JSON.stringify([d.style, d.set, d.hold])) })); const more = turns.get(k);
  for (let i = 0; i < 400; i++) {
    const n = more(); if (!n) break; const d = settle({ ...n, density: 16 }), f = totemFacts(d, []); if (want.style && !f.tags.includes(want.style) || !want.tag.every(t => f.tags.includes(t))) continue;
    const px = card(build({ skin: mine || person(d.who), ...toMake(d) }), W, H), F = totemFacts(d, px); if (want.color && !F.colors.includes(want.color)) continue;   // its colors are only known once it is made
    return { id: code(mine ? { ...d, who: 'me' } : d), name: title(d), ...F, w: W, h: H, px };
  } return { none: true };
}
if (typeof self !== 'undefined' && typeof self.postMessage === 'function') self.onmessage = e => {
  const q = e.data, say = (m, t) => self.postMessage({ n: q.n, ...m }, t || []), step = i => say({ step: i }); try {
    if (q.job === 'part') return say({ part: part(q, step) });
    if (q.job === 'pack' || q.job === 'models') { const z = zip((q.job === 'pack' ? pack : models)(q, step)); return say({ zip: z }, [z.buffer]); }
    const r = q.list === 'totem' ? shelf(q) : answer(q), t = [r.px?.buffer, r.sheet?.px.buffer].filter(b => b instanceof ArrayBuffer); say(r, [...new Set(t)]);
  } catch (err) { say({ err: String(err?.stack || err) }); }
};
