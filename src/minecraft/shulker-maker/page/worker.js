// Draws the shulker boxes and makes their files off the page's thread.
/* asks: { n, job: 'box' | 'icon' | 'face' | 'photo', ... } for the editor (work.js)   { n, pic: item, size } the small picture for My pack   { n, job: 'pack' | 'part', list, name, format, version, more }
         { n, list: 'shulkers', want, turn } from the catalog, for a new one (fresh.js)
   answers: { n, S, px }   { n, w, h, px }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { fresh } from './fresh.js'; import { pack, part, picture, zip } from './packs.js'; import { run } from './work.js';
self.onmessage = e => { const { n, job, pic, size } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }), show = p => say(p, [p.px.buffer]); try {
  if (job === 'part') return say({ part: part(e.data, step) });
  if (job === 'pack') { const z = zip(pack(e.data, step)); return say({ zip: z }, [z.buffer]); }
  if (e.data.want) { const f = fresh(e.data); return self.postMessage(f, f.px ? [f.px.buffer] : []); }
  show(pic ? picture(pic, size) : run(e.data)); } catch (err) { say({ err: String(err?.stack || err) }); } };
