/* The 3D shirt maker and the 3D pants maker: everything that isn't a button. src/roblox/wear-maker/README.md says how it fits together.

   Two kinds of garment go through here. The painted ones: meshes, painter and looks are the Avatar Maker's own (avatar-maker/engines/), read from where they are,
   so a fix there reaches these pages too. And the ones made from parts, named 'Made:' and their recipe: make.js cuts them, cloth.js paints them. This file asks the painter for a texture, puts the garment on a body, takes pictures and writes the files. */
import { Kit3D } from '/avatar-maker/engines/kit.mjs';
import { Model, tangents } from '/avatar-maker/creator/binary.mjs';
import { assemble } from '/avatar-maker/creator/rig.mjs';
import { sceneKit, loadBytes, T } from '/avatar-maker/creator/scene.mjs';
import { zipSync, strToU8 } from '/avatar-maker/engines/tools.mjs';
const { search } = new URL(import.meta.url), { fill } = await import('./make.js' + search);
export { Kit3D, sceneKit, T };

const ENG = '/avatar-maker/engines/', once = {};
const get = (path, how) => once[path] ??= fetch(path).then(r => { if (!r.ok) throw Error('Missing ' + path); return how === 'json' ? r.json() : r.arrayBuffer(); }).catch(e => { delete once[path]; throw e; });
const from64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const canvas = (w, h = w) => Object.assign(document.createElement('canvas'), { width: w, height: h });
export const png = c => new Promise((ok, no) => c.toBlob(b => b ? b.arrayBuffer().then(a => ok(new Uint8Array(a))) : no(Error('No picture')), 'image/png'));
export const garments = kind => Kit3D.GARMENTS.filter(g => g.kind === (kind === 'pants' ? 'bottom' : 'top'));
export { fill };
/* a garment made from parts goes by its recipe. The mesh only depends on some of it, so two that differ in cloth share one */
export const nameOf = d => d.p.make ? 'Made:' + JSON.stringify(d.p.make) : d.name;
const recipe = name => name.startsWith('Made:') ? JSON.parse(name.slice(5)) : null, cutOf = name => { const m = recipe(name); if (!m) return name; const { mat, pocket, id, ...o } = fill(m); o.extra = o.extra.filter(e => e !== 'trim' && e !== 'stripe').sort(); return 'Made:' + JSON.stringify(o); };
// The cutting happens in a worker (below); the meshes that came back are kept here
const cuts = new Map(), coming = new Map(), shelve = (key, g) => { cuts.set(key, g); if (cuts.size > 60) cuts.delete(cuts.keys().next().value); return g; };
export function shape(name, hand = front) {
  const key = cutOf(name); if (cuts.has(key)) return Promise.resolve(cuts.get(key)); if (hand === front || !coming.has(key)) { const job = { make: recipe(name), key, geo: true }, c = hand.ask(job).catch(() => rest(400).then(() => hand.ask(job))).then(r => shelve(key, r.g)).finally(() => { if (coming.get(key) === c) coming.delete(key); }); coming.set(key, c); } return coming.get(key);
}
const made = new Map(); function madeBytes(name) { name = cutOf(name); if (!made.has(name)) { made.set(name, Promise.all([get(ENG + 'garments/Hoodie.glb'), shape(name)]).then(([buf, g]) => { const m = new Model(new Uint8Array(buf)), bones = m.j.skins[0].joints.map(i => m.j.nodes[i].name), of = g.bones.map(b => bones.indexOf(b)); for (const k of ['images', 'textures', 'materials', 'samplers']) m.j[k] = []; m.writeGeometry(0, { p: g.p, n: g.n, uv: g.uv, idx: g.idx, joints: g.joints.map(b => of[b]), weights: g.weights }); return m.finish(); })); if (made.size > 40) made.delete(made.keys().next().value); } return made.get(name); }
// Below the armpit the side of a shirt must follow the body and the sleeve the arm. Some points there held on to both, and a moving arm pulled the side open.
function hang(d, bones) {
  const n = d.p.length / 3, X = i => d.p[i * 3], Y = i => d.p[i * 3 + 1], body = bones.map(b => /Torso/.test(b)), chest = bones.indexOf('UpperTorso'); 
  const low = i => Y(i) < .1, sum = {}, up = Array.from({ length: n }, (_, i) => i), find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let t = 0; t < d.idx.length; t += 3) { const f = [d.idx[t], d.idx[t + 1], d.idx[t + 2]]; if (f.every(low)) { up[find(f[0])] = find(f[1]); up[find(f[1])] = find(f[2]); } }
  for (let i = 0; i < n; i++) if (low(i)) { const g = sum[find(i)] ??= { x: 0, y: 0, n: 0 }; g.x += X(i); g.y += Y(i); g.n++; }
  for (let i = 0; i < n; i++) if (low(i)) {
    const g = sum[find(i)], side = Math.abs(g.x / g.n), torso = side < .9 || (side < 1.24 && g.y / g.n < -.86); let total = 0;      // the last ones are the thin strips under the hem
    for (let h = i * 4; h < i * 4 + 4; h++) { if (body[d.joints[h]] !== torso) d.weights[h] = 0; total += d.weights[h]; }
    if (!total) { d.joints[i * 4] = torso ? chest : bones.indexOf(g.x > 0 ? 'LeftUpperArm' : 'RightUpperArm'); d.weights[i * 4] = total = 1; } for (let h = i * 4; h < i * 4 + 4; h++) d.weights[h] /= total;
  }
}
// The meshes, with one repair to the tops: under the arms and along the sides the lining lies a hair outside the cloth and shows as dark patches once an arm moves. Every lining
// point that isn't sewn to the outside goes 0.09 studs further in.
const shapes = {}, CENTRE = b => /Arm|Hand/.test(b) ? [1.5, 0] : /Leg|Foot/.test(b) ? [.5, -2] : [0, 0];
const shapeBytes = name => name.startsWith('Made:') ? madeBytes(name) : shapes[name] ??= get(ENG + 'garments/' + name + '.glb').then(buf => {
  const m = new Model(new Uint8Array(buf)), d = m.geometry(0), bones = m.j.skins[0].joints.map(i => m.j.nodes[i].name), n = d.p.length / 3, inside = new Uint8Array(n), near = new Map(), key = (x, y, z) => x + ',' + y + ',' + z, G = 40;
  d.p = d.p.slice(); d.n = d.n.slice(); d.uv = Float32Array.from(d.uv); d.joints = Uint8Array.from(d.joints); d.weights = Float32Array.from(d.weights);
  for (let i = 0; i < n; i++) {
    let h = 0; for (let k = 1; k < 4; k++) if (d.weights[i * 4 + k] > d.weights[i * 4 + h]) h = k;
    const b = bones[d.joints[i * 4 + h]], c = CENTRE(b), out = [(d.p[i * 3] - c[0] * (/^Right/.test(b) ? -1 : 1)) / (c[0] ? .5 : 1), d.p[i * 3 + 1] - c[1], d.p[i * 3 + 2] / .5].map(v => v ** 5);   // which side of the limb's box it is on
    inside[i] = (out[0] * d.n[i * 3] + out[1] * d.n[i * 3 + 1] + out[2] * d.n[i * 3 + 2]) / (Math.hypot(...out) || 1) < -.35;
    if (!inside[i]) { const q = key(...[0, 1, 2].map(a => Math.floor(d.p[i * 3 + a] * G))); near.has(q) ? near.get(q).push(i) : near.set(q, [i]); }
  }
  if (Kit3D.garment(name).kind === 'top') for (let i = 0; i < n; i++) if (inside[i]) {
    const at = [0, 1, 2].map(a => d.p[i * 3 + a]), q = at.map(v => Math.floor(v * G)); let sewn = false; const armhole = Math.abs(at[0]) > .85 && Math.abs(at[0]) < 1.45 && at[1] > -.82;
    for (let x = -1; x < 2 && !sewn; x++) for (let y = -1; y < 2 && !sewn; y++) for (let z = -1; z < 2 && !sewn; z++) sewn = (near.get(key(q[0] + x, q[1] + y, q[2] + z)) || []).some(o => Math.hypot(d.p[o * 3] - at[0], d.p[o * 3 + 1] - at[1], d.p[o * 3 + 2] - at[2]) < .012);
    if (!sewn || armhole) for (let a = 0; a < 3; a++) d.p[i * 3 + a] += d.n[i * 3 + a] * .09;
  }
  if (Kit3D.garment(name).kind === 'top') hang(d, bones);
  d.mat = undefined; for (const k of ['images', 'textures', 'materials', 'samplers']) m.j[k] = [];
  m.writeGeometry(0, d); return m.finish();
});

