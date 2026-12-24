// Draws the shields and makes their files off the page's thread.
/* asks: { n, item }   { n, item, shape: true }   { n, pic: item, size }   { n, job: 'pack' | 'part' | 'models', list, name, format, version, more }
   answers: { n, S, px }   { n, w, h, px, faces }   { n, px, size }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { make } from '../gen/index.js'; import { build } from '../gen/model.js'; import { clean, toMake } from './items.js'; import { models, pack, part, picture, zip } from './packs.js';
self.onmessage = e => { const { n, item, shape, pic, size, job } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }); try {
  if (pic) { const px = picture(clean(pic), size); return say({ px, size }, [px.buffer]); }
  if (job === 'part') return say({ part: part(e.data, step) });
  if (job) { const z = zip((job === 'models' ? models : pack)(e.data, step)); return say({ zip: z }, [z.buffer]); }
  if (shape) { const { faces, texture: { w, h, px } } = build(toMake(clean(item))); return say({ w, h, px, faces: faces.map(f => ({ p: f.p, uv: f.uv.map(([u, v]) => [u / w * 16, v / h * 16]) })) }, [px.buffer]); }   // the custom shape
  const { S, px } = make(toMake(clean(item))).plain; say({ S, px }, [px.buffer]); } catch (err) { say({ err: String(err?.stack || err) }); } };
