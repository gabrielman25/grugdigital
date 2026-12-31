/* The 3D shirt maker and the 3D pants maker: the page. <body data-wear="shirt|pants"> says which one. The work is in engine.js, the facts about each
   garment (what a control changes on it) and the baked thumbnails in facts.json, written by src/roblox/wear-maker/bake.mjs. */
const { search } = new URL(import.meta.url), E = await import('./engine.js' + search), [facts, pieces] = await Promise.all(['/static/wear/facts.json' + search, '/avatar-maker/engines/pieces.json'].map(u => fetch(u).then(r => r.json())));
const { Kit3D, T } = E, $ = id => document.getElementById(id), all = (q, el = document) => [...el.querySelectorAll(q)], icon = n => `<i data-g-icon="${n}" aria-hidden="true"></i>`;
const KIND = document.body.dataset.wear, SHIRT = KIND === 'shirt', PAT = SHIRT ? 'pat' : 'bpat', MAIN = SHIRT ? 't1' : 'b1', KEY = 'grug.wear.' + KIND + '.v1';
const LIST = E.garments(KIND), title = n => ({ SportShorts: 'Sport shorts' })[n] || LIST.find(g => g.name === n).title;
facts.ideas = { [KIND]: pieces.filter(d => LIST.some(g => g.name === d.name)) };           // the Avatar Maker's own finished designs
const GROUPS = SHIRT ? { All: LIST.map(g => g.name), 'Short sleeve': ['TShirt', 'Polo'], 'Long sleeve': ['LongSleeveTee', 'PlaidShirt', 'Sweater', 'Hoodie'], Jackets: ['DenimJacket', 'BomberJacket', 'VarsityJacket', 'BikerJacket', 'PufferJacket', 'TrackJacket', 'Blazer'] }
  : { All: LIST.map(g => g.name), Long: ['Jeans', 'CargoPants', 'CarpenterPants', 'Joggers', 'Chinos', 'LeatherPants'], Shorts: ['Shorts', 'SportShorts'], Skirts: ['Skirt'] };
const SPOTS = SHIRT ? { Front: 'chest', Back: 'back', Pocket: 'small', 'Left arm': 'sleeveL', 'Right arm': 'sleeveR' } : { 'Left leg': 'legL', 'Right leg': 'legR', 'Left side': 'sideL', 'Right side': 'sideR' };
const PEOPLE = ['Ben', 'Yara', 'Tess', 'Kit', 'Zed', 'Cleo'], SOFT = ['yellow', 'pink', 'blue', 'teal', 'purple', 'lime', 'orange'].map(c => `var(--g-${c}-glow)`);
const PATTERN = { plain: 'Plain', stripes: 'Stripes', pinstripe: 'Pinstripe', plaid: 'Plaid', checks: 'Checks', camo: 'Camo', dots: 'Dots', fade: 'Fade', 'tie-dye': 'Tie-dye', half: 'Half', blocks: 'Blocks', floral: 'Floral', stars: 'Stars', zigzag: 'Zigzag', splatter: 'Splatter' };
const clone = x => structuredClone(x), hex = c => Kit3D.COLORS[c] || c, rnd = n => Math.floor(Math.random() * n), seed = () => rnd(1e9);
const copy = (from, to) => { if (!from) return; to.width = from.width; to.height = from.height; to.getContext('2d').drawImage(from, 0, 0); };
const press = (b, on) => b.setAttribute('aria-pressed', String(!!on)), idle = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };

/* ---------- the design ---------- */
const base = name => ({ ...clone(Kit3D.garment(name).base), size: 1, folds: 1, bfolds: 1 });
const roll = (name, s = seed()) => { const p = Kit3D.randomLook(name, s); p.decals = 0; return { name, p }; };
const idea = i => { const d = facts.ideas[KIND][i]; return { name: d.name, p: { ...base(d.name), ...clone(d.p), decals: 0 } }; };
let now = null, past = [], person = 0, ps1 = false, keep = false, alone = false, group = 'All', spot = Object.values(SPOTS)[0], slot = MAIN, mine = {};
try {
  const s = JSON.parse(localStorage.getItem(KEY)); mine = s.mine || {}; person = s.person % PEOPLE.length || 0; ps1 = !!s.ps1; keep = !!s.keep;
  if (LIST.some(g => g.name === s.name) && s.p[MAIN]) now = { name: s.name, p: { ...base(s.name), ...s.p } };
} catch {}
// come from the other maker with its colours: #match=forest,orange,cream,Hoodie
const PAIR = { TShirt: 'Jeans', LongSleeveTee: 'Joggers', Polo: 'Chinos', PlaidShirt: 'Jeans', Hoodie: 'Joggers', Sweater: 'Chinos', DenimJacket: 'CargoPants', BomberJacket: 'CargoPants', VarsityJacket: 'Jeans', BikerJacket: 'LeatherPants', PufferJacket: 'Joggers', TrackJacket: 'Joggers', Blazer: 'Chinos',
  Jeans: 'TShirt', CargoPants: 'BomberJacket', CarpenterPants: 'PlaidShirt', Joggers: 'Hoodie', Chinos: 'Sweater', LeatherPants: 'BikerJacket', Shorts: 'TShirt', SportShorts: 'TrackJacket', Skirt: 'Sweater' };
const paired = /^#match=([\w,%#]+)$/.exec(location.hash);
if (paired) {
  const [a, b, c, from] = decodeURIComponent(paired[1]).split(','), ok = v => Kit3D.COLORS[v] || /^#[0-9a-f]{6}$/i.test(v);
  if (PAIR[from] && [a, b, c].every(ok) && LIST.some(g => g.name === PAIR[from])) { const p = base(PAIR[from]); Object.assign(p, SHIRT ? { t1: b, t2: a, t3: c, pics: [] } : { b1: b, b2: a, t3: c, pics: [] }, { [PAT]: 'plain' }); now = { name: PAIR[from], p }; }
  history.replaceState(null, '', location.pathname + location.search);
}
const save = idle(() => {
  const used = new Set((now.p.pics || []).map(x => x.img)), few = Object.entries(mine).sort((a, b) => used.has(b[0]) - used.has(a[0])).slice(0, 5);
  const put = m => localStorage.setItem(KEY, JSON.stringify({ name: now.name, p: now.p, person, ps1, keep, mine: m }));
  try { put(Object.fromEntries(few)); } catch { try { put({}); } catch {} }
}, 300);
const load = async src => { const i = new Image(); i.src = src; await i.decode(); const c = E.canvas(i.naturalWidth, i.naturalHeight); c.getContext('2d').drawImage(i, 0, 0); return c; };
for (const id in mine) try { E.addPrint(id, await load(mine[id])); } catch { delete mine[id]; }
if (now) now.p.pics = (now.p.pics || []).filter(x => !x.img.startsWith('my-') || mine[x.img]);
now ??= idea(facts.first[KIND]);