/* ---------- prints: the brand's own art, and the visitor's pictures ---------- */
const mine = new Map();
export function addPrint(id, c) { mine.set(id, c); for (const k of [...mine.keys()].slice(0, -12)) mine.delete(k); }
const art = () => get(ENG + 'prints.json', 'json');
export async function printPicture(id) {
  if (mine.has(id)) return mine.get(id);
  const all = await art(); if (!Object.hasOwn(all, id)) throw Error('No such print');
  const b = await createImageBitmap(new Blob([from64(all[id])], { type: 'image/png' })), c = canvas(b.width, b.height); c.getContext('2d').drawImage(b, 0, 0); b.close(); return c;
}

/* ---------- the painters. A visitor's click never stands behind a thumbnail ---------- */
// The old painter is read as it is, with three changes made on the way in. 1: it only takes the settings it was given as "free"; wrinkles, rips and stripes work just as well on
// the finished meshes, so they are let through. 2: it builds fifteen graphics programs at its start and uses three of them here. Building one can take a graphics card seconds,
// and all 3D on the page stands still meanwhile, so the others wait until something asks for them. 3: it looks whether the three are built instead of standing in line for them.
const PATCH = [['for(let h of a)h in L&&(n[h]=L[h]);', 'for(let h of[...a,"folds","bfolds","rips","stripe"])h in L&&(n[h]=L[h]);'],
  ['prog(L,e,o){', 'prog(L,e,o){let t=this.g,r,q;const go=()=>{if(r)return;r=t.createProgram();for(const[s,i]of[[t.VERTEX_SHADER,L],[t.FRAGMENT_SHADER,e]]){const l=t.createShader(s);t.shaderSource(l,i);t.compileShader(l);t.attachShader(r,l)}t.linkProgram(r)},end=()=>{if(q)return q;go();if(!t.getProgramParameter(r,t.LINK_STATUS))throw new Error(o+": "+t.getProgramInfoLog(r));const a={},n=t.getProgramParameter(r,t.ACTIVE_UNIFORMS);for(let s=0;s<n;s++){const i=t.getActiveUniform(r,s);a[i.name.replace("[0]","")]=t.getUniformLocation(r,i.name)}return q={p:r,u:a}};if(/^(pattern|ao15|normal15)$/.test(o)){go();(self.BUILT||=[]).push([t,r])}return{get p(){return end().p},get u(){return end().u}}}prog9(L,e,o){'],
  ['try{let L=lr(', 'try{wL();for(const[t,r]of self.BUILT||[]){const x=t.getExtension("KHR_parallel_shader_compile");while(x&&!t.isContextLost()&&!t.getProgramParameter(r,x.COMPLETION_STATUS_KHR))await new Promise(k=>setTimeout(k,40))}self.BUILT=[];let L=lr(']];
