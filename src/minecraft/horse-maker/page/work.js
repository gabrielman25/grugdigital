// The pictures of the horses, for the big view and for the small ones. No page code: it runs in the workers, in the page and in Node.
import HC from '../gen/src/horse-coats.js'; import HV from '../gen/src/horse-view.js'; import { spec } from './items.js';
const made = new Map();
/* the picture the game puts on it. animal: a foal has one of its own, donkeys and mules wear the horse's */
export function paint(code, size = 16, animal = 'horse') { const foal = animal === 'foal', k = [code, size, foal].join(); if (!made.has(k)) { if (made.size > 40) made.delete(made.keys().next().value); made.set(k, HC.make(spec(code), { size, ...(foal ? { animal } : {}) })); } return made.get(k); }
export const MID = { horse: [0, 7.5, -3], foal: [0, 11, -3], donkey: [0, 5.5, -3], mule: [0, 5.5, -3] };
/* what: { code, size, animal, saddle }, or { code, size, animal, tex: true } for the picture itself. view: { width, height, yaw, pitch, mid, zoom } */
export function shot({ what, view }) {
  const animal = what.animal || 'horse', T = paint(what.code, what.size, animal); if (what.tex) return { width: T.width, height: T.height, data: T.data.slice() };
  const { width, height, zoom = 1, mid = MID[animal], ...v } = view, scale = Math.min(width / 41, height / 38) * zoom * ({ foal: 1.1, donkey: .92, mule: .92 }[animal] || 1);
  return { width, height, data: HV.draw(HV.look(T, { ...v, width, height, mid, scale, animal, saddle: !!what.saddle && animal !== 'foal', ss: 2 }), T.data, new Uint8ClampedArray(width * height * 4)) };
}
