// Draws the guns, bows and crossbows and makes their files off the page's thread.
/* asks: { n, item, key: a step of the load }   { n, photo: item, key, view, skin, yaw, w, h } for places without 3D   { n, pic: item, size }   { n, shot: item } what flies   { n, job: 'pack' | 'part', list, name, format, version, more }
   answers: { n, step: { groups, display, ... } }   { n, w, h, px }   { n, step: 1 } ... { n, zip } or { n, part }   or { n, err } */
import { run } from '../theirs/gen.js'; import { clean, toMake } from './items.js'; import { pack, part, picture, zip } from './packs.js';
self.onmessage = e => { const { n, item, key = '', pic, photo, shot, size, job } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }), show = p => say(p, [p.px.buffer]); try {
  if (job === 'part') return say({ part: part(e.data, step) });
  if (job) { const z = zip(pack(e.data, step)); return say({ zip: z }, [z.buffer]); }
  if (pic) return show({ w: size, h: size, px: picture(pic, size) });
  if (shot) return show(run({ job: 'shot', item: toMake(clean(shot)) }));
  if (photo) { const { view, skin, yaw, w, h } = e.data; return show(run({ job: 'photo', item: toMake(clean(photo)), key, view, skin, slim: skin?.slim, yaw, w, h })); }
  const state = run({ job: 'state', item: toMake(clean(item)), key }); say({ state }, state.groups.flatMap(g => [g.data.buffer, ...(g.px.byteLength === g.px.buffer.byteLength ? [g.px.buffer] : [])])); } catch (err) { say({ err: String(err?.stack || err) }); } };
