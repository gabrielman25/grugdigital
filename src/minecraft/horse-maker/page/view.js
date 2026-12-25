// The big view: Harper's painter (../gen/src/horse-view.js), which shows one picture on one animal. This puts a horse armor from My pack on top of it.
/* The painter goes through the shared list of the horse's boxes, HS.BOXES, with one picture. So the armor's picture goes under the coat's, in one picture twice as high, and the armor's boxes, which look for theirs 64 lower, are in the
   list for as long as the painter runs: it is done before anything else can look at the list. gen/ stays as it is */
import HV from '../gen/src/horse-view.js'; import HS from '../gen/shared/horse-shape.js'; import { MID } from './work.js';
const OVER = HS.BOXES.map(b => ({ ...b, uv: [b.uv[0], b.uv[1] + 64], h: Math.max(b.g, .07) }));
const wide = (T, W) => { const k = W / T.width; if (k === 1) return T.data; const d = new Uint8ClampedArray(W * W * 4), a = new Uint32Array(T.data.buffer, T.data.byteOffset, T.width * T.height), o = new Uint32Array(d.buffer); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) o[y * W + x] = a[(y / k | 0) * T.width + (x / k | 0)]; return d; };
/* coat, armor: { width, height, data }, 64 or 128 wide. One picture of the two */
export function dressed(coat, armor) { if (!armor) return coat; const W = Math.max(coat.width, armor.width), data = new Uint8ClampedArray(W * W * 8); data.set(wide(coat, W), 0); data.set(wide(armor, W), W * W * 4); return { width: W, height: W * 2, data, armor: true }; }
/* T: from dressed(). o: { width, height, yaw, pitch, near, low, high: what is covered at the bottom and at the top, x: how far to the right, animal, saddle }. use: the last look, to fill again */
export function draw(T, o, use) {
  const { width, height, animal, near = 1, low = 0, high = 0, x = 0 } = o, tall = animal === 'donkey' || animal === 'mule', scale = Math.min(width / 45, (height - low - high) / (tall ? 48 : 43)) * near * (animal === 'foal' ? 1.1 : 1), n = HS.BOXES.length;
  if (T.armor && animal === 'horse') HS.BOXES.push(...OVER); let L; try { L = HV.look(T, { width, height, yaw: o.yaw, pitch: o.pitch, mid: MID[animal], scale, x, y: scale * .5 + (high - low) / 2, animal, saddle: o.saddle && animal !== 'foal' }, use); } finally { HS.BOXES.length = n; }
  return { L, data: HV.draw(L, T.data, new Uint8ClampedArray(width * height * 4)) };
}
