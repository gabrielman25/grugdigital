/* Cuts, paints and fits away from the page, so the page never stops. One job at a time: { id, make, look, size, prints } gives back three pictures, { id, fit, ... } a
   finished Roblox file. */
const { search } = new URL(import.meta.url), { build } = await import('./make.js' + search), { paint } = await import('./cloth.js' + search); let last = '', cut = null, ugc = null, cage = null, from = null; const prints = {};
const work = async d => {
  if (d.fit) { ugc ??= await import('./ugc.js' + search); if (d.cage) { cage = ugc.readCage(d.cage); } const r = ugc.fit(cage, d.g, d.bones), test = ugc.check(cage, r); return [{ bytes: ugc.glb(cage, d.name, r, d.tex, ugc.frames(r.item)), test }, null]; }
  const key = JSON.stringify(d.make); if (key !== last) { cut = build(d.make); last = key; } for (const p of d.prints || []) prints[p.id] = p; const m = paint(cut, d.make, d.look, d.size, prints), im = await Promise.all([m.color, m.normal, m.orm].map(a => createImageBitmap(new ImageData(a, m.size, m.size)))); return [{ size: m.size, color: im[0], normal: im[1], orm: im[2] }, im];
};
let line = Promise.resolve(); onmessage = ({ data }) => { line = line.then(async () => { try { const [r, t] = await work(data); postMessage({ id: data.id, ...r }, t || [r.bytes.buffer]); } catch (e) { console.error(e); postMessage({ id: data.id, err: String(e?.message || e) }); } }); }; void from; postMessage({ ready: true });
