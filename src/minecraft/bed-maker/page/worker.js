// Draws the bed on show and the small pictures, and makes the files, off the page's thread.
/* asks: { n, job: 'bed', item, quick }: the 3D view's shapes and pictures   { n, job: 'photo', item, w, h }   { n, job: 'pack' | 'part', list: [{ key: 'red', item }], name, format, version, more }
   answers: { n, solid, box, S, px, painted, flatS, flat }   { n, w, h, px }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { jobs } from './jobs.js'; import { pack, part, zip } from './packs.js';
self.onmessage = ({ data }) => { const { n, job } = data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }); try {
  if (job === 'part') return say({ part: part(data, step) });
  if (job === 'pack') { const z = zip(pack(data, step)); return say({ zip: z }, [z.buffer]); }
  const o = jobs[job](data); say(o, [...new Set(Object.values(o).filter(ArrayBuffer.isView).map(v => v.buffer))]); } catch (e) { say({ err: String(e?.stack || e) }); } };
