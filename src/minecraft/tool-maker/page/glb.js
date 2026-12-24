// One finished, still tool as a binary glTF file: one mesh, one material, the texture inside. Meters, Y up, front to +Z, the origin in the hand.
import { quads } from '../gen/view.js'; import { euler } from '../gen/display.js'; import { png } from '../gen/png.js';
export const PIXEL = 1 / 40; // one unit of the drawing (a pixel at x8) in meters
// the place of the hand, worked back from the third person position in display.js, so there is one source for it
export function hold(model) { const d = model.display.thirdperson_righthand, at = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]), hand = at(euler([0, -90, 55]), [-4.6 * .85, -4.6 * .85, 0]), q = [0, 4, .5].map((v, i) => v + hand[i] - d.translation[i]), M = euler(d.rotation), back = [0, 1, 2].map(i => M[0][i] * q[0] + M[1][i] * q[1] + M[2][i] * q[2]); return [8 + back[0] / d.scale[0], 8 + back[1] / d.scale[1], 8]; }
// The game's sheets have the faces edge to edge. An engine that smooths edges or makes small copies of a texture would show a line of the neighbor's pixels,
// so here every face gets a border two pixels wide that repeats its own edge. A film (hanging cloth) gives its first step
const EDGE = 2;
function repack(r, faces) {
  const sheet = Object.fromEntries(r.sheets.map(s => [s.key, s])); for (const f of faces) { const { S } = f.sheet = sheet[f.key], c = [0, 1].map(j => f.q.uv.map(t => Math.round(t[j] / 16 * S))); f.box = { from: c.map(v => Math.min(...v)), size: c.map(v => Math.max(...v) - Math.min(...v)) }; }
  const B = faces.map(f => f.box).sort((a, b) => b.size[1] - a.size[1] || b.size[0] - a.size[0]); let best = null;
  for (let W = 32; W <= 1024; W *= 2) { if (B.some(b => b.size[0] + EDGE * 2 > W)) continue; let x = 0, y = 0, row = 0; const at = B.map(b => { const w = b.size[0] + EDGE * 2, h = b.size[1] + EDGE * 2; if (x + w > W) { x = 0; y += row; row = 0; } const p = [x + EDGE, y + EDGE]; x += w; row = Math.max(row, h); return p; }), high = 2 ** Math.ceil(Math.log2(y + row)); if (!best || W * high < best.W * best.high || (W * high === best.W * best.high && Math.max(W, high) < Math.max(best.W, best.high))) best = { W, high, at }; }
  const { W, high } = best, px = new Uint8Array(W * high * 4); B.forEach((b, i) => { b.at = best.at[i]; }); const fit = (v, n) => Math.min(n - 1, Math.max(0, v));
  for (const { box: { from, size: [w, h], at }, sheet: s } of faces) for (let y = -EDGE; y < h + EDGE; y++) for (let x = -EDGE; x < w + EDGE; x++) { const o = ((from[1] + fit(y, h)) * s.S + from[0] + fit(x, w)) * 4; px.set(s.px.subarray(o, o + 4), ((at[1] + y) * W + at[0] + x) * 4); }
  return { W, high, px };
}
/* r: what make() gives back for a tool without effects. { bytes, size, triangles, texture } */
export function glb(r, name) {
  const o = hold(r.model), k = PIXEL / (r.unit || 1), pos = [], nor = [], uv = [], idx = [], faces = r.model.elements.flatMap(e => Object.entries(e.faces).map(([f, d]) => ({ q: quads({ elements: [{ ...e, faces: { [f]: d } }] }, { px: 1 })[0], key: d.texture.slice(1) }))), { W, high, px } = repack(r, faces);
  for (const { q, box } of faces) { const p = q.p.map(v => v.map((c, i) => (c - o[i]) * k)), a = p[1].map((v, i) => v - p[0][i]), b = p[2].map((v, i) => v - p[0][i]), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...n), at = pos.length / 3, mid = [0, 1].map(i => (q.uv[0][i] + q.uv[2][i]) / 2);
    p.forEach((v, i) => { pos.push(...v); nor.push(...n.map(c => c / l)); const [u, w] = q.uv[i].map((c, j) => box.at[j] + (c > mid[j] ? box.size[j] - .01 : .01)); uv.push(u / W, w / high); }); idx.push(at, at + 1, at + 2, at, at + 2, at + 3); }
  const image = png(px, W, high, 4, 9), parts = [new Float32Array(pos), new Float32Array(nor), new Float32Array(uv), new Uint16Array(idx), image], lo = [0, 1, 2].map(i => Math.min(...parts[0].filter((_, j) => j % 3 === i))), hi = [0, 1, 2].map(i => Math.max(...parts[0].filter((_, j) => j % 3 === i))), views = []; let n = 0;
  for (const [i, p] of parts.entries()) { views.push({ buffer: 0, byteOffset: n, byteLength: p.byteLength, ...(i < 3 ? { target: 34962 } : i === 3 ? { target: 34963 } : {}) }); n += p.byteLength + 3 & ~3; }
  const count = pos.length / 3, J = { asset: { version: '2.0', generator: 'Pack Shack' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name }], meshes: [{ name, primitives: [{ attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 }] }],
    materials: [{ name, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: .9 }, alphaMode: 'MASK', alphaCutoff: .5 }], textures: [{ sampler: 0, source: 0 }], samplers: [{ magFilter: 9728, minFilter: 9728, wrapS: 33071, wrapT: 33071 }], images: [{ name, bufferView: 4, mimeType: 'image/png' }],
    accessors: [{ bufferView: 0, componentType: 5126, count, type: 'VEC3', min: lo, max: hi }, { bufferView: 1, componentType: 5126, count, type: 'VEC3' }, { bufferView: 2, componentType: 5126, count, type: 'VEC2' }, { bufferView: 3, componentType: 5123, count: idx.length, type: 'SCALAR' }], bufferViews: views, buffers: [{ byteLength: n }] };
  let head = JSON.stringify(J); const text = new TextEncoder(); while (text.encode(head).length % 4) head += ' '; const h = text.encode(head), out = new Uint8Array(28 + h.length + n), D = new DataView(out.buffer); D.setUint32(0, 0x46546c67, true); D.setUint32(4, 2, true); D.setUint32(8, out.length, true); D.setUint32(12, h.length, true); D.setUint32(16, 0x4e4f534a, true); out.set(h, 20); D.setUint32(20 + h.length, n, true); D.setUint32(24 + h.length, 0x004e4942, true);
  parts.forEach((p, i) => out.set(new Uint8Array(p.buffer, p.byteOffset, p.byteLength), 28 + h.length + views[i].byteOffset));
  return { bytes: out, size: hi.map((v, i) => v - lo[i]), triangles: idx.length / 3, texture: [W, high] };
}
