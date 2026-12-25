// The pictures of the horse and its armor, for the big view and for the small ones. No page code: it runs in the worker, in the page and in Node.
import A from '../gen/horse-armor.js'; import S from '../gen/shared/horse-shape.js'; import W from '../../pet-maker/art/wolf-pets.js';
export const horse = S.plain(); const G = S.GRAY;
const wolf = { width: 64, height: 32, kind: 'wolf', data: (() => { const d = new Uint8ClampedArray(64 * 32 * 4); for (let i = 0; i < d.length; i += 4) d.set([G[0], G[1], G[2], 255], i); return d; })() };
const made = new Map(), make = o => { const k = [o.code, o.size, o.slot].join(); if (!made.has(k)) { if (made.size > 40) made.clear(); made.set(k, A.make(o)); } return made.get(k); };
/* what the horse wears: { code, size, slot, dye, era }. coat: another horse's picture in place of the light gray, the visitor's own from the horse maker */
export const dress = (o, coat) => [coat || horse, ...A.layers(make({ code: o.code, size: o.size || 16, slot: o.slot === 'leather' ? 'leather' : 'iron' }), o.dye || null, o.era || 'new')];
/* the wolf beside it, in the armor of the same code */
const suits = new Map(), dressWolf = (code, size) => { const k = code + size; if (!suits.has(k)) { if (suits.size > 12) suits.clear(); suits.set(k, W.armor({ code, size }).base); } return [wolf, suits.get(k)]; };
export const drawWolf = (code, size, view) => W.render(dressWolf(code, size), view);
/* the armor's own picture, its layers put together: the horse maker lays it on the visitor's horse */
const flat = what => { const L = dress(what).slice(1), { width, height } = L[0], data = new Uint8ClampedArray(width * height * 4); for (const { data: d, tint } of L) for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 25) { for (const k of [0, 1, 2]) data[i + k] = tint ? d[i + k] * tint[k] / 255 : d[i + k]; data[i + 3] = 255; } return { width, height, data }; };
export const shot = ({ what, view }) => { if (what.tex) return flat(what); const r = S.render(dress(what), Object.assign({ pitch: 14, soft: .35 }, view)); return { width: r.width, height: r.height, data: r.data }; };
