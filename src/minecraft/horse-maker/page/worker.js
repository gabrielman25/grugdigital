// Draws the small pictures and makes the files, off the page's thread.
/* asks: { n, job: { what, view } } for a picture   { n, job: 'pack' | 'part', list, name, format, version, more }
   answers: { n, r: { width, height, data } }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { shot } from './work.js'; import { pack, part, zip } from './packs.js';
self.onmessage = ({ data }) => { const { n, job } = data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }); try {
  if (job === 'part') return say({ part: part(data, step) });
  if (job === 'pack') { const z = zip(pack(data, step)); return say({ zip: z }, [z.buffer]); }
  const r = shot(job); say({ r }, [r.data.buffer]); } catch (err) { say({ err: String(err?.stack || err) }); } };
