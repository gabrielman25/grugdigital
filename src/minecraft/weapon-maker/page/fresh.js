// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new guns, bows and crossbows, a few at a time, for as long as somebody scrolls.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/weapon-pose.js).
/* asks: { n, list: 'weapons', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, by, w, h, px }, or { n, none: true } when nothing fits */
import { H, W, nth, shoot } from '../../catalog/weapon-pose.js'; import { weaponFacts } from './facts.js'; import { nameOf, rolled, toMake } from './items.js'; import { FORMS } from './said.js';
const seed = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), all = Object.keys(FORMS); let bag = [];
const next = type => { for (;;) { if (!bag.length) bag = all.slice().sort(() => Math.random() - .5); const f = bag.pop(); if (!type || FORMS[f].family === type) return f; } };   // the shapes take turns, so neighbors differ
self.onmessage = ({ data: { n, want, turn } }) => {
  const fits = f => (!want.type || f.g === want.type) && (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 6000; i++) {
    const form = next(want.type), s = seed(), it = rolled(s, { form }), f = weaponFacts(it.params.look); if (!fits(f)) continue;
    const at = nth(form, turn), px = shoot(toMake(it), at.pose, at.mirror);
    return self.postMessage({ n, id: s + '.' + form, name: nameOf(it), ...f, w: W, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