/* ---------- the stage ---------- */
const view = $('view'), stage = $('stage'), kit = E.sceneKit(view), cam = { yaw: -18, pitch: 6, zoom: 1 }, to = { ...cam }; let body = null, shown = '', set = null, raf = 0, last = 0, walking = false;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const FRAME = SHIRT ? { worn: [.6, 4.7, 5], alone: [.12, 2.9, 5.4] } : { worn: [-1.62, 3.5, 3.6], alone: [-1.62, 2.7, 3] };
function resize() { const w = view.clientWidth, h = view.clientHeight; if (w && h) { kit.size(w, h, Math.min(devicePixelRatio || 1, 2)); draw(); } }
function look() {
  const H = view.clientHeight || 1, W = view.clientWidth || 1, small = innerWidth <= 760, low = small ? 82 : 128, high = small ? 26 : 34, room = Math.max(.4, 1 - (low + high) / H), [mid, tall, wide] = FRAME[alone ? 'alone' : 'worn'];
  const h = Math.max(tall / room, wide * H / W * (small ? .92 : 1)) / cam.zoom;
  kit.frame({ yaw: cam.yaw, pitch: cam.pitch, height: h, centre: mid - h * (low - high) / 2 / H, ground: !SHIRT && !alone && cam.pitch > 0 });
}
function draw() { raf ||= requestAnimationFrame(tick); }
function tick(t) {
  raf = 0; const dt = Math.min(.06, (t - (last || t)) / 1000); last = t; let live = walking;
  const k = still.matches ? 1 : 1 - Math.exp(-Math.max(dt, .016) * 13); for (const a in cam) { const d = to[a] - cam[a]; if (Math.abs(d) > .001) { cam[a] += d * k; live = true; } else cam[a] = to[a]; }
  if (walking) kit.step(dt); look(); kit.render(); if (live && !document.hidden) draw(); else last = 0;
}
// Standing: straight like a blocky character does, arms a touch out and trouser legs a little apart, so nothing hides
function clip() {
  kit.clip(walking ? 'Walk_Loop' : '', 0); if (walking && SHIRT) kit.action?.setEffectiveWeight(.5); if (walking || !body) return; const legs = SHIRT || now.name === 'Skirt' ? 0 : 1;
  body.glb.scene.traverse(o => { const m = o.isBone && /^(Right|Left)[ _]?(Arm|Leg)$/.exec(o.name); if (!m) return; const k = m[1] === 'Right' ? 1 : -1; if (m[2] === 'Arm') o.rotateZ(k * (SHIRT ? .05 : .2)); else if (legs) { o.rotateZ(k * E.APART.out * .8); o.rotateX(k * E.APART.step * .7); } });
}
function dressed() { if (body && set) { E.dress(body.cloth.material, set, ps1); draw(); } }
function parts() { body?.body.forEach(m => { m.visible = !alone; }); draw(); }
// the camera: one finger or the mouse turns it, two fingers or the wheel come closer, two quick taps go back to the front
const hold = new Map(); let gap = 0, tap = 0, moved = 0; const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
view.addEventListener('pointerdown', e => { view.setPointerCapture(e.pointerId); hold.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; if (hold.size === 1) moved = 0; stage.classList.add('held'); view.classList.add('pointer-focus'); });
view.addEventListener('pointermove', e => {
  const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; hold.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
  if (hold.size > 1) { const [a, b] = [...hold.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) to.zoom = clamp(to.zoom * g / gap, .7, 3); gap = g; }
  else { const u = 260 / Math.max(260, Math.min(620, view.clientWidth)); to.yaw += dx * u; to.pitch = clamp(to.pitch + dy * u * .6, -40, 60); }
  draw();
});
const up = e => { if (!hold.delete(e.pointerId)) return; gap = 0; if (hold.size) return; stage.classList.remove('held'); if (e.type === 'pointerup' && moved < 7) { if (e.timeStamp - tap < 320) front(); tap = e.timeStamp; } };
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) view.addEventListener(n, up);
function face(yaw) { cam.yaw = ((cam.yaw - yaw + 180) % 360 + 360) % 360 - 180 + yaw; to.yaw = yaw; draw(); }
function front() { face(-18); to.pitch = 6; to.zoom = 1; draw(); }
view.addEventListener('wheel', e => { e.preventDefault(); to.zoom = clamp(to.zoom * Math.exp(-e.deltaY * .0016), .7, 3); draw(); }, { passive: false });
view.addEventListener('keydown', e => { const k = { ArrowLeft: ['yaw', -15], ArrowRight: ['yaw', 15], ArrowUp: ['pitch', 8], ArrowDown: ['pitch', -8] }[e.key]; view.classList.remove('pointer-focus'); if (k) { to[k[0]] += k[1]; to.pitch = clamp(to.pitch, -40, 60); } else if (e.key === '+' || e.key === '=') to.zoom = clamp(to.zoom * 1.2, .7, 3); else if (e.key === '-') to.zoom = clamp(to.zoom / 1.2, .7, 3); else if (e.key === 'Home') front(); else return; e.preventDefault(); draw(); });
new ResizeObserver(resize).observe(view); document.addEventListener('visibilitychange', draw); view.addEventListener('webglcontextrestored', () => { shown = ''; render(); });

