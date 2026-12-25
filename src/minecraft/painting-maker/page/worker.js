// Makes the paintings' files off the page's thread, and the small pictures the page asks for.
/* asks: { n, job: 'pack' | 'part', list, name, format, version, more }   { n, frames: [settings], W, H, R }
   answers: { n, step } ... { n, zip } or { n, part }   { n, w, h, px: [...] }   or { n, err } */
import { pack, part, zip } from './packs.js'; import { frame } from '../gen/frame.js'; import { clean } from '../gen/spec.js';
self.onmessage = async e => { const { n, job, frames, W, H, R } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }); try {
  if (frames) { const L = frames.map(f => frame(W, H, R, clean(f), 'style')), px = L.map(l => l.px); return say({ w: L[0].w, h: L[0].h, px }, px.map(p => p.buffer)); }
  if (job === 'part') { const { first, ...p } = await part(e.data, step); return void first, say({ part: p }); }
  if (job) { const z = zip(await pack(e.data, step)); return say({ zip: z }, [z.buffer]); } } catch (err) { say({ err: String(err?.stack || err) }); } };
