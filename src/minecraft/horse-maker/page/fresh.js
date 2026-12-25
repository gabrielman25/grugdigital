// The catalog without an end (the owner's wish, December 24, 2026): once the finished ones are through, static/pack-shack/catalog.js asks this worker for new horses, a few at a time, for as long as somebody scrolls.
// Each is one that Random could make, found by what the filters are set to, with its picture drawn the same way as the finished ones' (../../catalog/horse-figure.js).
/* asks: { n, list: 'horses', want: { type, style, color, tag: [...] }, turn }   answers: { n, id, name, g, tags, colors, hex, w, h, px }, or { n, none: true } when nothing fits */
import HC from '../gen/src/horse-coats.js'; import { H, POSES, W, shootLayers } from '../../catalog/horse-figure.js'; import { TYPES, horseFacts } from './facts.js'; import { title, write } from './items.js'; import { paint } from './work.js';
const all = TYPES.map(t => t[0]), back = []; let bag = [];
const next = type => { if (type) return type; if (!bag.length) bag = all.slice().sort(() => Math.random() - .5); return bag.pop(); };   // the kinds take turns, so neighbors differ
self.onmessage = ({ data: { n, want, turn } }) => {
  const fits = f => (!want.type || f.g === want.type) && (!want.style || f.tags.includes(want.style)) && (!want.color || f.colors.includes(want.color)) && want.tag.every(t => f.tags.includes(t));
  for (let i = 0; i < 6000; i++) {
    const k = next(want.type), M = HC.magic.filter(m => m.el === k && (!want.style || m.for.includes(want.style))), w = k === 'wild' || k === 'natural' ? { family: k } : M.length ? { magic: M[Math.floor(Math.random() * M.length)].id } : null; if (!w) continue; if (want.style) w.pattern = want.style;
    const code = write({ seed: 'n' + crypto.getRandomValues(new Uint32Array(1))[0].toString(36), want: w, own: {} }), f = horseFacts(code), look = code.split('.', 2).join(); if (!fits(f) || i < 40 && back.includes(look)) continue; back.push(look); if (back.length > 10) back.shift();
    const px = shootLayers([paint(code)], turn % POSES.length, turn % 3 === 1, .25); return self.postMessage({ n, id: code, name: title(code), ...f, w: W, h: H, px }, [px.buffer]);
  } self.postMessage({ n, none: true });
};