/* ---------- painting what is on show ---------- */
let round = 0, live = 512; const wait = $('wait');
const fine = idle(async () => { const at = round, { name, p } = clone(now), m = await E.paintNow(name, p, 1024).catch(() => null); if (m && at === round) { set = E.keep(m); set.of = JSON.stringify(now); dressed(); } }, 550);
async function render() {
  const at = ++round, { name, p } = clone(now), want = PEOPLE[person] + name; save(); marks();
  try {
    const [m, b] = await Promise.all([E.paintNow(name, p, live), want === shown ? null : E.onBody(PEOPLE[person], KIND, name)]);
    if (at !== round && (!m || b)) return;                 // something newer is on its way
    if (m) { set = E.keep(m); set.of = JSON.stringify({ name, p }); }
    if (b) { kit.show(b.glb); body = b; shown = want; b.body.forEach(o => { o.castShadow = !SHIRT; }); clip(); parts(); }
    dressed(); tabs(); wait.hidden = true; $('export').disabled = $('photo').disabled = false; if (at === round) fine();
  } catch (e) {
    console.error(e); if (at !== round) return; wait.hidden = false; wait.innerHTML = '<span>This needs 3D graphics</span><button class="mk-btn ink" type="button">Try again</button>'; wait.lastChild.onclick = () => { wait.innerHTML = '<span>Loading</span>'; render(); };
  }
}
function change(next, { quiet } = {}) { if (!quiet) { past.push(clone(now)); if (past.length > 60) past.shift(); } now = next; $('undo').disabled = !past.length; render(); }
const edit = (f, o) => { const n = clone(now); f(n.p, n); change(n, o); };
$('undo').onclick = () => { if (!past.length) return; now = past.pop(); $('undo').disabled = !past.length; panels(); render(); };

/* ---------- pictures of choices ---------- */
const sheets = {}; const sheet = n => sheets[n] ??= load('/static/wear/pics/' + n + '.webp' + search);
async function cell(name, i, c) { const s = await sheet(name), n = facts.cell; c.width = c.height = n; c.getContext('2d').drawImage(s, i % 8 * n, Math.floor(i / 8) * n, n, n, 0, 0, n, n); }
function tile(box, label, bg, onclick, words = true) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'tile'; b.title = label; if (!words) b.setAttribute('aria-label', label);
  b.innerHTML = '<span class="thumb"><canvas width="1" height="1" aria-hidden="true"></canvas></span>' + (words ? '<span class="caption"></span>' : ''); if (words) b.lastChild.textContent = label;
  b.style.setProperty('--bg', bg); press(b, false); b.onclick = onclick; box.append(b); return b;
}
const pic = b => b.querySelector('canvas');

/* ideas: the finished designs first, then new ones as long as you scroll */
const more = $('more'); let ideas = [], base0 = seed(), order = facts.order[KIND];
const seen = new IntersectionObserver(l => l.forEach(e => { e.target.near = e.isIntersecting; if (e.isIntersecting) e.target.fill?.(); }), { root: $('scroll'), rootMargin: '260px 0px' });
function grow(n = 18) {
  for (let i = 0; i < n; i++) {
    const at = ideas.length, names = GROUPS[group], fixed = order.filter(k => names.includes(facts.ideas[KIND][k].name)), k = fixed[at];
    const d = k != null ? idea(k) : roll(names[(at * 7 + base0) % names.length], (base0 + at * 2719) % 1e9);
    const b = tile($('ideas'), title(d.name), SOFT[(at * 3 + Math.floor(at / 3)) % SOFT.length], () => { change(clone(d)); panels(); }, false); b.design = JSON.stringify(d.p); ideas.push(b);
    b.fill = async () => {
      if (b.done) return; b.done = true;
      if (k != null) return cell(KIND + '-ideas', k, pic(b));
      b.setAttribute('aria-busy', 'true');
      try { const m = await E.paintLater(d.name, d.p, 256, () => !b.near || !b.isConnected || document.hidden); if (!m) { b.done = false; return; } copy(await E.picture(d.name, E.keep(m), false), pic(b)); } catch { b.done = false; } finally { b.removeAttribute('aria-busy'); }
    };
    seen.observe(b);
  }
}
new IntersectionObserver(l => l.some(e => e.isIntersecting) && ideas.length && grow(12), { root: $('scroll'), rootMargin: '0px 0px 500px' }).observe(more);
function showGroup(g) { group = g; all('#groups button').forEach(b => press(b, b.textContent === g)); ideas.forEach(b => seen.unobserve(b)); ideas = []; $('ideas').replaceChildren(); $('scroll').scrollTop = 0; grow(); marks(); }
for (const g in GROUPS) { const b = document.createElement('button'); b.type = 'button'; b.textContent = g; b.onclick = () => showGroup(g); $('groups').append(b); }

