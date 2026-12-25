// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new compasses or clocks, a few at a time, for as long as somebody scrolls.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/clock-pose.js).
/* asks: { n, list: 'compasses' | 'clocks', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import { H, POSES, W, look, shoot, thing } from '../../catalog/clock-pose.js'; import { LISTS, facts } from './facts.js'; import { nameOf, rolled, toMake } from './items.js';
const seed = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''); let bag = [], of = '';
self.onmessage = ({ data: { n, list, want, turn } }) => {
  const kinds = LISTS[list].kinds.map(k => k[0]).filter(k => (!want.type || facts({ kind: k }).g === want.type) && (!want.style || k === want.style)), mark = kinds.join(), end = performance.now() + 9000; if (of !== mark) { of = mark; bag = []; }
  for (let i = 0; kinds.length && i < 4000 && performance.now() < end; i++) {
    if (!bag.length) bag = kinds.slice().sort(() => Math.random() - .5); const kind = bag.pop(), s = seed(), it = rolled(s, { kind }), f = facts(it.params.look);   // the kinds take turns, so neighbors differ
    if (!want.tag.every(t => f.tags.includes(t))) continue; const t = thing(toMake(it)), c = look(t); if (want.color && !c.colors.includes(want.color)) continue;
    const px = shoot(t, turn % POSES.length, turn % 3 === 1); return self.postMessage({ n, id: s + '.' + kind, name: nameOf(it), ...f, ...c, w: W, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
