// Settings in, item files out, by the same code that builds the packs. Runs in the page's worker and in checks.
import { make as tool, defaults } from '../gen/index.js';
// a tool can't be taller than the game allows. A long blade on a long grip gets shorter until it fits
export function fitted(q) { const P = { ...defaults(q.type), ...q.params }, k = ['length', 'handle', 'blade'].find(k => typeof P[k] === 'number'); for (let i = 0; ; i++) try { return tool({ ...q, params: P }); } catch (e) { if (!k || i > 14 || !/units tall/.test(e.message)) throw e; P[k]--; } }