let worker = null, source = null, done = 0, turn = 0, frames = new Set(), pics = new Set();
async function start() {
  source ??= get(ENG + 'painter.js').then(b => { let s = new TextDecoder().decode(b), n = 0; for (const [from, to] of PATCH) if (s.includes(from)) { s = s.replace(from, () => to); n++; } return n ? URL.createObjectURL(new Blob([s], { type: 'text/javascript' })) : ENG + 'painter.js'; });
  worker = new Worker(await source); frames = new Set(); pics = new Set(); done = 0;
}
function stop() { worker?.terminate(); worker = null; }
// a worker for the clothes made from parts. One that doesn't answer is replaced
let asked = 0; const rest = ms => new Promise(r => setTimeout(r, ms));
class Hand {
  wants = new Map(); sent = new Set(); w = null;
  open() {
    if (this.w) return; const w = this.w = new Worker(new URL('./cloth-worker.js' + search, import.meta.url), { type: 'module' }); this.sent.clear();
    w.onmessage = ({ data }) => { const j = this.wants.get(data.id); if (!j) return; this.wants.delete(data.id); clearTimeout(j.t); data.err ? j.no(Error(data.err)) : j.ok(data); if (data.dead && this.w === w) this.shut(data.err); }; w.onerror = e => { if (this.w === w) this.shut(e.message || 'The painter stopped'); };
  }
  shut(why) { this.w?.terminate(); this.w = null; const l = [...this.wants.values()]; this.wants.clear(); for (const j of l) { clearTimeout(j.t); j.no(Error(why)); } }
  ask(o, ms = 40000) { this.open(); return new Promise((ok, no) => { const id = ++asked; this.wants.set(id, { ok, no, t: setTimeout(() => this.shut('That took too long'), ms) }); this.w.postMessage({ id, ...o }); }); }
}
const front = new Hand(), fitter = new Hand(), backs = Array.from({ length: (navigator.hardwareConcurrency || 4) > 5 ? 2 : 1 }, () => new Hand());      // the front one only does what is on show
front.open();
const rgb = c => { const h = Kit3D.COLORS[c] || c; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
async function paintMade({ name, p, size }, hand) {
  const top = recipe(name).kind === 'top', prints = []; hand.open(); for (const { img } of p.pics || []) if (!hand.sent.has(img)) { const c = await printPicture(img), k = Math.min(1, 640 / Math.max(c.width, c.height)), s = canvas(Math.round(c.width * k), Math.round(c.height * k)), x = s.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, s.width, s.height); prints.push({ id: img, w: s.width, h: s.height, d: x.getImageData(0, 0, s.width, s.height).data }); hand.sent.add(img); }
  const key = cutOf(name), m = await hand.ask({ make: recipe(name), key, geo: !cuts.has(key), size, prints, look: { c: { main: rgb(top ? p.t1 : p.b1), trim: rgb(top ? p.t2 : p.b2), soft: rgb(p.t3), metal: rgb(p.t4 || '#cfd5dd') }, pat: top ? p.pat : p.bpat, size: p.size || 1, folds: (top ? p.folds : p.bfolds) ?? 1, pics: p.pics || [] } });
  if (m.g) shelve(key, m.g); return m;
}
async function paintOld({ name, p, size }) {
  if (worker && done >= 60) stop();                       // a fresh start now and then gives the graphics memory back
  if (!worker) await start();
  if (!frames.has(name)) { const buf = (await get(ENG + 'garments/' + name + '.bin')).slice(0); worker.postMessage({ frame: name, buf }, [buf]); frames.add(name); }
  for (const { img } of p.pics || []) if (!pics.has(img)) { const c = await createImageBitmap(await printPicture(img)); worker.postMessage({ pic: img, c }, [c]); pics.add(img); }
  const id = ++turn, w = worker;
  const m = await new Promise((ok, no) => {
    const t = setTimeout(() => no(Error('The painter took too long')), done ? 60000 : 240000), end = f => v => { clearTimeout(t); f(v); };      // its first picture builds the programs: starting over would only build them again
    w.onerror = e => end(no)(Error(e.message || 'The painter stopped'));
    w.onmessage = ({ data }) => data.id === id && (data.err ? end(no)(Error(data.err)) : end(ok)(data));
    w.postMessage({ id, name, look: p, opt: { size } });
  });
  done++; if (blank(m.normal)) throw Error('Empty picture'); return m;
}
// A lost graphics context still answers, with an empty picture. Every garment has seams, so a flat normal map means: start over.
function blank(bitmap) {
  const c = canvas(48), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false; x.drawImage(bitmap, 0, 0, 48, 48);
  const d = x.getImageData(0, 0, 48, 48).data; for (let i = 4; i < d.length; i += 4) if (d[i] !== d[0] || d[i + 1] !== d[1]) return false; return true;
}
// What waits, for each kind: what is on show, the same one sharp, and the thumbnails. While the page is busy with a click (hurry) no thumbnail begins.
const lane = () => ({ main: null, fine: null, queue: [] }), lanes = { old: lane(), made: lane() }, laneOf = name => name.startsWith('Made:') ? lanes.made : lanes.old; let rush = false;
const small = L => { while (!rush && L.queue.length) { const j = L.queue.shift(); if (!j.gone?.()) return j; j.ok(null); } return null; }, take = (L, k) => { const j = L[k]; L[k] = null; return j; };
const crew = [{ next: () => take(lanes.made, 'main'), paint: j => paintMade(j, front) }, ...backs.map(h => ({ next: () => take(lanes.made, 'fine') || small(lanes.made), paint: j => paintMade(j, h) })),
  { next: () => take(lanes.old, 'main') || take(lanes.old, 'fine') || small(lanes.old), paint: paintOld, fail: stop }];
