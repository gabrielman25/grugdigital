// Pictures for the page. Up to three workers make them, the newest asks first; where a page may start no worker, it makes them itself, a few at a time.
import { shot as run } from './work.js';
const KEEP = 260, kept = new Map(), waiting = [], crew = []; let n = 0, own = false, busy = false; export const idle = () => !waiting.length && !busy && !crew.some(h => h.job);
const hire = () => { const w = new Worker('/static/pack-shack/horses/worker.js'), h = { w, job: null }; w.onmessage = ({ data }) => { const j = h.job; h.job = null; h.sure = true; clearTimeout(h.late); if (j) data.err ? j.no(new Error(data.err)) : j.ok(data.r); pump(); }; w.onerror = e => { e.preventDefault?.(); const j = h.job; h.job = null; clearTimeout(h.late); if (!crew.includes(h)) return; crew.splice(crew.indexOf(h), 1); if (!h.sure && !crew.length) own = true; if (j) waiting.push(j); pump(); }; crew.push(h); };
function pump() {
  if (!own && !crew.length) try { for (let i = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1)); i--;) hire(); } catch { own = true; crew.length = 0; }
  if (own) { if (busy || !waiting.length) return; busy = true; setTimeout(async () => { const t = performance.now(); while (waiting.length && performance.now() - t < 24) { const j = waiting.pop(); if (j.gone?.()) { j.no(new Error('gone')); continue; } try { j.ok(await run(j.job)); } catch (e) { j.no(e); } } busy = false; pump(); }, 0); return; }
  for (const h of crew) { while (!h.job && waiting.length) { const j = waiting.pop(); if (j.gone?.()) { j.no(new Error('gone')); continue; } h.job = j; h.w.postMessage({ n: ++n, job: j.job }); if (!h.sure) h.late = setTimeout(() => { if (!h.sure) { own = true; for (const x of crew) { x.w.terminate(); if (x.job) waiting.push(x.job); } crew.length = 0; pump(); } }, 6000); } }
}
/* gone(): true once nobody waits for it any more */
let batch = null; const ask = (job, gone) => new Promise((ok, no) => { if (!batch) { batch = []; Promise.resolve().then(() => { waiting.push(...batch.reverse()); batch = null; pump(); }); } batch.push({ job, gone, ok, no }); });   // what was asked together is made in that order
export function shot(what, view, gone) { const key = JSON.stringify([what, view]); if (kept.has(key)) { const p = kept.get(key); kept.delete(key); kept.set(key, p); return p; } const p = ask({ what, view }, gone); kept.set(key, p); p.catch(() => kept.delete(key)); if (kept.size > KEEP) kept.delete(kept.keys().next().value); return p; }
const put = (cv, r) => { cv.width = r.width; cv.height = r.height; cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.data.buffer || r.data, r.data.byteOffset || 0, r.data.length), r.width, r.height), 0, 0); cv.classList.add('is-in'); return cv; };
/* a small picture in a canvas. The old one stays until the new one is there, so nothing flashes */
export function fill(cv, what, view) { const key = JSON.stringify([what, view]); if (cv.dataset.key === key) return; cv.dataset.key = key; const mine = () => cv.dataset.key === key; shot(what, view, () => !mine()).then(r => { if (mine()) put(cv, r); }, () => { if (mine()) delete cv.dataset.key; }); }
/* the picture the game puts on a horse: for the big view. The last one asked for comes first */
export const texture = (code, size, animal, gone) => shot({ code, size, animal: animal === 'foal' ? 'foal' : 'horse', tex: true }, null, gone);