/* shape */
LIST.forEach((g, i) => { const b = tile($('shapes'), title(g.name), SOFT[i % SOFT.length], () => { setKeep(true); if (g.name === now.name) return; const o = now.p, p = base(g.name);
  for (const k of ['t1', 't2', 't3', 't4', 'b1', 'b2', 'pics', 'size']) p[k] = clone(o[k]); p[PAT] = facts.does[g.name].pats.includes(o[PAT]) ? o[PAT] : 'plain'; change({ name: g.name, p }); panels(); }); b.name = g.name; cell(KIND + '-ideas', facts.ideas[KIND].findIndex(d => d.name === g.name), pic(b)); });

/* colours */
const NAMES = SHIRT ? { t1: 'Main', t2: 'Second', t3: 'Third', t4: 'Fourth' } : { b1: 'Main', b2: 'Second', t3: 'Third' };
const slots = () => { const does = facts.does[now.name], pat = now.p[PAT]; return Object.keys(NAMES).filter(k => k === MAIN || does.colors.includes(k) || (pat !== 'plain' && (k === 't2' || k === 'b2' || (k === 't3' && facts.three.includes(pat))))); };
function swatches(box, get, put) {
  for (const [n, c] of Object.entries(Kit3D.COLORS)) { const b = document.createElement('button'); b.type = 'button'; b.title = n; b.setAttribute('aria-label', n); b.style.setProperty('--c', c); b.value = n; b.onclick = () => put(n); box.append(b); }
  const l = document.createElement('label'); l.title = 'Any color'; l.innerHTML = icon('pipette') + '<input type="color" aria-label="Any color">'; const i = l.lastChild; i.oninput = () => put(i.value, true); i.onchange = () => put(i.value); i.onfocus = i.onclick = () => { i.value = hex(get()); }; box.prepend(l);
  return () => { const v = get(); all('button', box).forEach(b => press(b, b.value === v || hex(b.value) === hex(v))); press(l, !Kit3D.COLORS[v] && !Object.values(Kit3D.COLORS).includes(v)); };
}
let first = null;                                          // a slider or the colour picker sends many values: one step back undoes them all
const drag = (f, live) => { if (live) { first ??= clone(now); edit(f, { quiet: true }); } else { edit(f, { quiet: true }); if (first) { past.push(first); first = null; $('undo').disabled = false; } } };
const markSwatches = swatches($('swatches'), () => now.p[slot], (c, live) => live || first ? drag(p => { p[slot] = c; }, live) : edit(p => { p[slot] = c; }));
function drawSlots() {
  const list = slots(); if (!list.includes(slot)) slot = MAIN; $('slots').hidden = list.length < 2;
  $('slots').replaceChildren(...list.map(k => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i></i>' + NAMES[k]; b.style.setProperty('--c', hex(now.p[k])); press(b, k === slot); b.onclick = () => { slot = k; drawSlots(); markSwatches(); }; return b; }));
}
const KEYS = SHIRT ? ['t1', 't2', 't3', 't4'] : ['b1', 'b2', 't3'];
{ const had = new Set(); for (let s = 1; had.size < 18 && s < 300; s++) { const p = Kit3D.randomLook('BomberJacket', s, {}, { art: false }), c = [p.t1, p.t2, p.t3, p.t4], id = c.join(); if (had.has(id)) continue; had.add(id);
  const b = tile($('sets'), c.slice(0, 3).join(', '), '', () => { edit(p => KEYS.forEach((k, i) => { p[k] = c[i]; })); drawSlots(); markSwatches(); }, false), t = b.firstChild; t.classList.add('split'); ['--a', '--b', '--c'].forEach((v, i) => t.style.setProperty(v, hex(c[i]))); t.replaceChildren(); b.colors = c; } }

/* pattern and cloth */
Object.keys(PATTERN).forEach((n, i) => { const b = tile($('patterns'), PATTERN[n], SOFT[(i + 2) % SOFT.length], () => { edit(p => { p[PAT] = n; }); sliders(); }); b.value = n; cell(KIND + '-patterns', i, pic(b)); });
function range(box, label, min, max, step, get, put, say) {
  const d = document.createElement('div'), id = 'r-' + label.replace(/\W/g, ''); d.className = 'mk-slide'; d.innerHTML = `<label for="${id}">${label}</label><output for="${id}"></output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}">`;
  const i = d.lastChild, o = d.children[1], show = () => { o.textContent = say(+i.value); }; i.value = get(); show(); i.oninput = () => { show(); drag(p => put(p, +i.value), true); }; i.onchange = () => drag(p => put(p, +i.value)); box.append(d);
}
const pct = v => Math.round(v * 100) + '%';
function sliders() {
  const box = $('sliders'), does = facts.does[now.name].does, p = now.p, fold = SHIRT ? 'folds' : 'bfolds'; box.replaceChildren();
  if (p[PAT] !== 'plain') range(box, 'Pattern size', .4, 2, .05, () => p.size, (q, v) => { q.size = v; }, pct);
  range(box, 'Wrinkles', 0, 2, .05, () => p[fold], (q, v) => { q[fold] = v; }, pct);
  if (does.includes('wash')) range(box, 'Faded', 0, 1, .05, () => p.wash, (q, v) => { q.wash = v; }, pct);
  if (does.includes('wear')) range(box, 'Worn', 0, 1, .05, () => p.wear, (q, v) => { q.wear = v; }, pct);
  if (does.includes('rips')) range(box, 'Rips', 0, 1, .05, () => p.rips, (q, v) => { q.rips = v; }, pct);
  if (does.includes('stripe')) range(box, 'Side stripes', 0, 2, 1, () => p.stripe, (q, v) => { q.stripe = v; }, v => v || 'None');
}

/* prints */
const on = () => (now.p.pics || []).find(x => x.spots.includes(spot));
const put = id => { edit(p => { const old = on(), many = (p.pics || []).flatMap(x => x.spots.map(s => ({ ...x, spots: [s] }))).filter(x => x.spots[0] !== spot); p.pics = id ? [...many, { img: id, spots: [spot], kind: /^(patch-|bug|logo-tile)/.test(id) ? 'patch' : 'print', size: old?.size || 1, dy: old?.dy || 0 }] : many; }); prints(); };
const label = id => id.startsWith('my-') ? 'Yours' : id.replace(/^(patch|back|logo)-/, '').replace(/-/g, ' ');
async function arts() {
  const box = $('arts'); box.replaceChildren(); const none = tile(box, 'None', SOFT[1], () => put(''), false); none.value = ''; none.firstChild.innerHTML = `<span class="none">${icon('cross')}</span>`;
  const list = [...Object.keys(mine).reverse(), ...facts.prints];
  list.forEach((id, i) => { const b = tile(box, label(id), SOFT[(i + 3) % SOFT.length], () => put(id), false), a = Kit3D.ART[id]; b.value = id; if (a && !a.light) b.firstChild.classList.add('dark'); b.fill = async () => { if (!b.done) { b.done = true; try { copy(await E.printPicture(id), pic(b)); } catch { b.done = false; } } }; seen.observe(b); });
  GRUG.hydrate?.(box); prints();
}
function prints() {
  const x = on(), box = $('place'); all('#spots button').forEach(b => press(b, b.value === spot)); all('#arts .tile').forEach(b => press(b, b.value === (x?.img || ''))); box.hidden = !x; box.replaceChildren(); if (!x) return;
  const its = p => (p.pics || []).find(y => y.spots.includes(spot));
  range(box, 'Size', .4, 1.6, .05, () => x.size ?? 1, (p, v) => { its(p).size = v; }, pct); range(box, 'Height', -.6, .6, .02, () => x.dy || 0, (p, v) => { its(p).dy = v; }, v => (v > 0 ? '+' : '') + Math.round(v * 100));
}
const YAW = { chest: -18, small: 24, back: 162, sleeveL: 78, sleeveR: -78, legL: 14, legR: -14, sideL: 84, sideR: -84 };
for (const n in SPOTS) { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.value = SPOTS[n]; b.onclick = () => { spot = b.value; face(YAW[spot]); prints(); }; $('spots').append(b); }
async function own(c) {
  const url = c.toDataURL('image/webp', .92), id = 'my-' + [...url].reduce((h, x) => (Math.imul(h, 31) + x.charCodeAt(0)) >>> 0, 7).toString(36);
  mine[id] = url; for (const k of Object.keys(mine).slice(0, -8)) if (!(now.p.pics || []).some(x => x.img === k)) delete mine[k]; E.addPrint(id, c); put(id); await arts();
}
$('upload').onclick = () => $('file').click();
$('file').onchange = async () => {
  const f = $('file').files[0]; $('file').value = ''; if (!f) return;
  try { const u = URL.createObjectURL(f), i = await load(u); URL.revokeObjectURL(u); const k = Math.min(1, 512 / Math.max(i.width, i.height)), c = E.canvas(Math.max(1, Math.round(i.width * k)), Math.max(1, Math.round(i.height * k))), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); await own(c); }
  catch { GRUG.said('Not a picture', { at: $('upload'), bad: true }); }
};

/* your words */
const FONTS = { Bold: ['900', '"Schibsted Grotesk"', -3], Round: ['700', 'Fredoka', 0], Slant: ['italic 900', '"Schibsted Grotesk"', -3], Classic: ['700', 'Georgia,"Times New Roman",serif', -1] };
let font = 'Bold', ink = '', words = $('words'); const light = c => { const h = hex(c); return [1, 3, 5].reduce((s, o, i) => s + parseInt(h.slice(o, o + 2), 16) * [.3, .59, .11][i], 0) > 140; };
function lettering(text, w = 640) {
  const c = E.canvas(w, w / 2), x = c.getContext('2d'), [weight, family, gap] = FONTS[font], lines = text.length > 9 && text.includes(' ') ? text.split(' ').reduce((l, t) => { const i = l[0].length + t.length <= Math.ceil(text.length / 2) + 1 && !l[1] ? 0 : 1; l[i] = (l[i] + ' ' + t).trim(); return l; }, ['', '']).filter(Boolean) : [text];
  let size = w / 2 / lines.length * .82; const set = () => { x.font = `${weight} ${size}px ${family}`; x.letterSpacing = gap * size / 100 + 'px'; }; set(); const wide = Math.max(...lines.map(l => x.measureText(l).width)); size *= Math.min(1, w * .94 / wide); set();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = hex(ink); lines.forEach((l, i) => x.fillText(l, w / 2, w / 4 + (i - (lines.length - 1) / 2) * size * .92)); return c;
}
// cut to the letters, so "Size" means the letters' size
function trim(c) { const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let a = w, b = 0, t = h, u = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 8) { a = Math.min(a, x); b = Math.max(b, x); t = Math.min(t, y); u = Math.max(u, y); } if (b < a) return null; const o = E.canvas(b - a + 9, u - t + 9); o.getContext('2d').drawImage(c, a - 4, t - 4, o.width, o.height, 0, 0, o.width, o.height); return o; }
const proof = () => { const t = $('line').value.trim(); $('put').disabled = !t; copy(lettering(t || 'Hello'), $('proof')); $('proof').style.opacity = t ? 1 : .35; words.style.setProperty('--fabric', hex(now.p[MAIN])); markInk(); };
const markInk = swatches($('ink'), () => ink, c => { ink = c; proof(); });
for (const n in FONTS) { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.style.font = `${FONTS[n][0]} 18px ${FONTS[n][1]}`; b.onclick = () => { font = n; all('#fonts button').forEach(o => press(o, o === b)); proof(); }; press(b, n === font); $('fonts').append(b); }
$('line').oninput = proof; $('line').onkeydown = e => { if (e.key === 'Enter' && !$('put').disabled) $('put').click(); };
$('write').onclick = async () => { ink = light(now.p[MAIN]) ? 'ink' : 'white'; await Promise.all(Object.values(FONTS).map(f => document.fonts.load(`${f[0]} 40px ${f[1]}`).catch(() => {}))); proof(); words.showModal(); $('line').focus(); };
$('put').onclick = () => { const c = trim(lettering($('line').value.trim())); words.close(); if (c) own(c); };

