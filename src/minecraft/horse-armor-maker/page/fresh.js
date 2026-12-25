// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new horse armor, a few at a time, for as long as somebody scrolls.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/horse-pose.js).
/* asks: { n, list: 'horse-armor', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import A from '../gen/horse-armor.js'; import { H, POSES, W, shoot } from '../../catalog/horse-pose.js'; import { O, DESIGN, horseFacts } from './facts.js'; import { title } from './names.js';
const all = O.designs.map(d => d.id); let bag = [];
const next = type => { for (;;) { if (!bag.length) bag = all.slice().sort(() => Math.random() - .5); const d = bag.pop(); if (!type || DESIGN[d].family === type) return d; } };   // the designs take turns, so neighbors differ
self.onmessage = ({ data: { n, want, turn } }) => {
  const fits = f => (!want.type || f.g === want.type) && (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 9000; i++) {
    const r = A.roll(1 + crypto.getRandomValues(new Uint32Array(1))[0] % 999999, { design: next(want.type), ...(want.style ? { pattern: want.style } : {}) }), f = horseFacts(r.code); if (!fits(f)) continue;
    const px = shoot(r.code, turn % POSES.length, turn % 3 === 1); return self.postMessage({ n, id: r.code, name: title(r.code), ...f, w: W, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