async function run(c) { if (c.busy) return; c.busy = true; for (let j; j = c.next();) for (let go = 0; go < 2; go++) try { j.ok(await c.paint(j)); break; } catch (e) { c.fail?.(); if (go) j.no(e); else await rest(400); } c.busy = false; }
const pump = () => crew.forEach(run);
const put = (k, name, p, size) => new Promise((ok, no) => { for (const l of Object.values(lanes)) { l[k]?.ok(null); l[k] = null; } laneOf(name)[k] = { name, p, size, ok, no }; pump(); });      // the newest wins, an older one that hasn't begun is dropped
export const paintNow = (name, p, size) => put('main', name, p, size), paintFine = (name, p, size) => put('fine', name, p, size);
export const paintLater = (name, p, size, gone) => new Promise((ok, no) => { laneOf(name).queue.push({ name, p, size, gone, ok, no }); pump(); });
export const hurry = on => { rush = on; if (!on) pump(); };

/* ---------- from the painter's three pictures to what a material wears ---------- */
const still = b => { const c = canvas(b.width, b.height); c.getContext('2d').drawImage(b, 0, 0); b.close(); return c; };
export const keep = m => ({ size: m.size, color: still(m.color), normal: still(m.normal), orm: still(m.orm) });
// The PlayStation look: a small picture with the folds painted in, few colours, hard pixels.
export function retro({ color, normal }, n = 160) {
  const a = canvas(n), x = a.getContext('2d', { willReadFrequently: true }), b = canvas(n), y = b.getContext('2d', { willReadFrequently: true });
  for (const [g, s] of [[x, color], [y, normal]]) { g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, n, n); }
  const im = x.getImageData(0, 0, n, n), d = im.data, q = y.getImageData(0, 0, n, n).data, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let i = 0; i < d.length; i += 4) {
    const k = i / 4, nx = q[i] / 127.5 - 1, ny = q[i + 1] / 127.5 - 1, nz = q[i + 2] / 127.5 - 1, l = Math.min(1.16, Math.max(.45, .2 + .8 * (nz + .34 * ny - .3 * nx))), t = (B[(k / n & 3) * 4 + (k % n & 3)] / 16 - .47) * 9;
    for (let c = 0; c < 3; c++) d[i + c] = Math.round(Math.min(255, Math.max(0, d[i + c] * l + t)) / 255 * 31) / 31 * 255;
  }
  x.putImageData(im, 0, 0); return a;
}
export function dress(material, set, ps1) {
  for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) { material[k]?.dispose(); material[k] = null; }
  const tex = (c, srgb) => { const t = new T.CanvasTexture(c); t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  if (ps1) { const t = material.map = tex(retro(set), true); t.magFilter = 1003; t.minFilter = 1003; t.generateMipmaps = false; material.roughness = 1; material.metalness = 0; }
  else {
    material.map = tex(set.color, true); material.normalMap = tex(set.normal); material.roughnessMap = material.metalnessMap = tex(set.orm);
    material.normalScale.set(.8, -.8);   // the normal maps have up as green, these meshes' texture runs down
     material.roughness = 1; material.metalness = 1;
  }
  material.side = T.DoubleSide; material.needsUpdate = true;
}