/* ---------- what is picked, shown everywhere ---------- */
function marks() {
  const p = JSON.stringify(now.p), c = KEYS.map(k => now.p[k]).join(); ideas.forEach(b => press(b, b.design === p)); all('#shapes .tile').forEach(b => press(b, b.name === now.name)); all('#patterns .tile').forEach(b => press(b, b.value === now.p[PAT]));
  all('#sets .tile').forEach(b => press(b, b.colors.slice(0, KEYS.length).join() === c)); all('#slots button').forEach((b, i) => b.style.setProperty('--c', hex(now.p[slots()[i]]))); markSwatches();
  $('other').href = $('other').pathname + '#match=' + encodeURIComponent([now.p[MAIN], now.p[KEYS[1]], now.p.t3, now.name].join());
}
const tabs = idle(async () => {
  const s = set; if (!s) return; const n = JSON.parse(s.of), mini = await E.picture(n.name, s, ps1, 200); if (s !== set && !set) return;
  copy(mini, $('t-shape')); const t = $('t-colors'), k = slots(); ['--a', '--b', '--c'].forEach((v, i) => t.style.setProperty(v, hex(now.p[k[Math.min(i, k.length - 1)]])));
  cell(KIND + '-patterns', Object.keys(PATTERN).indexOf(now.p[PAT]), $('t-pattern')); const x = now.p.pics?.[0]; $('t-prints').classList.toggle('dark', !!x && !!Kit3D.ART[x.img] && !Kit3D.ART[x.img].light); E.printPicture(x?.img || 'patch-star').then(c => copy(c, $('t-prints').firstChild)).catch(() => {});
}, 120);
cell(KIND + '-ideas', order[1], $('t-looks'));
function panels() { drawSlots(); sliders(); prints(); marks(); }

