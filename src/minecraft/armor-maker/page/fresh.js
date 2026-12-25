// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new ones, a few at a time, for as long as somebody scrolls.
// Each is one that Random makes, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/armor-pose.js).
/* asks: { n, list: 'armor' | 'trims', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, lines, w, h, tool, figure }, or { n, none: true } when nothing fits */
import { make, makeTrim, paintTrim, showTrim, THEMES } from '../gen/index.js'; import { over, shoot, W, H } from '../../catalog/armor-pose.js'; import { armorFacts, trimFacts } from './facts.js'; import { nameOf, rolled, toMake } from './items.js';
const seed = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join(''), all = Object.keys(THEMES); let bag = [];
const next = () => { if (!bag.length) bag = all.slice().sort(() => Math.random() - .5); return bag.pop(); };   // with every type on, they take turns, so neighbors differ
self.onmessage = ({ data: { n, list, want, turn } }) => {
  const trim = list === 'trims', fits = f => (!want.type || f.g === want.type) && (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 1500; i++) {
    const theme = trim ? '' : want.type || next(), s = seed(), it = rolled(trim ? 'trim' : 'armor', s, theme ? { theme } : undefined), on = trim && showTrim(Math.floor(Math.random() * 60)), f = trim ? trimFacts(it.params.look, on.item.params) : armorFacts(it.params.look, theme); if (!fits(f)) continue;
    const r = shoot(trim ? over(make(on.item), paintTrim(makeTrim(toMake(it)), on.color)) : make(toMake(it)), trim ? turn % 2 * 4 : turn % 8, turn % 3 === 1);
    return self.postMessage({ n, id: s + (theme && '.' + theme), name: nameOf(it), ...f, w: W, h: H, tool: r.tool, figure: r.figure }, [r.tool.buffer, r.figure.buffer]);
  } self.postMessage({ n, none: true });
};