/* ---------- on a body ---------- */
const DOT = from64('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==');
function shoes(scene) { scene.updateMatrixWorld(true); scene.traverse(b => { const s = b.isBone && /^(Right|Left)[ _]?Leg$/.exec(b.name); if (!s) return; const at = b.getWorldPosition(new T.Vector3()), side = Math.sign(at.x) || (s[1] === 'Right' ? 1 : -1); for (const [lo, hi, w, c] of [[-3, -2.88, .53, '#f4f1ea'], [-2.9, -2.6, .515, '#26242b']]) { const p = [], n = [], y = [lo, hi]; for (const [a, d] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) { const u = (a + 1) % 3, v = (a + 2) % 3, q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]; if (d < 0) q.reverse(); for (const [e, f] of q) { const t = [0, 0, 0]; t[a] = d; t[u] = e; t[v] = f; p.push(side * .5 + t[0] * w, y[(t[1] + 1) / 2], t[2] * w); const z = [0, 0, 0]; z[a] = d; n.push(...z); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: c, roughness: .7 })); m.name = 'Body_Shoe'; scene.add(m); m.updateMatrixWorld(true); b.attach(m); } }); }
export async function onBody(person, kind, name) {
  const [raw, model] = await Promise.all([get('/static/wear/bodies/' + person + '-' + kind + '.glb' + search), shapeBytes(name)]);
  const part = { name, model, tex: { color: DOT, normal: DOT } };
  const out = assemble(new Uint8Array(raw), { rig: 'R6', top: kind === 'shirt' ? part : null, bottom: kind === 'pants' ? part : null });
  const glb = await loadBytes(out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength));
  let cloth; const body = [];
  // the painted shirt is tucked in, so it never shows through a waistband when a leg moves
  if (kind === 'pants') glb.scene.traverse(m => { if (!m.isMesh || !/^Body_Torso/.test(m.name)) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.min(1, Math.max(0, (-.42 - p.getY(i)) / .12)); p.setX(i, p.getX(i) * (1 - .1 * k)); p.setZ(i, p.getZ(i) * (1 - .16 * k)); } p.needsUpdate = true; });
  // the top of the arm is a little slimmer inside a sleeve, so it never pokes through one when the arm swings
  const m0 = recipe(name); if (kind === 'shirt') { const slim = m0 ? (['none', 'cap'].includes(m0.sleeve) ? 0 : ['short', 'puff'].includes(m0.sleeve) ? .07 : .2) : /^(TShirt|Polo)/.test(name) ? .07 : .24; glb.scene.traverse(m => { const s = m.isMesh && /^Body_(Right|Left)Arm/.exec(m.name); if (!s) return; const p = m.geometry.attributes.position, x = s[1] === 'Right' ? 1.5 : -1.5; for (let i = 0; i < p.count; i++) if (p.getY(i) > .9) { p.setX(i, x + (p.getX(i) - x) * (1 - slim)); p.setZ(i, p.getZ(i) * (1 - slim)); } p.needsUpdate = true; }); }
  const sort = () => { body.length = 0; glb.scene.traverse(m => { if (!m.isMesh) return; if (m.name.startsWith('Outfit_')) cloth = m; else body.push(m); }); }; sort();
  // a dress or a long coat goes over plain dark tights, not over somebody's jeans
  if (kind === 'shirt' && m0 && ((m0.skirt || 'none') !== 'none' || m0.chest === 'plate')) for (const m of body) if (/^Body_(Right|Left)Leg/.test(m.name)) { m.material = m.material.clone(); m.material.map = m.material.normalMap = m.material.roughnessMap = m.material.metalnessMap = null; m.material.color.set('#3a3640'); m.material.roughness = .9; m.material.metalness = 0; }
  if (kind === 'shirt' && m0 && ((m0.skirt || 'none') !== 'none' || m0.chest === 'plate')) shoes(glb.scene);
  // hair goes under a hood that is up
  if (m0?.collar === 'hoodup') for (const m of body) if (/^Body_Head/.test(m.name)) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const r = Math.hypot(x, z), k = r > .64 ? (.64 + Math.min(.03, (r - .64) * .1)) / r : 1; if (y > 2.1) y = 2.1 + Math.min(.06, (y - 2.1) * .12); if (y < 1.14 && r > .6) y = 1.14; p.setXYZ(i, x * k, y, z * k); } p.needsUpdate = true; m.geometry.computeVertexNormals(); }
  let box = null; if (m0) { const g = await shape(name); box = [[9, 9, 9], [-9, -9, -9]]; for (let i = 0; i < g.p.length; i++) { box[0][i % 3] = Math.min(box[0][i % 3], g.p[i]); box[1][i % 3] = Math.max(box[1][i % 3], g.p[i]); } }
  sort(); return { glb, cloth, body, box };
}

