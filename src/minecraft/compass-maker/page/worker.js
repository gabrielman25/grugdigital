// Draws the compasses and clocks and makes their files off the page's thread.
/* asks: { n, open: item }   { n, frame: item, step }   { n, thumb: item, w }   { n, uses: item }   { n, photo: item, view, step, skin, yaw, w, h } for places without 3D   { n, pic: item, size }   { n, job: 'pack' | 'part', list, name, format, version, more }
   answers: { n, d }   for a job { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { clean } from './items.js'; import { pack, part, picture, zip } from './packs.js'; import { frame, open, photo, thumb, uses } from './views.js';
self.onmessage = ({ data: m }) => { const { n, job } = m, say = (o, t) => self.postMessage({ n, ...o }, t || []), give = d => say({ d }, [d.data?.buffer, d.px?.buffer].filter(Boolean)); try {
  if (job === 'part') return say({ part: part(m, i => say({ step: i })) });
  if (job === 'pack') { const z = zip(pack(m, i => say({ step: i }))); return say({ zip: z }, [z.buffer]); }
  if (m.open) return give(open(clean(m.open))); if (m.frame) return give(frame(clean(m.frame), m.step)); if (m.thumb) return give(thumb(clean(m.thumb), m.w)); if (m.uses) return give({ uses: uses(clean(m.uses)) });
  if (m.photo) return give(photo({ ...m, photo: clean(m.photo) })); if (m.pic) return give({ w: m.size, h: m.size, px: picture(m.pic, m.size) }); throw new Error('no such job');
} catch (err) { say({ err: String(err?.stack || err) }); } };