/* ---------- the buttons on the stage ---------- */
function setKeep(v) { keep = v; const b = $('keep'); press(b, v); b.innerHTML = icon(v ? 'lock' : 'unlock'); GRUG.hydrate?.(b); save(); }
$('keep').onclick = () => setKeep(!keep);
$('shuffle').onclick = () => { const names = GROUPS[group].filter(n => n !== now.name || GROUPS[group].length === 1); change(roll(keep ? now.name : names[rnd(names.length)])); panels(); };
$('model').onclick = () => { person = (person + 1) % PEOPLE.length; if (alone) setAlone(false); render(); };
$('walk').onclick = () => { walking = !walking; press($('walk'), walking); if (walking && alone) setAlone(false); clip(); last = 0; draw(); };
function setAlone(v) { alone = v; press($('alone'), v); press($('worn'), !v); parts(); }
$('worn').onclick = () => setAlone(false); $('alone').onclick = () => setAlone(true);
function setStyle(v) { ps1 = v; all('#style button').forEach(b => press(b, (b.dataset.ps1 === '1') === v)); dressed(); tabs(); save(); }
all('#style button').forEach(b => { b.onclick = () => setStyle(b.dataset.ps1 === '1'); });

/* ---------- files ---------- */
const files = $('files'), fileName = () => title(now.name).replace(/\W+/g, '-') + (ps1 ? '-PS1' : '');
function hand(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
async function best() { const of = JSON.stringify(now); if (set?.of === of && set.size >= 1024) return set; const { name, p } = clone(now), m = await E.paintNow(name, p, 1024); if (!m) throw Error('Changed'); set = E.keep(m); set.of = of; dressed(); return set; }
$('photo').onclick = () => {
  const n = 1400, w = view.clientWidth, h = view.clientHeight, k = Math.min(3, n / Math.max(w, h)), acts = kit.floor.visible; kit.size(w, h, k); look(); kit.render();
  const c = E.canvas(view.width, view.height); c.getContext('2d').drawImage(view, 0, 0); resize(); const cut = trim(c) || c; cut.toBlob(b => { hand(b, fileName() + '.png'); GRUG.said('Saved', { at: $('photo') }); });
};
$('export').onclick = async () => { $('files-title').textContent = title(now.name); $('what').textContent = 'Fits blocky R6 and R15 characters. Not a Marketplace layered clothing file.'; files.showModal(); try { const s = await best(); copy(await E.picture(now.name, s, ps1, 420), $('shot-a')); copy(await E.picture(now.name, s, ps1, 420, true), $('shot-b')); } catch {} };
const make = (id, ext, f) => { const b = $(id); b.onclick = async () => { if (b.disabled) return; b.disabled = true; try { hand(await f(now.name, title(now.name), await best(), ps1), fileName() + ext); GRUG.said('Saved', { at: b }); } catch (e) { console.error(e); GRUG.said('Could not make it', { at: b, bad: true }); } finally { b.disabled = false; } }; };
make('get-zip', '.zip', async (...a) => (await E.pack(...a)).blob); make('get-glb', '.glb', E.model);
for (const d of [words, files]) { d.querySelector('.close').onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }

GRUG.hydrate?.(document.body); setKeep(keep); setStyle(ps1); showGroup('All'); arts(); panels(); resize(); render();
window.WEAR = { get now() { return now; }, get set() { return set; }, change, roll, E, facts, title };
