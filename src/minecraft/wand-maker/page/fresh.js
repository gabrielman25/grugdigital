// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new wands, a few at a time, for as long as somebody scrolls.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/wand-pose.js).
/* asks: { n, list: 'wands', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import { HEADS_OF } from '../gen/index.js'; import { H, POSES, W, shoot, wand } from '../../catalog/wand-pose.js'; import { wandFacts } from './facts.js'; import { nameOf, rolled, toMake } from './items.js';
const seed = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), all = Object.keys(HEADS_OF); let bag = [];
const next = type => { for (;;) { if (!bag.length) bag = all.slice().sort(() => Math.random() - .5); const h = bag.pop(); if (!type || HEADS_OF[h].family === type) return h; } };   // the heads take turns, so neighbors differ
self.onmessage = ({ data: { n, want, turn } }) => {
  const fits = f => (!want.type || f.g === want.type) && (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 6000; i++) {
    const head = next(want.type), s = seed(), it = rolled(s, { head }), f = wandFacts(it.params.look); if (!fits(f)) continue;
    const px = shoot(wand(toMake(it)), turn % POSES.length, turn % 3 === 1);
    return self.postMessage({ n, id: s + '.' + head, name: nameOf(it), ...f, w: W, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
