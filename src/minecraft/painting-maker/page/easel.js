// Makes the ready-made pictures: landscapes, places, portraits and still lifes, a new one for every seed. It runs in a small page of its own (easel.html, in a frame nobody sees), so that
// what a kind needs is only loaded once somebody asks for that kind, and all of it goes again with the frame.
//   land      the skin converter's landscapes (../../terrain/): the asset studio's terrain, trees and skies. A second or two
//   place, face, thing   the asset studio itself (/asset-studio/studio.js), asked to make a room, a person or a thing. Only its addresses are used, nothing in that folder is changed
/* asks: { id, kind, seed, w, h, of }   of: which one of the kind, or nothing for any
   answers: { id, step: 0 to 1 } ... { id, blob, name, of }   or { id, err } */
import { Rng } from '../../shield-maker/gen/rng.js'; import { ramp } from '../../shield-maker/gen/colors.js'; import { PLACES, FACES, THINGS, SETS, LANDS } from './subjects.js';
import { Scene, camera } from '../../terrain/scene.js'; import { byId } from '../../terrain/worlds.js'; import { fresh } from '../../terrain/fresh.js';
const { min, max, sin, cos, tan, atan, PI, abs, round, hypot } = Math, RAD = PI / 180, canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), wait = ms => new Promise(ok => setTimeout(ok, ms));
const phone = matchMedia('(pointer: coarse)').matches;

/* ---- landscapes ---- */
const LAND = '/skins/terrain/'; let L = null, W = null, jobs = 0; const asked = new Map(), ahead = new Map();
function worker(q) { if (!W) { W = new Worker(LAND + 'worker.js'); W.onmessage = ({ data: d }) => { const f = asked.get(d.id); asked.delete(d.id); if (f) d.err ? f.no(new Error(d.err)) : f.ok(d.d); }; W.onerror = () => { for (const f of asked.values()) f.no(new Error('land')); asked.clear(); W = null; }; } return new Promise((ok, no) => { asked.set(++jobs, { ok, no }); W.postMessage({ id: jobs, ...q }); }); }
async function land({ seed, w, h, of, own }, step) {
  const r = new Rng('land|' + seed), id = byId[of] ? of : r.pick(LANDS), sky = r.weighted([[byId[id].sky, 5], ['day', 2], ['sunset', 2.5], ['night', id === 'lava' ? 0 : 1]]), n = r.int(1, 1e6); step(.1);
  if (!L) { const c = canvas(8, 8), g = c.getContext('webgl2', { antialias: true, alpha: false, depth: true, preserveDrawingBuffer: true }); if (!g) throw new Error('no 3D'); L = { c, g, S: new Scene(g, { shadows: phone ? 2048 : 4096 }) }; }
  const { c, g, S } = L, tick = () => wait(0), d = await worker({ world: id, seed: n, own: own && await own, kit: LAND + 'kits/' + id + '.kit', sky: LAND + 'skies/' + sky + '.webp', grass: phone ? .55 : 1, reach: phone ? 55 : 75 }); step(.6);
  await S.warm(tick); S.skies[sky] ||= S.img(d.sky, { wide: 1 }); const N = await S.load(d, d.W, tick); N.sky = sky; step(.9);
  // from a little over head height, on the edge of the clearing, the way each place was composed for, then a step to one side
  const a = w / h, az = r.range(-26, 26) * RAD, far = r.range(1, 5), at = [sin(az) * far, 0, cos(az) * far], ring = min(18, round(hypot(at[0], at[2]))), k = ((round(az / (2 * PI) * 48) % 48) + 48) % 48, y = N.y[ring * 48 + k] + r.range(1.5, 3.4), sy = 1 / tan((a > 1.4 ? 38 : a < .8 ? 62 : 50) * RAD / 2);
  c.width = w; c.height = h; S.who = 0; S.time = r.range(0, 900); const shot = () => S.paint(N, w, h, camera({ e: [at[0], y, at[2]], yaw: az + r.range(-9, 9) * RAD, pitch: r.range(2, 9) * RAD, s: [sy / a, sy, 0, 0] })); shot();
  const o = canvas(w, h); o.getContext('2d').drawImage(c, 0, 0); S.free(N); g.flush(); return { o, name: byId[id].name || NAMES[id], of: id };
}
const NAMES = { forest: 'Forest', valley: 'Valley', cliffs: 'Cliffs', peaks: 'Peaks', autumn: 'Autumn', mesas: 'Mesas', lava: 'Lava field', moonwood: 'Moonwood', crystals: 'Crystal hollow' };

