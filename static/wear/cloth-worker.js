/* Cuts, paints and fits away from the page, so the page never stops. One job at a time: { id, make, key, look, size, prints } gives back three pictures, the same without a
   look only the cut mesh, { id, fit, ... } a finished Roblox file. key says which mesh it is: designs that differ in cloth only share one.
   The onmessage below has to be set before anything is waited for: a job that came while these files were still loading used to be lost, and the page waited 90 seconds for it. */
const { search } = new URL(import.meta.url), tools = Promise.all([import('./make.js' + search), import('./cloth.js' + search)]), cuts = new Map(), prints = {}; let ugc = null, cage = null, whole = true; tools.catch(() => { whole = false; });      // a file that didn't come: the page starts another worker
const work = async d => {
  if (d.fit) { ugc ??= await import('./ugc.js' + search); if (d.cage) cage = ugc.readCage(d.cage); const r = ugc.fit(cage, d.g, d.bones), test = ugc.check(cage, r); return [{ bytes: ugc.glb(cage, d.name, r, d.tex, ugc.frames(r.item)), test }, null]; }
  const [{ build }, { paint }] = await tools; let g = cuts.get(d.key); if (!g) { cuts.set(d.key, g = build(d.make)); if (cuts.size > 16) cuts.delete(cuts.keys().next().value); }
  const back = d.geo ? { p: g.p, n: g.n, uv: g.uv, idx: g.idx, joints: g.joints, weights: g.weights, bones: g.bones, lining: g.lining, skirt: g.skirt } : null; if (!d.look) return [{ g: back }, []];
  for (const p of d.prints || []) prints[p.id] = p; const m = paint(g, d.make, d.look, d.size, prints), im = await Promise.all([m.color, m.normal, m.orm].map(a => createImageBitmap(new ImageData(a, m.size, m.size)))); return [{ size: m.size, color: im[0], normal: im[1], orm: im[2], g: back }, im];
};
let line = Promise.resolve(); onmessage = ({ data }) => { line = line.then(async () => { try { const [r, t] = await work(data); postMessage({ id: data.id, ...r }, t || [r.bytes.buffer]); } catch (e) { console.error(e); postMessage({ id: data.id, err: String(e?.message || e), dead: !whole }); } }); };
