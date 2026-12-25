// The catalog without an end (the owner's wish, December 24, 2026): once the finished pets are through, static/pack-shack/catalog.js asks this worker for new ones, a few at a time, for as long as somebody scrolls.
// Each is a random pet that fits the filters, most of them in an element, with its picture drawn the same way as the finished ones' (../../catalog/pose.js).
/* asks: { n, list: 'pets', want: { type, element, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import W from './art.js'; import { petName } from './items.js'; import { petFacts } from './facts.js'; import { animal, shootAnimal, W as WIDE, H } from '../../catalog/pose.js'; import { WOLVES } from '../../catalog/poses.js';
const A = W.animals(), any = l => l[Math.floor(Math.random() * l.length)]; let bag = [];
const next = type => { for (;;) { if (!bag.length) bag = A.slice().sort(() => Math.random() - .5); const a = bag.pop(); if (!type || W.groups.find(g => g.id === type).animals.includes(a.id)) return a; } };   // the animals take turns, so neighbors differ
self.onmessage = ({ data: { n, want, turn } }) => {
  const type = W.groups.some(g => g.id === want.type) ? want.type : '', only = want.element || W.elements.map(e => e.id).find(e => want.tag.includes(e)), all = (key, f, v) => !v || f[key].includes(v);
  for (let i = 0; i < 3000; i++) {
    const a = next(type), element = only || (Math.random() < .75 ? any(W.elements).id : 'none'), state = element !== 'none' && Math.random() < (want.tag.includes('spooky') ? 1 : .1) ? any(['zombie', 'skeleton']) : 'living';
    const p = W.resolve({ animal: a.id, color: any(a.colors).id, pattern: any(a.patterns).id, seed: 1 + crypto.getRandomValues(new Uint32Array(1))[0] % 99999, size: 16, state, element }), f = petFacts(p);
    if (!all('tags', f, want.style) || !all('tags', f, want.element) || !all('colors', f, want.color) || !want.tag.every(t => f.tags.includes(t))) continue;
    const px = shootAnimal(animal([W.make(p)], false, WOLVES[turn % WOLVES.length])); return self.postMessage({ n, id: p.code, name: petName(p.code), ...f, w: WIDE, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