/* ---- the asset studio ---- */
let A = null;
function studio() {
  return A ||= (async () => {
    await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/asset-studio/studio.js'; s.onload = ok; s.onerror = () => no(new Error('studio')); document.head.append(s); });
    const box = document.getElementById('studio'), a = window.GrugStudio.mount(box, { base: new URL('/asset-studio/', location.href).href }); a.enter = a.prepare = () => { };   // its front page stays shut: no pictures are loaded for it
    for (let i = 0; i < 400 && !(a.S && a.draw); i++) await wait(50); if (!a.S || !a.draw) throw new Error('no 3D'); return a;
  })();
}
/* f() with somebody else holding the brush: before(scene, camera) is called ahead of every picture the studio takes. It may move the camera and hide things */
async function brush(a, before, f) { const R = a.draw.r, own = Object.hasOwn(R, 'render'), was = R.render; R.render = function (s, c) { before?.(s, c, R); return was.call(this, s, c); }; try { return await f(); } finally { if (own) R.render = was; else delete R.render; } }
const boxOf = (s, only) => { const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; s.traverse(m => { if (!m.geometry || !only(m)) return; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; [b.min.x, b.min.y, b.min.z].forEach((v, i) => { lo[i] = min(lo[i], v); }); [b.max.x, b.max.y, b.max.z].forEach((v, i) => { hi[i] = max(hi[i], v); }); }); return { lo, hi }; };