/* ---------- small pictures of a garment by itself ---------- */
let booth, stands = new Map();
// Two blocky legs side by side look like one box, so trousers stand with their legs a little apart. Pictures only, never the files.
export const APART = { out: .13, step: .2 };
function stride(d, bones) {
  const side = bones.map(b => /Leg|Foot/.test(b) ? (/^Left/.test(b) ? 1 : -1) : 0), v = new T.Vector3(), q = {}; d.p = d.p.slice(); d.n = d.n.slice();
  for (const k of [1, -1]) q[k] = new T.Quaternion().setFromEuler(new T.Euler(k * -APART.step, 0, k * APART.out));
  for (let i = 0; i < d.p.length / 3; i++) for (const [a, hip] of [[d.p, 1], [d.n, 0]]) {
    const o = [0, 0, 0]; for (let h = 0; h < 4; h++) { const w = d.weights[i * 4 + h], s = side[d.joints[i * 4 + h]]; if (!w) continue; v.fromArray(a, i * 3); if (s) { v.x -= .5 * s * hip; v.y += hip; v.applyQuaternion(q[s]); v.x += .5 * s * hip; v.y -= hip; } o[0] += v.x * w; o[1] += v.y * w; o[2] += v.z * w; }
    a.set(o, i * 3);
  }
}
async function stand(name) {
  name = cutOf(name); if (stands.has(name)) return stands.get(name); if (stands.size > 60) { const k = stands.keys().next().value; stands.get(k).mesh.geometry.dispose(); stands.delete(k); }
  const legs = recipe(name);
  let d, bones; if (legs) { const c = await shape(name, backs[0]); d = { ...c }; bones = c.bones; } else { const m = new Model(await shapeBytes(name)); d = m.geometry(0); bones = m.j.skins[0].joints.map(i => m.j.nodes[i].name); } if (stands.has(name)) return stands.get(name); const g = new T.BufferGeometry();
  if (legs ? legs.kind === 'bottom' && legs.leg !== 'skirt' : /Pants|Jeans|Chinos|Joggers|Shorts/.test(name)) stride(d, bones);
  g.setAttribute('position', new T.Float32BufferAttribute(d.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(d.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(d.uv, 2)); g.setIndex(new T.Uint32BufferAttribute(d.idx, 1)); g.computeBoundingBox();
  const mesh = new T.Mesh(g, new T.MeshStandardMaterial()), box = g.boundingBox, s = box.getSize(new T.Vector3()), c = box.getCenter(new T.Vector3());
  mesh.rotation.y = Math.PI; mesh.position.set(c.x, 0, c.z);
  const it = { mesh, view: { yaw: -21, pitch: 10, height: Math.max(s.x * 1.12, s.y * 1.2, legs?.kind === 'top' ? 2.8 : 0), centre: c.y, ground: false } }; stands.set(name, it); return it;
}
export async function picture(name, set, ps1, px = 240, back) {
  booth ??= sceneKit(canvas(px), { shadow: false, exporting: true }); booth.size(px, px);
  const { mesh, view } = await stand(name); dress(mesh.material, set, ps1);
  booth.turn.add(mesh); booth.frame({ ...view, yaw: back ? 159 : view.yaw }); booth.render();
  const out = canvas(px); out.getContext('2d').drawImage(booth.renderer.domElement, 0, 0); booth.turn.remove(mesh); return out;
}

/* ---------- the files ---------- */
const upright = t => { for (let i = 3; i < t.length; i += 4) t[i] *= -1; return t; };   // glTF wants green as up
const LIMBS = { Torso: [0, 0, 0], 'Right Arm': [1.5, 0, 0], 'Left Arm': [-1.5, 0, 0], 'Right Leg': [.5, -2, 0], 'Left Leg': [-.5, -2, 0] };
const limbOf = bone => /Head|Torso/.test(bone) ? 'Torso' : (/^Right/.test(bone) ? 'Right ' : 'Left ') + (/Arm|Hand/.test(bone) ? 'Arm' : 'Leg');
async function open(name) {
  const m = new Model(await shapeBytes(name)), j = m.j, d = m.geometry(0), bones = j.skins[0].joints.map(i => j.nodes[i].name);
  d.p = d.p.slice(); d.n = d.n.slice(); for (let i = 0; i < d.p.length; i += 3) for (const a of [d.p, d.n]) { a[i] *= -1; a[i + 2] *= -1; }   // Roblox faces -Z
  for (const k of ['images', 'textures', 'materials', 'samplers']) j[k] = [];
  j.asset = { version: '2.0', generator: 'Grug Digital', extras: { units: '1 unit = 1 stud. Y up, front -Z.' } };
  return { m, j, d, bones };
}
// R6: the garment in rigid pieces, one for each limb it covers. A triangle on a joint goes with both, so no gap opens when the arm moves.
export async function rigid(name, title, tex) {
  const { m, j, d, bones } = await open(name), r0 = recipe(name), stiff = r0 && (r0.kind === 'top' || r0.leg === 'skirt'), limbs = bones.map(limbOf).map(l => stiff && /Leg/.test(l) ? 'Torso' : l),
    /* a skirt stays in one piece */ names = [...new Set(limbs)], tris = {}, parts = [];
  const share = (v, limb) => { let s = 0; for (let h = 0; h < 4; h++) if (limbs[d.joints[v * 4 + h]] === limb) s += d.weights[v * 4 + h]; return s; };
  for (let t = 0; t < d.idx.length; t += 3) {
    const f = [d.idx[t], d.idx[t + 1], d.idx[t + 2]], w = names.map(n => (share(f[0], n) + share(f[1], n) + share(f[2], n)) / 3), top = Math.max(...w);
    names.forEach((n, i) => { if (w[i] === top || w[i] > .42) (tris[n] ??= []).push(...f); });
  }
  j.nodes = []; j.meshes = []; delete j.skins; delete j.animations; j.scene = 0; j.scenes = [{ name: title, nodes: [] }];
  const mat = m.material(title, tex);
  for (const limb of Object.keys(LIMBS)) {
    const list = tris[limb]; if (!list || list.length < 60) continue;
    const at = new Map(), idx = list.map(v => { if (!at.has(v)) at.set(v, at.size); return at.get(v); }), old = [...at.keys()], c = LIMBS[limb], pick = (a, n) => Float32Array.from(old.flatMap(v => [...a.subarray(v * n, v * n + n)]));
    const g = { p: pick(d.p, 3), n: pick(d.n, 3), uv: pick(d.uv, 2), idx: new Uint16Array(idx), mat }; if (tex.normal) g.tangent = upright(tangents(g));
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < g.p.length; i++) { g.p[i] -= c[i % 3]; lo[i % 3] = Math.min(lo[i % 3], g.p[i]); hi[i % 3] = Math.max(hi[i % 3], g.p[i]); }
    const label = title.replace(/\W/g, '') + '_' + limb.replace(' ', ''), mesh = j.meshes.push({ name: label, primitives: [] }) - 1; m.writeGeometry(mesh, g);
    j.scenes[0].nodes.push(j.nodes.push({ name: label, mesh, translation: c }) - 1);
    parts.push({ label, limb, size: hi.map((v, i) => v - lo[i]), at: hi.map((v, i) => (v + lo[i]) / 2), triangles: idx.length / 3 });
  }
  return { bytes: m.finish(), parts };
}
// R15: one mesh that bends, on the fifteen R15 bones.
export async function skinned(name, title, tex) {
  const { m, j, d, bones } = await open(name), was = j.skins[0].joints.map(i => j.nodes[i]), index = new Map(j.skins[0].joints.map((n, i) => [n, i])), up = {}, world = [];
  was.forEach((n, i) => (n.children || []).forEach(c => { up[index.get(c)] = i; }));
  const nodes = was.map(n => ({ name: n.name, translation: [-n.translation[0], n.translation[1], -n.translation[2]], ...(n.children ? { children: n.children.map(c => index.get(c)) } : {}) }));
  nodes.forEach((n, i) => { world[i] = n.translation.map((v, a) => v + (up[i] == null ? 0 : world[up[i]][a])); });
  j.nodes = nodes; j.meshes = []; j.skins = []; delete j.animations; j.scene = 0; j.scenes = [{ name: title, nodes: [0] }];
  const inv = new Float32Array(bones.length * 16); world.forEach((w, i) => inv.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -w[0], -w[1], -w[2], 1], i * 16));
  j.skins = [{ name: 'R15', joints: bones.map((_, i) => i), skeleton: 0, inverseBindMatrices: m.attr(inv, 'MAT4', false, null) }];
  d.joints = Uint8Array.from(d.joints); d.weights = Float32Array.from(d.weights); d.uv = Float32Array.from(d.uv); d.mat = m.material(title, tex); if (tex.normal) d.tangent = upright(tangents(d));
  m.bindMesh(title.replace(/\W/g, ''), d); return m.finish();
}
export async function textures(set, ps1) {
  if (ps1) { const big = canvas(1024), x = big.getContext('2d'), s = retro(set, 128); x.imageSmoothingEnabled = false; x.drawImage(s, 0, 0, 1024, 1024); return { color: await png(big) }; }
  const [color, normal, orm] = await Promise.all([set.color, set.normal, set.orm].map(png)); return { color, normal, orm };
}
async function channel(c, at) { const o = canvas(c.width, c.height), x = o.getContext('2d'), im = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = d[i + at]; x.putImageData(im, 0, 0); return png(o); }
const num = v => +v.toFixed(3), vec = v => 'Vector3.new(' + v.map(num).join(', ') + ')';
export const script = (title, parts) => `-- ${title}, made at grugdigital.com
-- In Roblox Studio: select the imported ${title} and an R6 character (hold Ctrl for the second one), paste this into the Command Bar and press Enter.
local PARTS = {
${parts.map(p => `	{ name = "${p.label}", limb = "${p.limb}", size = ${vec(p.size)}, at = ${vec(p.at)} },`).join('\n')}
}
local character, clothes
for _, picked in ipairs(game:GetService("Selection"):Get()) do
	local model = picked:IsA("Model") and picked or picked:FindFirstAncestorWhichIsA("Model") or picked
	if model:FindFirstChildWhichIsA("Humanoid") then character = model else clothes = model end
end
assert(character and clothes, "Select the clothes and an R6 character first")
local function find(name)
	if clothes.Name == name and clothes:IsA("BasePart") then return clothes end
	for _, d in ipairs(clothes:GetDescendants()) do
		if d:IsA("BasePart") and (d.Name == name or d.Name == name .. "_Geo" or (d.Parent and d.Parent.Name == name)) then return d end
	end
end
local worn = Instance.new("Model")
worn.Name = "${title}"
for _, p in ipairs(PARTS) do
	local part, limb = find(p.name), character:FindFirstChild(p.limb)
	assert(part, "Couldn't find " .. p.name)
	assert(limb, "Couldn't find " .. p.limb .. ". This needs an R6 character")
	part.Name = p.name
	part.Anchored, part.CanCollide, part.CanTouch, part.CanQuery, part.Massless = false, false, false, false, true
	part.Size = p.size
	part.CFrame = limb.CFrame * CFrame.new(p.at)
	local weld = Instance.new("WeldConstraint")
	weld.Part0, weld.Part1, weld.Parent = limb, part, part
	part.Parent = worn
end
worn.Parent = character
print("${title} is on " .. character.Name)
`;
const readme = (title, parts, ps1) => `${title}
Made at grugdigital.com

ON AN R6 CHARACTER IN ROBLOX STUDIO
1. Open the 3D Importer and pick R6/${title}.glb. Set Scale Unit to Studs.
2. Put an R6 character in the place.
3. Select both (hold Ctrl for the second one).
4. Open R6/Put it on.lua, copy all of it, paste it into the Command Bar and press Enter.

Each piece is welded to its own limb (${parts.map(p => p.limb).join(', ')}), so it moves with the character.

OTHER FILES
R15/${title}.glb   one mesh on the fifteen R15 bones, for Blender, Unity, Godot and Unreal
Textures/          the pictures by themselves${ps1 ? '' : ', ready for a SurfaceAppearance'}

GOOD TO KNOW
1 unit is 1 stud. Y is up and the front faces -Z.
It is made for blocky characters.
For R15 characters that wear layered clothing, use the UGC file from the same Download box instead.
The steps in Roblox Studio are new, so try them in a private place first.
`;
export async function pack(name, title, set, ps1) {
  const tex = await textures(set, ps1), [r6, r15] = await Promise.all([rigid(name, title, tex), skinned(name, title, tex)]);
  const maps = ps1 ? { 'Color.png': tex.color } : { 'Color.png': tex.color, 'Normal.png': tex.normal, 'Roughness.png': await channel(set.orm, 1), 'Metalness.png': await channel(set.orm, 2) };
  const files = { ['R6/' + title + '.glb']: r6.bytes, 'R6/Put it on.lua': strToU8(script(title, r6.parts)), ['R15/' + title + '.glb']: r15, 'README.txt': strToU8(readme(title, r6.parts, ps1).replace(/\n/g, '\r\n')) };
  for (const k in maps) files['Textures/' + k] = maps[k];
  return { blob: new Blob([zipSync(files, { level: 1, mtime: new Date(2026, 11, 31) })], { type: 'application/zip' }), parts: r6.parts };
}
export async function model(name, title, set, ps1) { return new Blob([await skinned(name, title, await textures(set, ps1))], { type: 'model/gltf-binary' }); }

