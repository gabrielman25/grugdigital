/* The land behind the skin converter (/skins/): one landscape in the whole window, all the way round the character, from the skin to the last screen (the owner's call, December 24, 2026; it took the
   place of a shader with fog). It is a picture of its own under everything. What stands in it (the turning skin, or the pet, sword and shield parts' player) is drawn by that part, see-through,
   on top; the land only has to look from the same eye. So whoever is showing tells it, each frame, where its camera is (see()), and the land follows: a drag turns both, and when a part changes
   it flies over from the one to the other.

   window.GrugLand, made here once the page has loaded:
     on            the land is showing. Until then, and where it can't be, the page has a still sky and ground in plain colors (index.html)
     see(f)        f() says how things are now, or null to leave it as it is: { key, view, proj: 4 x 4 as three.js has them (metres, feet at 0 0 0), box: the picture's place on the window,
                   turn: how the land is turned under that camera, who: [boxes, spots] for the shadow, stay: don't move }. Another key: the land flies there
     now()         the one who draws calls this right after each picture, so that both are of the same moment
     at()          where the land's camera is this moment, for something that has to stay in place on it
     hurry(ms)     how long the next flight takes
     roll()        another landscape
     rest(yes)     nothing of it shows: stop */
import { Scene, camera } from './scene.js'; import { byId } from './worlds.js'; import { fresh } from './fresh.js';
const D = document, H = D.documentElement, BASE = '/skins/terrain/', calm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(pointer: coarse)').matches;
const box = D.getElementById('land'), PICK = window.GRUG_LAND, TAU = Math.PI * 2, near = a => a - TAU * Math.round(a / TAU), mixed = (a, b, k) => a + (b - a) * k, soft = k => k * k * (3 - 2 * k);
const c = D.createElement('canvas'), g = c.getContext('webgl2', { antialias: true, alpha: false, depth: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false });
const cpu = (() => { try { const x = g.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch (e) { return false; } })();   // no graphics card: a smaller picture, and no wind
const frame = () => new Promise(ok => { let t = setTimeout(ok, 120); requestAnimationFrame(() => { clearTimeout(t); ok(); }); });
let S = null, L = null, W = null, jobs = 0, wait = new Map(), next = null, busy = false, resting = false, seer = null, driven = 0, painted = 0, key = null, from = null, t0 = 0, span = 800, cam = null, last = '', whoWas = '', who = 0, q = cpu ? .55 : 1, slow = 0, quick = 0, before = 0, dead = false;
/* ---- its camera: where the eye is round the middle (how far, which way, how high), which way it looks, and how the picture lies on the window ---- */
function read(o) {
  const v = o.view, p = o.proj, w = innerWidth, h = box.clientHeight || innerHeight, a = o.box.width / w, b = o.box.height / h, c = Math.cos(-o.turn), s = Math.sin(-o.turn), rot = ([x, y, z]) => [c * x + s * z, y, c * z - s * x];
  const back = rot([v[2], v[6], v[10]]), eye = rot([0, 1, 2].map(i => -(v[i * 4] * v[12] + v[i * 4 + 1] * v[13] + v[i * 4 + 2] * v[14])));
  return { r: Math.hypot(eye[0], eye[2]), az: Math.atan2(eye[0], eye[2]), y: eye[1], yaw: Math.atan2(back[0], back[2]), up: -Math.asin(Math.max(-1, Math.min(1, back[1]))), s: [p[0] * a, p[5] * b, -p[8] * a + (2 * o.box.left + o.box.width) / w - 1, -p[9] * b + 1 - (2 * o.box.top + o.box.height) / h] };
}
const blend = (A, B, k) => ({ r: mixed(A.r, B.r, k), az: A.az + near(B.az - A.az) * k, y: mixed(A.y, B.y, k), yaw: A.yaw + near(B.yaw - A.yaw) * k, up: mixed(A.up, B.up, k), s: A.s.map((v, i) => mixed(v, B.s[i], k)) });
function ground(r, az) { const Y = L.y, i = Math.min(18.99, r), k = (near(az) / TAU + 1) % 1 * 48, a = Math.floor(i), b = Math.floor(k), at = (x, y) => Y[x * 48 + y % 48], u = i - a, v = k - b; return mixed(mixed(at(a, b), at(a, b + 1), v), mixed(at(a + 1, b), at(a + 1, b + 1), v), u); }
/* ---- drawing ---- */
// how large the canvas is to be. Setting that empties it, so it only happens right before a new picture goes in (now): between the two it would be black
function size(now) { const w = innerWidth, h = box.clientHeight || innerHeight, k = Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.5) * q, X = Math.max(2, Math.round(w * k)), Y = Math.max(2, Math.round(h * k)); if (c.width === X && c.height === Y) return false; if (now) { c.width = X; c.height = Y; } return true; }
function look(t) {   // where to look from now; false: nothing has moved
  const o = seer && seer(); if (!o) return false; if (o.stay) return false; const to = read(o); if (o.key !== key) { if (cam && key !== null) { from = cam; t0 = t; } key = o.key; }
  const k = from ? Math.min(1, (t - t0) / (calm ? 1 : span)) : 1; if (k >= 1) from = null; cam = from ? blend(from, to, soft(k)) : to; if (!from) span = 800;
  const want = o.who ? 1 : 0; who = calm ? want : Math.abs(want - who) < .02 ? want : who + (want - who) * Math.min(1, (t - before) / 160); if (o.who) { const j = JSON.stringify(o.who); if (j !== whoWas) { whoWas = j; S.hero(L, ...o.who); } } S.who = who; return true;
}
/* drawn less sharply on a device that can't keep up. A picture is ready once its fence is through: with two on their way no more are asked for, so the rest of the page never waits behind them */
const fences = []; let beat = 0;   // beat: when the page last had a moment, so that its own long work isn't held against the land
function lag(n) { slow = Math.max(0, slow + n); if (slow > 24) { slow = 0; if (q > .4) { q = Math.max(.4, q * .8); } } }
function free(t) {
  while (fences.length) { const [f, at] = fences[0], done = g.clientWaitSync(f, 0, 0) !== g.TIMEOUT_EXPIRED; if (!done && t - at < 4000) break; const took = t - at; g.deleteSync(f); fences.shift(); if (took > 60 && t - beat < 60) lag(took > 200 ? 13 : took > 110 ? 5 : 1); }
  return fences.length < 2;
}
function paint(t, must) {
  if (!L || resting || dead || D.hidden) return; const moved = look(t), big = size(), id = cam && JSON.stringify([cam.r, cam.az, cam.y, cam.yaw, cam.up, cam.s].flat().map(v => +v.toFixed(5))) + who.toFixed(2) + whoWas, dt = t - before; before = t; if (!cam) return;
  const wind = !calm && q > .6 && t - painted > 40 && !(phone && slow > 4); if (!must && !big && !(moved && id !== last) && !wind) return;
  if (!must && !free(t)) return; if (big) size(true);
  if (dt < 200 && painted > t - 200) lag(dt > 27 ? 1 : -.5);
  last = id; painted = t; S.time = t / 1000 % 1000; const { r, az, y, yaw, up, s } = cam, e = [Math.sin(az) * r, Math.max(y, ground(r, az) + .3), Math.cos(az) * r]; S.paint(L, c.width, c.height, camera({ e, yaw, pitch: up, s }));
  const f = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); if (f) { fences.push([f, t]); g.flush(); }
}
function loop() { if (dead) return; requestAnimationFrame(loop); const t = performance.now(); if (fences.length) free(t); beat = t; if (t - driven > 90) paint(t); }
/* ---- making one ---- */
function made(q) { if (!W) { W = new Worker(BASE + 'worker.js'); W.onmessage = e => { const f = wait.get(e.data.id); wait.delete(e.data.id); if (f) e.data.err ? f.no(new Error(e.data.err)) : f.ok(e.data.d); }; W.onerror = e => { for (const f of wait.values()) f.no(new Error('land worker')); wait.clear(); W = null; }; } return new Promise((ok, no) => { wait.set(++jobs, { ok, no }); W.postMessage({ id: jobs, ...q }); }); }
const order = (world, seed, own) => made({ world, seed, own, kit: BASE + 'kits/' + world + '.kit', sky: BASE + 'skies/' + byId[world].sky + '.webp', grass: phone ? .55 : 1, reach: phone ? 55 : 75 });
async function lay(d) {   // onto the graphics card, a little in each frame
  const name = byId[d.world].sky; await S.warm(frame); if (!S.skies[name]) { S.skies[name] = S.img(d.sky, { wide: 1 }); await frame(); } const N = await S.load(d, d.W, frame); N.sky = name; N.id = [d.world, d.seed]; return N;
}
function keep(id) { try { sessionStorage.setItem('grug.land.v1', JSON.stringify(id)); } catch { } }
async function first() {
  const d = await order(PICK.world, PICK.seed); L = await lay(d); whoWas = ''; keep(L.id); size(true); api.on = true; H.classList.add('landed'); while (!painted) { await frame(); paint(performance.now(), true); } await frame(); box.prepend(c); loop(); if (!phone) setTimeout(ahead, 4000);
}
/* the next one is made ahead of time, when the page is quiet, with ground and rocks fresh from the generator. On a phone only once somebody has asked for one, and never on a small device: there it is made when it is asked for, from the kits */
const ORDER = ['valley', 'forest', 'autumn', 'peaks', 'cliffs', 'mesas', 'moonwood', 'crystals', 'lava'];
function other() { const seen = (L ? L.id[0] : ''), left = ORDER.filter(w => !past.includes(w)), L2 = left.length ? left : ORDER.filter(w => w !== seen); if (!left.length) past.length = 0; const w = L2[Math.floor(Math.random() * L2.length)]; past.push(w); return w; } const past = [PICK.world];
function ahead() {
  if (next || dead) return; const world = other(), seed = 1 + Math.floor(Math.random() * 1e6), able = !navigator.connection?.saveData && (navigator.hardwareConcurrency || 4) >= 4 && (navigator.deviceMemory || 4) >= 4;
  next = { world, seed, own: null }; if (able) fresh(world, seed).then(own => { if (next && next.seed === seed) next.own = own; }, e => console.warn('land:', e.message));
}
async function roll() {
  if (busy || !L || dead) return; busy = true; api.busy(true); if (!next) ahead(); const n = next; next = null;
  try {
    const N = await lay(await order(n.world, n.seed, n.own || undefined)), old = L, shot = D.createElement('canvas'); shot.width = c.width; shot.height = c.height; paint(performance.now(), true); shot.getContext('2d').drawImage(c, 0, 0); shot.className = 'was'; box.append(shot);   // the old one melts away over the new one
    L = N; whoWas = last = ''; before = performance.now(); paint(before, true); S.free(old); keep(L.id); H.dataset.sky = L.sky; void shot.offsetWidth; shot.style.opacity = 0; setTimeout(() => { shot.remove(); }, calm ? 0 : 1000);
  } catch (e) { console.warn('land:', e.message); } busy = false; api.busy(false); setTimeout(ahead, 2500);
}
const api = window.GrugLand = { on: false, see(f) { seer = f; last = ''; }, now() { const t = performance.now(); driven = t; paint(t); }, at: () => cam && { ...cam, flying: !!from }, hurry(ms) { span = ms; }, roll, rest(y) { resting = y; last = ''; }, busy() { }, go: () => false, get id() { return L && L.id; }, get next() { return next; }, get q() { return q; }, set q(v) { q = v; } };
c.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; api.on = false; H.classList.remove('landed'); c.remove(); });
try { if (!g || g.getParameter(g.MAX_TEXTURE_SIZE) < 4096) throw new Error('no WebGL 2'); S = new Scene(g, { shadows: cpu ? 1024 : phone ? 2048 : 4096 }); H.dataset.sky = byId[PICK.world].sky; first().catch(e => { console.warn('land:', e.message); dead = true; }); } catch (e) { console.warn('land:', e.message); dead = true; }
export default api;
