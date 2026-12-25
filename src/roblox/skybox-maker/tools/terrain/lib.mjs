import { Worker } from 'node:worker_threads'; import { Pool } from '../../src/terrain/pipeline.js';
export const pool = (n = 4) => new Pool(() => { const w = new Worker(new URL('./worker.mjs', import.meta.url)); const o = { send: (m, t) => w.postMessage(m, t), end: () => w.terminate() }; w.on('message', m => o.on(m)); w.on('error', e => o.on({ err: e.stack })); return o; }, n);
export const args = () => { const o = { _: [] }; for (const a of process.argv.slice(2)) { const m = a.match(/^--([^=]+)(?:=(.*))?$/); if (m) o[m[1]] = m[2] ?? true; else o._.push(a); } return o; };
