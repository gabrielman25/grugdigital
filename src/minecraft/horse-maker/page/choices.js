// What can be changed about a horse: Harper's twelve menus (the horse chat's page), each with a picture of every choice on the visitor's own horse.
/* view: from where a menu's pictures look. set(h, v) changes the generator's horse { seed, want, own }, already settled: everything else stays */
import { N, design } from './items.js';
const P = o => Object.entries(o), NECK = { yaw: 78, pitch: 8, mid: [0, -.5, -11], zoom: 1.75 }, SEAT = { yaw: 64, pitch: 22, mid: [0, 4, 0], zoom: 1.5 }, want = k => ({ at: h => h.want[k], set: (h, v) => { h.want[k] = v; } });
const EYES = [['#5a3820', 'Brown'], ['#a8752f', 'Amber'], ['#ffcf3f', 'Gold'], ['#e2503f', 'Red'], ['#ff8fc2', 'Pink'], ['#b06bff', 'Purple'], ['#3f6fe0', 'Blue'], ['#7fc8ee', 'Ice blue'], ['#3fc9b4', 'Teal'], ['#5fae3f', 'Green'], ['#d8dde2', 'Silver'], ['#2a2522', 'Dark']];
export const SADDLE = SEAT, TABS = [
  { id: 'color', name: 'Color', list: [...P(N.magic), ...P(N.coat)], at: h => h.want.magic || h.want.coat, set: (h, v) => { const w = h.want; delete w.magic; delete w.coat; delete w.family; w[N.magic[v] ? 'magic' : 'coat'] = v; for (const k of ['colors', 'eye', 'tack']) delete h.own[k]; } },
  // a wild coat is its pattern and its colors in one: with another pattern it keeps the colors, as paint
  { id: 'pattern', name: 'Pattern', list: P(N.pattern), at: h => h.want.pattern, set: (h, v) => { const w = h.want; if (w.family === 'wild') { const s = design(h); w.magic = 'marblegold'; delete w.family; h.own.colors = { body: s.coat.base, two: s.pattern.two, accent: s.pattern.accent || s.pattern.two, mane: s.hair.a, tips: s.hair.b, ...h.own.colors }; } w.pattern = v; } },
  { id: 'paint', name: 'Paint' },
  { id: 'mix', name: 'Layout', list: Array.from({ length: 12 }, (_, i) => [String(i), String(i + 1)]), at: h => String(h.own.mix || 0), set: (h, v) => { h.own.mix = +v; } },
  { id: 'mane', name: 'Mane', view: NECK, list: P(N.mane), ...want('mane') },
  { id: 'tail', name: 'Tail', view: { yaw: 128, pitch: 8, mid: [0, 10, 12], zoom: 1.7 }, list: P(N.tail), ...want('tail') },
  { id: 'look', name: 'Hair', view: NECK, list: P(N.look), ...want('look') },
  { id: 'face', name: 'Face', view: { yaw: 40, pitch: 10, mid: [0, -5.5, -16.5], zoom: 2.3 }, list: P(N.face), ...want('face') },
  { id: 'eye', name: 'Eyes', view: { yaw: 72, pitch: 4, mid: [0, -6.5, -15.5], zoom: 3.6 }, list: EYES, at: h => h.own.eye, set: (h, v) => { h.own.eye = v; } },
  { id: 'legs', name: 'Legs', view: { yaw: 56, pitch: 6, mid: [0, 18, -3], zoom: 1.65 }, list: P(N.legs), ...want('legs') },
  { id: 'feather', name: 'Hooves', view: { yaw: 56, pitch: 6, mid: [0, 20.5, -9], zoom: 2.3 }, list: [['no', 'Smooth'], ['yes', 'Feathered']], at: h => h.want.feather ? 'yes' : 'no', set: (h, v) => { h.want.feather = v === 'yes'; } },
  { id: 'tack', name: 'Saddle', view: SEAT, saddle: true, list: P(N.tack), at: h => h.own.tack, set: (h, v) => { h.own.tack = v; } }];
/* the Paint menu: five parts, each with a color of its own */
export const PARTS = [['body', 'Body'], ['two', 'Pattern'], ['accent', 'Detail'], ['mane', 'Mane'], ['tips', 'Tips']];
export const paints = h => { const s = design(h); return { body: s.coat.base, two: s.pattern.two, accent: s.pattern.accent || s.pattern.two, mane: s.hair.a, tips: s.hair.b || s.hair.a }; };
const hsl = (h, s, l) => { const a = Math.min(1, s) * Math.min(l, 1 - l); return '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join(''); };
export const SWATCHES = ['#fbfaf6', '#d9d7d2', '#a5a4a3', '#6b6a6c', '#3a393d', '#1d1b1e', ...[[0, .72], [18, .8], [34, .85], [46, .9], [78, .6], [130, .45], [165, .55], [190, .65], [212, .7], [236, .62], [268, .6], [300, .5], [332, .68]].flatMap(([h, s]) => [86, 70, 55, 40, 24].map((l, i) => hsl(h, s * (i === 0 ? 1.05 : i === 4 ? .8 : 1), l / 100))), '#efdcc3', '#d2ab7c', '#a9743f', '#7a4a2a', '#4a2d1d'];
