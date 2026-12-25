// The parts' way to a maker's worker, which draws off the page's thread. ask(m, only): the newest goes first, and with `only` it takes the place of what still waits. drop(f): take back what nobody looks at any more.
import { el } from './ui.js';
export function hand(src) {
  let w = null, job = null, n = 0; const line = [], done = d => { const j = job; job = null; d.err ? (console.error(d.err), j.no(new Error(d.err))) : j.ok(d); pump(); };
  const pump = () => { if (job || !line.length) return; job = line.pop(); if (!w) { w = new Worker(src); w.onmessage = e => { if (job && e.data.n === n) done(e.data); }; w.onerror = () => { if (job) done({ err: 'worker' }); }; } w.postMessage({ n: ++n, ...job.m }); };
  return { ask: (m, only) => new Promise((ok, no) => { if (only) line.splice(0).forEach(j => j.no(new Error('newer'))); line.push({ m, ok, no }); pump(); }), drop: f => { for (let i = line.length; i--;) if (f(line[i].m)) line.splice(i, 1)[0].no(new Error('gone')); } };
}
export const paint = (c, d) => { c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer, d.px.byteOffset, d.px.length), d.w, d.h), 0, 0); return c; }, canvas = d => paint(el('canvas'), d);
export const wordy = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');
