/* The asset studio's own generators in Node, for the pictures' desk: gen('hobby-knitting') gives ask(op, q), as the studio asks its workers.
   ask('roll', { prop, seed, locks }) the settings, ask('make', { prop, seed, params, quick }) { nodes, prims: [{ node, pos, nrm, uv, idx }], px: S x S RGBA }, in metres */
import fs from 'node:fs'; import vm from 'node:vm';
const at = new URL('../../../../asset-studio/gens/', import.meta.url);
export function gen(pack) {
  const out = new Map(); let n = 0;
  const self = { postMessage(d) { const f = out.get(d.id); if (!f) return; if ('r' in d) { out.delete(d.id); f.ok(d.r); } else if (d.err) { out.delete(d.id); f.no(new Error(d.err)); } else if ('ask' in d) self.onmessage({ data: { sub: d.ask, err: 'not here' } }); } };
  vm.runInContext(fs.readFileSync(new URL(pack + '.js', at), 'utf8'), vm.createContext({ self, console, setTimeout, clearTimeout, performance, TextEncoder, TextDecoder, URL, structuredClone }));
  return (op, q) => new Promise((ok, no) => { const id = ++n; out.set(id, { ok, no }); self.onmessage({ data: { id, op, q, size: 1 } }); });
}
