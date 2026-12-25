// Draws the headpieces and makes their files off the page's thread.
/* asks: { n, item, rough }   { n, photo: item, view, skin, yaw, w, h } for places without 3D   { n, pic: item, size }   { n, options: item, id, list }   { n, job: 'pack' | 'part' | 'models', list, name, format, version, more }
   answers: { n, headpiece: { groups, display } }   { n, w, h, px }   { n, list: [{ v, w, h, px }] }   { n, step } ... { n, zip } or { n, part }   or { n, err } */
import { clean } from './items.js'; import { models, pack, part, picture, zip } from './packs.js'; import { options, photo, solid } from './views.js';
self.onmessage = e => { const { n, item, pic, size, job } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }), show = p => say(p, [p.px.buffer]); try {
  if (job === 'part') return say({ part: part(e.data, step) });
  if (job) { const z = zip((job === 'models' ? models : pack)(e.data, step)); return say({ zip: z }, [z.buffer]); }
  if (pic) return show({ w: size, h: size, px: picture(pic, size) });
  if (e.data.options) { const list = options(e.data); return say({ list }, list.map(o => o.px.buffer)); }
  if (e.data.photo) return show(photo({ ...e.data, photo: clean(e.data.photo) }));
  const headpiece = solid(clean(item), e.data.rough); say({ headpiece }, headpiece.groups.flatMap(g => [g.data.buffer, g.px.buffer])); } catch (err) { say({ err: String(err?.stack || err) }); } };
