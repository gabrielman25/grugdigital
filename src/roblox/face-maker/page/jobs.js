// What a helper can draw: one job in, the answer out with the memory it can hand over
import { randomFace, drawFace, encodePNG, DECAL } from '../roblox-face.mjs'; import { headLUT, drawHead, halves } from '../head.mjs';
const luts = {}, lut = s => luts[s] ||= headLUT(s);
export async function run(q) { const id = q.id; try {
  if (q.kind === 'card') { const d = drawHead(lut(q.px), drawFace(randomFace(q.seed, q.opts), { size: q.px }), q.skin, 0); return [{ id, data: d }, [d.buffer]]; }
  if (q.kind === 'lut') { const T = headLUT(q.px); T.I = Int32Array.from(T.I); return [{ id, lut: T }, ['A', 'V', 'L', 'G', 'C', 'I'].map(k => T[k].buffer)]; }
  if (q.kind === 'face') { const I = drawFace(q.face, { size: q.px }); return [{ id, size: I.size, data: I.data }, [I.data.buffer]]; }
  if (q.kind === 'decal') { const L = halves(drawFace(q.face, { size: DECAL })); return [{ id, decal: L }, L.map(m => m.data.buffer)]; } // the very picture that gets saved, for the preview
  const b = await encodePNG(drawFace(q.face, { size: DECAL })); return [{ id, png: b }, [b.buffer]];
} catch (e) { return [{ id, error: String(e) }]; } }