/* ---------- the Roblox UGC file: layered clothing with both cages ---------- */
// Roblox's cage is Roblox's. The visitor gives us the mannequin file once and it stays in this browser.
const shelf = () => new Promise((ok, no) => { const r = indexedDB.open('grug-wear', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const store = async (how, f) => { const db = await shelf(); return new Promise((ok, no) => { const t = db.transaction('files', how), r = f(t.objectStore('files')); t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = () => no(t.error); }); };
let cage = null, told = null;
export async function haveCage() { if (cage) return true; try { cage = await store('readonly', s => s.get('cage')) || null; } catch {} return !!cage; }
export async function addCage(file) { const { readFile } = await import('./cage.js' + search); cage = await readFile(await file.arrayBuffer()); told = null; try { await store('readwrite', s => s.put(cage, 'cage')); } catch {} }
export const wearAs = name => { const m = recipe(name); if (!m) return Kit3D.garment(name).kind === 'top' ? (/Jacket|Blazer/.test(name) ? 'Jacket' : /Hoodie|Sweater/.test(name) ? 'Sweater' : name === 'TShirt' ? 'T-Shirt' : 'Shirt') : /Skirt/.test(name) ? 'Dress Skirt' : /Shorts/.test(name) ? 'Shorts' : 'Pants'; const f = fill(m); return f.kind === 'bottom' ? (f.leg === 'skirt' ? 'Dress Skirt' : f.long < .45 ? 'Shorts' : 'Pants') : !['none', 'lames'].includes(f.skirt) && f.mat !== 'chainmail' ? 'Dress Skirt' : f.front === 'open' || f.front === 'double' || f.chest !== 'plain' || f.long > .75 || ['lapel', 'shawl'].includes(f.collar) || ['metal', 'chainmail', 'scales'].includes(f.mat) ? 'Jacket' : f.collar === 'hood' || f.collar === 'hoodup' || f.mat === 'knit' ? 'Sweater' : f.sleeve === 'short' || f.sleeve === 'none' || f.sleeve === 'cap' ? 'T-Shirt' : 'Shirt'; };
export async function ugc(name, title, set, ps1) {
  if (!await haveCage()) throw Error('No cage'); const g = name.startsWith('Made:') ? await shape(name) : null, m = new Model(g ? await shapeBytes(name) : new Uint8Array(await get(ENG + 'garments/' + name + '.glb'))), d = m.geometry(0), bones = m.j.skins[0].joints.map(i => m.j.nodes[i].name), tex = await textures(set, ps1), id = title.replace(/\W/g, '');
  const w = fitter; w.open(); const r = await w.ask({ fit: true, cage: told === w.w ? null : cage, name: id, bones, tex, g: { p: Float32Array.from(d.p), n: Float32Array.from(d.n), uv: Float32Array.from(d.uv), idx: Uint16Array.from(d.idx), joints: Uint8Array.from(d.joints), weights: Float32Array.from(d.weights), lining: g?.lining, skirt: g ? g.skirt : name === 'Skirt' } }, 240000); told = w.w; return { blob: new Blob([r.bytes], { type: 'model/gltf-binary' }), test: r.test, as: wearAs(name), id };
}
