// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new shulker boxes, a few at a time, for as long as somebody scrolls.
// It runs in the same worker as everything else (worker.js), so the generator is on the site once less.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/shulker-pose.js).
/* asks: { n, list: 'shulkers', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import { FORMS } from '../gen/index.js'; import { H, POSES, W, shoot } from '../../catalog/shulker-pose.js'; import { boxFacts } from './facts.js'; import { draw, nameOf, rolled, toMake } from './items.js';
const seed = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), all = Object.keys(FORMS); let bag = [];
const next = type => { for (;;) { if (!bag.length) bag = all.slice().sort(() => Math.random() - .5); const f = bag.pop(); if (!type || FORMS[f].kind === type) return f; } };   // the types take turns, so neighbors differ
export function fresh({ n, want, turn }) {
  const fits = f => (!want.type || f.g === want.type) && (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 6000; i++) {
    const form = next(want.type), s = seed(); if (!fits(boxFacts(draw(s, { form }, true)))) continue;   // a quick look first: the whole one takes a few times as long, and is only sometimes another
    const d = rolled(s, { form }), f = boxFacts(d.look); if (!fits(f)) continue;
    const px = shoot(toMake(d), turn % POSES.length, turn % 3 === 1); return { n, id: s + '.' + form, name: nameOf(d), ...f, w: W, h: H, px };
  } return { n, none: true };
}
