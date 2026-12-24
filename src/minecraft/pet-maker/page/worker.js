// Makes the pets' files off the page's thread: pictures, armor and cries, or the whole pack when there is nothing else in it.
/* asks: { n, job: 'pack' | 'part', list, name, format, version, more }   answers: { n, step } ... { n, zip } or { n, part }   or { n, err } */
import encoder from '../vendor/WasmMediaEncoder.min.js'; import W from './art.js'; import { pack, part, zip } from './packs.js';
globalThis.WasmMediaEncoder = encoder; const BASE = self.location.href.replace(/worker\.js.*$/, '');
self.onmessage = async e => { const { n, job, list } = e.data, say = (m, t) => self.postMessage({ n, ...m }, t || []), step = i => say({ step: i }); try {
  if (list.some(l => l.item.t === 'cries')) W.inside.oggWasm ||= await (await fetch(BASE + 'ogg.wasm')).arrayBuffer();   // art/pack.js takes it from there
  if (job === 'part') return say({ part: await part(e.data, step) }); const z = zip(await pack(e.data, step)); say({ zip: z }, [z.buffer]); } catch (err) { say({ err: String(err?.stack || err) }); } };
