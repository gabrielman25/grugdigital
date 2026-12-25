// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new beds, a few at a time, for as long as somebody scrolls.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/bed-pose.js).
/* asks: { n, list: 'beds', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import { H, POSES, W, shoot } from '../../catalog/bed-pose.js'; import { TYPES, bedFacts } from './facts.js'; import { rolled, word } from './items.js';
const all = TYPES.map(t => t[0]); let bag = []; const next = () => bag.pop() || (bag = all.slice().sort(() => Math.random() - .5)).pop();   // the themes take turns, so neighbors differ
self.onmessage = ({ data: { n, want, turn } }) => {
  const fits = f => (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 6000; i++) {
    const g = want.type || next(), id = g + '-' + word(), it = rolled(id), f = bedFacts(it, g); if (!fits(f)) continue;
    const px = shoot(it, turn % POSES.length); return self.postMessage({ n, id, name: it.name, ...f, w: W, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