/* a room, from inside, as somebody with a camera would see it. Now and then the whole room, as a little stage */
async function place({ seed, w, h, of, eye, stage }, step) {
  const a = await studio(); step(.1); const r = new Rng('place|' + seed), id = PLACES[of] ? of : r.pick(Object.keys(PLACES)), e = { k: id, seed: 's' + r.int(1, 1e6) }, o = canvas(w, h), all = stage ?? r.chance(.16); let room = null, mine = null, t = .1; const tick = setInterval(() => step(t = min(.9, t + (.92 - t) * .04)), 400);
  const views = function* () { yield { yaw: undefined }; const { lo, hi } = room, H = hi[1], D = hi[2] - lo[2], X = hi[0] - lo[0], asp = w / h; if (all) { yield { zoom: 1.02 }; return; }
    /* the camera stands at the open front, so the back wall and one side wall are in the picture and never what is over or beside them */
    const y = eye || r.range(1.35, 1.75), z = hi[2] + r.range(.9, 1.9), far = z - lo[2], up = atan((H * .985 - y) / far), down = r.range(24, 32) * RAD; let fov = up + down, wide = 2 * atan(tan(fov / 2) * asp); const most = 2 * atan(X * .49 / far); if (wide > most) { wide = most; fov = 2 * atan(tan(wide / 2) / asp); }
    /* on a wide canvas the middle of the wall, on others from its top down to the floor */ const high = 2 * far * tan(fov / 2), pitch = atan((min(H * .985 - high / 2, high < 2.6 ? r.range(1, 1.3) : 9) - y) / far), half = far * tan(fov / 2) * asp, x = r.range(-1, 1) * max(0, X / 2 - half) * .95, turn = r.range(-1, 1) * max(0, X / 2 - half - abs(x)) * .5; mine = { from: [x, y, z], at: [x + turn, y + tan(pitch) * far, lo[2]], fov: fov / RAD }; yield { yaw: 0, pitch: 4 }; };   // the studio looks at a room from outside, so the camera is moved at the last moment
  try { await brush(a, (s, c) => { if (mine) { c.fov = mine.fov; c.aspect = w / h; c.near = .05; c.far = 60; c.position.set(...mine.from); c.lookAt(...mine.at); c.updateProjectionMatrix(); c.updateMatrixWorld(); } room ||= boxOf(s, m => m.parent === s && !m.renderOrder && !m.position.x && !m.position.y && !m.position.z); }, () => window.GrugStudio.sceneView(a, e, { all: views() }, o, w, h)); } finally { clearInterval(tick); }
  return { o: bright(o), name: PLACES[id], of: id };
}
/* somebody, from the chest up on a square canvas, whole on a tall one, with a place or a landscape behind */
async function face({ seed, w, h, of, back }, step) {
  const a = await studio(), r = new Rng('face|' + seed), who = FACES[of] ? of : r.pick(Object.keys(FACES)), [k, name] = FACES[who], tall = h / w, H = tall > 1.6 ? 1.12 : tall > 1.2 ? .86 : tall < .8 ? .72 : .64, bg = back || r.weighted([['place', 5], ['land', 3], ['wall', 2]]);
  const B = bg === 'wall' ? { o: wall(w, h, r) } : bg === 'land' ? await land({ seed: 'b' + seed, w, h }, v => step(v * .5)) : await place({ seed: 'b' + seed, w, h, eye: 1.5, stage: false }, v => step(v * .8));
  const yaw = r.range(-32, 32) * RAD, side = tall < .8 ? r.sign() * r.range(.12, .2) : r.range(-.03, .03), e = { k, seed: who, p: { yaw: 0, real: true, move: r.pick(['idle', 'Idle', 'talk', 'wave', 'look']), when: r.range(0, 2) } };
  const cut = (s, c, R) => { R.setClearAlpha(0); let head = null; s.traverse(m => { if (m.isBone && /head$/i.test(m.name) && !head) head = m; if (m.isMesh && !m.isSkinnedMesh && m.parent === s) m.visible = false; }); if (!head) return; s.updateMatrixWorld(true); const m = head.matrixWorld.elements, y = m[13] + .1, fov = 20, d = H / 2 / tan(fov / 2 * RAD), my = y + .17 - H * .5 + (tall > 1.2 ? .02 : 0); c.fov = fov; c.aspect = w / h; c.near = .05; c.far = 50; const off = side * H * w / h; c.position.set(m[12] + sin(yaw) * d - cos(yaw) * off, my + .04, m[14] + cos(yaw) * d + sin(yaw) * off); c.lookAt(m[12] - cos(yaw) * off, my, m[14] + sin(yaw) * off); c.updateProjectionMatrix(); c.updateMatrixWorld(); };
  const alpha = a.draw.r.getClearAlpha(); try { await brush(a, cut, () => window.GrugStudio.scenePicture(a, e, { size: [w, h] })); } finally { a.draw.r.setClearAlpha(alpha); } step(.95);
  const o = canvas(w, h), g = o.getContext('2d'); soft(g, B.o, w, h, bg === 'wall' ? 1 : w / 260); shade(g, w, h, .3); g.drawImage(e.pic, 0, 0, w, h); return { o, name, of: who };
}
// out of focus, without the filter that not every browser has: made small and big again, twice
function soft(g, c, w, h, k) { g.imageSmoothingQuality = 'high'; if (k <= 1) return g.drawImage(c, 0, 0, w, h); let s = c; for (const q of [k, k * .7]) { const t = canvas(max(8, round(w / q)), max(8, round(h / q))), x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, t.width, t.height); s = t; } g.drawImage(s, 0, 0, w, h); }
function shade(g, w, h, k) { const v = g.createRadialGradient(w * .46, h * .4, min(w, h) * .2, w / 2, h / 2, hypot(w, h) * .56); v.addColorStop(0, 'rgba(20,12,24,0)'); v.addColorStop(1, `rgba(20,12,24,${k})`); g.fillStyle = v; g.fillRect(0, 0, w, h); }
/* a room in poor light is a dull painting: brighter, up to a good middle */
function bright(o, to = 138) { const t = canvas(24, 24), g = t.getContext('2d', { willReadFrequently: true }); g.drawImage(o, 0, 0, 24, 24); const p = g.getImageData(0, 0, 24, 24).data; let m = 0; for (let i = 0; i < p.length; i += 4) m += (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) / 576; const k = min(1.7, to / max(1, m)) - 1; if (k < .04) return o; const x = o.getContext('2d'); x.save(); x.globalCompositeOperation = 'color-dodge'; const v = round(255 * (1 - 1 / (1 + k * .75))); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, 0, o.width, o.height); x.restore(); return o; }
const css = (c, k = 1) => `rgb(${c.map(v => round(min(255, v * k)))})`;
/* a painter's plain backdrop: one color, brushed, lighter where the light falls */
const WALLS = ['walnut', 'forest', 'navy', 'crimson', 'plum', 'slate', 'olive', 'charcoal', 'teal', 'oxblood', 'bronze', 'sky'];
function wall(w, h, r, id = r.pick(WALLS)) { const o = canvas(w, h), g = o.getContext('2d'), C = ramp(id).C, v = g.createRadialGradient(w * r.range(.25, .45), h * .3, 0, w * .5, h * .5, hypot(w, h) * .62); v.addColorStop(0, css(C[6])); v.addColorStop(.5, css(C[4])); v.addColorStop(1, css(C[2])); g.fillStyle = v; g.fillRect(0, 0, w, h); const u = min(w, h) / 100; for (let i = 0; i < 260; i++) { g.globalAlpha = r.range(.03, .1); g.strokeStyle = css(C[r.int(2, 6)]); g.lineWidth = u * r.range(1.5, 5); g.lineCap = 'round'; const x = r.range(0, w), y = r.range(0, h), a = r.range(-.9, .1), l = u * r.range(6, 18); g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(a) * l, y + sin(a) * l); g.stroke(); } g.globalAlpha = 1; return o; }
/* a table in front of it: boards that run away from us, or a cloth */
function table(g, w, h, y, r) {
  const cloth = r.chance(.35), id = cloth ? r.pick(['white', 'cream', 'crimson', 'navy', 'forest', 'sky', 'mint']) : r.pick(['oak', 'walnut', 'cherry', 'birch', 'ebony']), C = ramp(id).C, D = h - y, edge = y + D * .78; g.fillStyle = css(C[4]); g.fillRect(0, y, w, edge - y);
  const vx = w * .5, vy = y - D * 1.5, n = r.int(5, 8); if (!cloth) for (let i = -1; i <= n; i++) { const X = q => vx + (q - vx), a = w * (i / n) * 1.9 - w * .45, b = w * ((i + 1) / n) * 1.9 - w * .45, at = (x, yy) => vx + (x - vx) * (yy - vy) / (edge - vy); g.fillStyle = css(C[r.pick([3, 4, 4, 5])], r.range(.94, 1.06)); g.beginPath(); g.moveTo(at(a, y), y); g.lineTo(at(b, y), y); g.lineTo(at(b, edge), edge); g.lineTo(at(a, edge), edge); g.fill(); g.strokeStyle = css(C[1]); g.globalAlpha = .55; g.lineWidth = max(1, w / 260); g.beginPath(); g.moveTo(at(a, y), y); g.lineTo(at(a, edge), edge); g.stroke(); g.globalAlpha = .16; for (let j = 0; j < 7; j++) { const q = r.range(a, b); g.strokeStyle = css(C[r.pick([1, 2, 7])]); g.beginPath(); g.moveTo(at(q, y), y); g.lineTo(at(q + r.range(-6, 6), edge), edge); g.stroke(); } g.globalAlpha = 1; void X; }
  const v = g.createLinearGradient(0, y, 0, edge); v.addColorStop(0, 'rgba(18,8,20,.45)'); v.addColorStop(.35, 'rgba(18,8,20,.05)'); v.addColorStop(1, 'rgba(255,240,210,.1)'); g.fillStyle = v; g.fillRect(0, y, w, edge - y);
  g.fillStyle = css(C[cloth ? 5 : 6]); g.fillRect(0, edge, w, max(1, D * .035)); const f = g.createLinearGradient(0, edge, 0, h); f.addColorStop(0, css(C[3])); f.addColorStop(1, css(C[1])); g.fillStyle = f; g.fillRect(0, edge + D * .035, w, h); if (cloth) { g.globalAlpha = .35; for (let i = 0; i < 12; i++) { const x = r.range(0, w), q = r.range(.02, .05) * w, m = g.createLinearGradient(x - q, 0, x + q, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(.5, css(C[r.pick([1, 6])])); m.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(x - q, edge + D * .035, q * 2, h); } g.globalAlpha = 1; }
}
/* one thing on a table, or a few that belong together, at their true sizes next to each other */
async function thing({ seed, w, h, of }, step) {
  const a = await studio(), r = new Rng('thing|' + seed), set = SETS[of] || (THINGS[of] ? null : r.chance(.4) ? SETS[of = r.pick(Object.keys(SETS))] : null); if (!set && !THINGS[of]) of = r.pick(Object.keys(THINGS)); const list = set ? [...set[1]] : [of], got = [], N = 900; let called = ''; step(.08);
  await Promise.all(list.map(async (k, i) => {
    const e = { k, seed: 't' + r.fork(k + i).int(1, 1e6) }; e.p = await a.work(e, 'roll', { q: { locks: a.S.locks({ k: a.S.by[k], rules: [] }, e.seed) } }).done; if (!set && /\{~name/.test(a.S.by[k].title)) try { called = String((await a.work(e, 'adapt').done)['~name'] || ''); } catch { } const m = await a.work(e, 'make', { q: { quick: true } }).done, g = a.draw.load(m), c = canvas(N, N), q = r.fork('turn' + i);
    a.draw.shot(g, c, N, N, { yaw: q.range(-22, 34), pitch: 13 - g.el, zoom: 1.35 }); let y0 = 9e9, y1 = -9e9; for (const p of g.points) { y0 = min(y0, p.y); y1 = max(y1, p.y); } a.draw.drop(g);
    const px = c.getContext('2d').getImageData(0, 0, N, N).data; let t = N, b = 0, l = N, z = 0; for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 2) if (px[(y * N + x) * 4 + 3] > 235) { t = min(t, y); b = max(b, y); l = min(l, x); z = max(z, x); } got[i] = { c, t, b, l, r: z, high: max(.01, y1 - y0), scale: max(.01, y1 - y0) / max(1, b - t) }; step(.1 + .8 * got.filter(Boolean).length / list.length);
  }));
  const o = canvas(w, h), g = o.getContext('2d'), base = h * (w > h * 1.4 ? .8 : .76), line = h * (w > h * 1.4 ? .6 : .62); g.imageSmoothingQuality = 'high'; g.drawImage(wall(w, h, r), 0, 0); table(g, w, h, line, r);
  // things of very different sizes are brought a little closer to each other, so that the small one can still be seen
  const top = max(...got.map(q => (q.b - q.t) * q.scale)), sizes = got.map(q => { const m = (q.b - q.t) * q.scale; return m * Math.pow(top / m, .45); }), wide = got.map((q, i) => (q.r - q.l) / (q.b - q.t) * sizes[i]), total = wide.reduce((x, y) => x + y, 0) * (set ? .84 : 1), k = min(h * (set ? .64 : .7) / max(...sizes), w * (set ? .94 : .84) / total);
  let x = w / 2 - total * k / 2; const at = got.map((q, i) => { const W = wide[i] * k, p = { q, H: sizes[i] * k, x, y: base + (set ? r.range(-.035, .055) * h : 0) }; x += W * (set ? .84 : 1); return p; }); at.sort((p, q) => p.y - q.y); for (const { q, H, x, y } of at) { const f = H / (q.b - q.t); g.drawImage(q.c, x - q.l * f, y - q.b * f, N * f, N * f); }
  shade(g, w, h, .22); return { o, name: set ? set[0] : called ? called[0].toUpperCase() + called.slice(1) : THINGS[of], of };
}
/* ---- asks ---- */
const MAKE = { land, place, face, thing }; let line = Promise.resolve();
export function make(q, step = () => { }) { const go = async () => { const f = MAKE[q.kind]; if (!f) throw new Error('no such kind'); if (q.kind !== 'land') return f(q, step); const n = ahead.get(q.of || 'any'); return f({ ...q, own: n }, step); }; return line = line.then(go, go); }
void fresh;
if (window.parent !== window) { addEventListener('message', async ({ data: q, source, origin }) => { if (source !== parent || origin !== location.origin || !q || !MAKE[q.kind]) return; const say = m => parent.postMessage({ easel: 1, id: q.id, ...m }, location.origin); try { const { o, name, of } = await make({ ...q, w: min(1024, q.w | 0), h: min(1024, q.h | 0) }, v => say({ step: v })); o.toBlob(b => b ? say({ blob: b, name, of }) : say({ err: 'blob' }), 'image/webp', .9); } catch (x) { say({ err: String(x?.message || x) }); } }); parent.postMessage({ easel: 1, ready: 1 }, location.origin); }
window.GrugEasel = { make };
