// Random tools. The pack code draws a design, its shape and colors that go together. Here only what stays is kept.
import { random, Rng, defaults } from '../gen/index.js';
import { kind, designKey } from './kinds.js';

const ready = (it, seed) => ({ seed, made: it.seed, style: it.style, params: { ...defaults(it.type), ...it.params }, effect: { type: 'none', strength: 1, time: 2, color: null, ...it.effect } });

/* keep: { style, params: settings that stay, effect, made }. Same seed, same tool. What stays also decides what is drawn to go with it:
   further draws from the same seed are tried until design, gem and first paint are the ones that stay */
export function roll(type, seed, keep = {}) {
  const held = keep.params || {}, it = kind(type).ready.find(i => i.name.toLowerCase() === seed.toLowerCase());
  if (it) { const t = ready(it, it.name); return { ...t, made: keep.made || t.made, params: { ...t.params, ...held }, effect: keep.effect || t.effect }; }
  const must = [designKey(type), 'gem', 'paint'].filter(id => id && held[id] !== undefined);
  const fits = t => (!keep.style || t.style === keep.style) && must.every(id => t.params[id] === held[id]);
  let best;
  for (let i = 0; i < 3000; i++) {
    const t = random(type, new Rng(`${type}|${seed}${i ? '|' + i : ''}`));
    if (fits(t)) { best = t; break; }
    if (!best || (keep.style && best.style !== keep.style && t.style === keep.style)) best = t;
  }
  return { seed, made: keep.made || seed, style: best.style, params: { ...best.params, ...held }, effect: keep.effect || { strength: 1, time: 2, color: null, ...best.effect } };
}
