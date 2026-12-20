/* ---------------- labels over heads and floating numbers (on the HUD canvas) ---------------- */
const FLOATS = [];
const floatAt = (x, y, z, text, col, big) => { FLOATS.push({ x, y, z, text, col: col || '#FFC833', t: 0, big: big || 1 }); if (FLOATS.length > 30) FLOATS.shift(); };
const ICON_IMG = {};
function iconImg(name, colour) { const k = name + colour; if (ICON_IMG[k]) return ICON_IMG[k]; const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" style="color:' + colour + '">' + (BB_ICONS[name] || '') + '</svg>'); return ICON_IMG[k] = im; }
const svgIcon = n => '<svg viewBox="0 0 16 16" aria-hidden="true">' + (BB_ICONS[n] || '') + '</svg>';
const lerpA = (a, b, k) => a + angD(a, b) * k;
const LBL = new Map();
// a name (white on a dark pill) and, under it, a roll (in its tier's colour): drawn once, kept
function headLabel(name, roll, tier, fs) {
  const k = name + '|' + roll + '|' + tier + '|' + fs; let l = LBL.get(k); if (l) return l; if (LBL.size > 240) LBL.clear();
  const f1 = `800 ${fs}px "Schibsted Grotesk", system-ui, sans-serif`, f2 = `700 ${Math.round(fs * 1.1)}px Fredoka, ui-rounded, sans-serif`, m = cnv(4, 4).getContext('2d');
  m.font = f1; const w1 = m.measureText(name).width + fs * 1.3; m.font = f2; const w2 = roll ? m.measureText(roll).width + fs * 1.6 : 0;
  const W = Math.ceil(Math.max(w1, w2)), h1 = Math.round(fs * 1.7), h2 = roll ? Math.round(fs * 2) : 0, gap = roll ? Math.round(fs * 0.3) : 0, c = cnv(W, h1 + gap + h2), x = c.getContext('2d');
  x.fillStyle = 'rgba(31,26,23,.82)'; rrect(x, (W - w1) / 2, 0, w1, h1, h1 / 2); x.fill(); x.font = f1; x.fillStyle = '#FFFFFF'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, W / 2, h1 / 2 + 1);
  if (roll) { x.fillStyle = TIERS[tier].hex; rrect(x, (W - w2) / 2, h1 + gap, w2, h2, h2 / 2); x.fill(); x.font = f2; x.fillStyle = '#1F1A17'; x.fillText(roll, W / 2, h1 + gap + h2 / 2 + 1); }
  l = { c, w: W, h: h1 + gap + h2 }; LBL.set(k, l); return l;
}

/* ---------------- people: you and the townsfolk. What they wear, what they last rolled ---------------- */
const STUD = 1.8 / 5;
const SLOTS = ['eyewear', 'sound', 'purses', 'back'];
const PEOPLE = new Map();   // NPC → { name, wear: { kind: spec }, last: { sp, t }, rolls, best, next }
const ME_P = { name: 'You', wear: {}, last: null, rolls: 0, best: null };
function personOf(e) { let p = PEOPLE.get(e); if (!p) { p = { name: BB.TOWNSFOLK[e.id % BB.TOWNSFOLK.length], wear: {}, last: null, rolls: 0, best: null, next: 6 + Math.random() * 18, luck: 1 + Math.random() * 1.6 }; PEOPLE.set(e, p); } return p; }
const better = (a, b) => !b || a.sc > b.sc;
function npcRoll(e, p) {   // a townsperson rolls a box of their own
  const sp = finish(rollSpec({ boosts: { shape: p.luck, pal: p.luck, pat: p.luck, fin: p.luck, size: p.luck }, name: 'their box' }, newSeed() + '-n' + e.id)); p.rolls++;
  p.last = { sp, t: now() }; if (better(sp, p.best)) p.best = sp;
  if (better(sp, p.wear[sp.k]) && Math.random() < 0.7) p.wear[sp.k] = sp;   // they wear it if it beats what they have there
  const dx = e.x - P.x, dz = e.z - P.z, close = dx * dx + dz * dz < 400;
  if (sp.r >= 3 && close) { emit(e.x, e.y + 2.2, e.z, 30 + sp.r * 12, [TIERS[sp.r].rgb, [1, 1, 1]], { speed: 3, up: 3, life: 1 }); SFX.reveal(sp.r >= 4 ? 'secret' : 'rare'); }
}
function wearDraw(sp, fx, fy, fz, yaw) {   // a piece on someone whose feet are at fx, fy, fz, facing yaw
  const h = meshOf(sp, true); if (!h) return; const cy = Math.cos(yaw), sy = Math.sin(yaw), c = h.c, k = STUD;
  const x = fx + (cy * c[0] + sy * c[2]) * k, z = fz + (-sy * c[0] + cy * c[2]) * k, y = fy + (3 + c[1]) * k;
  put(h.m, h.tex, x, y, z, yaw, h.ext * k, 0, 0, sp.fin === 'prism' ? PRISM : null, h.glow, 'w' + sp.s);
}
const PRISM = [1, 1, 1];

/* ---------------- your shop: twelve shelves, a queue, customers ---------------- */
const SHELVES = [];
let B_SHELF = 0, B_LOCK = 0, FD_ = 0.016;
function shelvesInit() {
  const L1 = L.shelves; for (let i = 0; i < L1.n; i++) SHELVES.push({ i, x: L1.x0 + i * L1.step, z: L1.z });
  while (S.shelves.length < L1.n) S.shelves.push(null);
  paintShelves();
}
const openShelves = () => Math.min(PR.shelvesMax, PR.shelves0 + lvl('shelves'));
function paintShelves() { const n = openShelves(); SHELVES.forEach(s => setBlock(s.x, YY, s.z, s.i < n ? B_SHELF : B_LOCK)); }
function placeOnShelf(sp, from) {   // a free open shelf, or the queue
  const n = openShelves(); for (let i = 0; i < n; i++) if (!S.shelves[i]) { S.shelves[i] = sp; save(); if (from) flyTo(sp, from, SHELVES[i]); meshOf(sp); return i; }
  S.queue.push(sp); save(); queueUI(); return -1;
}
function fillFromQueue() { const n = openShelves(); for (let i = 0; i < n && S.queue.length; i++) if (!S.shelves[i]) { S.shelves[i] = S.queue.shift(); meshOf(S.shelves[i]); } save(); queueUI(); }
function queueUI() { $('bbQueue').hidden = !S.queue.length; $('bbQueueN').textContent = S.queue.length; }
const FLY = [];   // pieces flying from you to a shelf
function flyTo(sp, from, sh) { FLY.push({ sp, x0: from[0], y0: from[1], z0: from[2], sh, t: 0 }); }
const CUST = new Map(); let custT = 4;
function shopTick(dt) {
  custT -= dt; if (custT > 0) return; custT = BB.CUSTOMER_GAP(lvl('crowd')) * BB.TOWN.crowd * (0.7 + Math.random() * 0.6);
  const taken = new Set([...CUST.values()].map(c => c.shelf)), full = SHELVES.filter(s => S.shelves[s.i] && !taken.has(s.i)); if (!full.length) return;
  const free = LOBBY.NPCS.filter(e => e.ready && !e.sit && !CUST.get(e)); if (!free.length) return;
  const sh = full[(Math.random() * full.length) | 0]; let best = null, bd = 1e9; for (const e of free) { const dx = e.x - sh.x, dz = e.z - sh.z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = e; } }
  CUST.set(best, { shelf: sh.i, to: [sh.x + 0.5, sh.z + 1.8], wait: 0, stuck: 0, st: 'go' });
}
function npc(e) {
  const c = CUST.get(e); if (!c) return false;
  if (c.st === 'look') { if (--c.wait > 0) { e.yaw += angD(e.yaw, 0) * 0.25; LOBBY.move(e, 0, 0, false); return true; } buy(e, c); CUST.delete(e); e.to = -1; e.wait = 30; nearestSpot(e); return false; }
  const dx = c.to[0] - e.x, dz = c.to[1] - e.z, d = Math.sqrt(dx * dx + dz * dz);
  if (d < 0.4) { c.st = 'look'; c.wait = 20; return true; }
  const k = 0.6 / d; LOBBY.move(e, dx * k, dz * k, false);
  if (++c.stuck > 200) { e.x = e.px = c.to[0]; e.z = e.pz = c.to[1]; }
  return true;
}
function nearestSpot(e) { let bi = 0, bd = 1e9; LOBBY.SPOTS.forEach((p, i) => { const dx = p[0] - e.x, dz = p[1] - e.z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } }); e.at = bi; e.from = -1; }
const priceOf = sp => Math.round(PR.sell[sp.r] * (sp.sz === 'normal' ? 1 : 2) * BB.TOWN.mult);   // later towns pay more
function buy(e, c) {
  const sp = S.shelves[c.shelf]; if (!sp) return; const sh = SHELVES[c.shelf], price = priceOf(sp);
  S.shelves[c.shelf] = null; S.sold++; S.earned += price; fillFromQueue(); save();
  const p = personOf(e); if (better(sp, p.wear[sp.k])) p.wear[sp.k] = sp; p.last = { sp, t: now(), bought: true };
  const X = sh.x + 0.5, Yy = YY + 1.6, Z = sh.z + 0.5;
  emit(X, Yy, Z, 26 + sp.r * 8, [[1, 0.78, 0.2], [1, 0.92, 0.5], [1, 1, 1]], { speed: 2.6, up: 4, life: 1.1, size: 0.06 });
  floatAt(X, Yy + 0.8, Z, '+' + price.toLocaleString(), '#FFC833', 1.4);
  SFX.coin(1.2); coinFly(X, Yy, Z, price);
}
// coins flying up to the counter on the screen: they land, the counter goes up
const COINFX = [];
function coinFly(x, y, z, amount) {
  const p = LOBBY.spot(x, y, z), d = HUDS.d || 1, sx = p ? p[0] / d : innerWidth / 2, sy = p ? p[1] / d : innerHeight / 2, n = Math.min(12, 3 + Math.round(Math.log2(1 + amount / 10))), per = amount / n, tgt = $('bbCoins').getBoundingClientRect();
  for (let i = 0; i < n; i++) { const el = document.createElement('i'); el.className = 'bb-flycoin'; el.innerHTML = svgIcon('coin'); $('bb').appendChild(el);
    const a = Math.random() * TAU, r = 30 + Math.random() * 50; COINFX.push({ el, x: sx, y: sy, mx: sx + Math.cos(a) * r, my: sy + Math.sin(a) * r - 30, tx: tgt.left + tgt.height / 2, ty: tgt.top + tgt.height / 2, t: -i * 0.05, v: per }); }
}
function coinTickFx(dt) {
  for (let i = COINFX.length - 1; i >= 0; i--) { const c = COINFX[i]; c.t += dt; if (c.t < 0) { c.el.style.opacity = 0; continue; } const k = c.t / 0.75;
    if (k >= 1) { c.el.remove(); COINFX.splice(i, 1); addCoins(Math.round(c.v)); if (i % 2 === 0) SFX.tap(); continue; }
    const a = k < 0.3 ? ease(k / 0.3) : 1, b = k < 0.3 ? 0 : ease((k - 0.3) / 0.7), x = lerp(lerp(c.x, c.mx, a), c.tx, b), y = lerp(lerp(c.y, c.my, a), c.ty, b);
    c.el.style.opacity = 1; c.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${1 - b * 0.4})`; }
}
function drawShelves() {
  const n = openShelves(), t = now(), ok = iconImg('lock', '#FFFFFF').complete, key = n + ':' + upCost('shelves') + ok;
  if (!G.lock || G.lockKey !== key) { G.lockKey = key; G.lock = LOBBY.texture(lockPic(n < PR.shelvesMax ? upCost('shelves') : 0), true); if (!G.lock0 || !G.lock0ok) { G.lock0 = LOBBY.texture(lockPic(0), true); G.lock0ok = ok; } }
  SHELVES.forEach(s => { const X = s.x + 0.5, Z = s.z + 0.5;
    if (s.i >= n) { const bob = s.i === n ? Math.sin(t * 3) * 0.06 : 0; put(G.sq, s.i === n ? G.lock : G.lock0, X, YY + 1.75 + bob, Z, 0, s.i === n ? 1.5 : 1.15, -0.35, 0, null, s.i === n, 'lk' + s.i); return; }   // locked: a dark card with a lock (the next one with its price)
    const sp = S.shelves[s.i]; put(G.flat, G.white, X, YY + 1.01, Z, 0, 0.95, 0, 0, sp ? TIERS[sp.r].rgb : [0.61, 0.89, 0.22], true, 'sp' + s.i);   // yours: a lit pad, lime while it waits for a piece
    if (sp && !FLY.some(f => f.sh === s)) pieceDraw(sp, X, YY + 1.05, Z, t * 0.8 + s.i, 1.15 * entry('size', sp.k, sp.sz)[3]); });
  for (let i = FLY.length - 1; i >= 0; i--) { const f = FLY[i]; f.t += FD_; const k = clamp(f.t / 0.6, 0, 1); if (f.t > 0.65) { FLY.splice(i, 1); emit(f.sh.x + 0.5, YY + 1.3, f.sh.z + 0.5, 12, [[1, 1, 1]], { speed: 1.2, up: 1.5, size: 0.04, life: 0.5 }); continue; }
    const X = lerp(f.x0, f.sh.x + 0.5, ease(k)), Z = lerp(f.z0, f.sh.z + 0.5, ease(k)), Yh = lerp(f.y0, YY + 1.05, k) + Math.sin(k * PI) * 2; pieceDraw(f.sp, X, Yh, Z, k * 12, 1.1); }
}

/* ---------------- the roll ---------------- */
const RO = { st: 'idle' };   // idle → drop → box (landed, its card up) → shake → pop → reveal (KEEP / SELL) → out
function front() { const y = POSE ? POSE.yaw : 0; return [P.x + Math.sin(y) * 1.4, YY, P.z + Math.cos(y) * 1.4, Math.sin(y), Math.cos(y)]; }   // where the box lands: in front of you, towards the camera
function roll(force) {   // force (tests only): lean every trait that far towards the rare end
  if (RO.st !== 'idle' || busy()) return; SFX.tap(); const box = rollBox(); if (force > 0) { for (const k in box.boosts) box.boosts[k] = force; box.odds = oddsOf(box); } const sp = finish(rollSpec(box, newSeed() + '-p'));
  const [x, y, z, dx, dz] = front(); Object.assign(RO, { st: 'drop', t: 0, box, sp, x, y, z, dx, dz, lid: null, hintT: 0, flyOff: false, tex: boxTexOf(box) });
  S.rolls++; save(); meshOf(sp);
  showBoxCard(box); setMain('wait');
}
function showBoxCard(box) {
  const c = $('bbBoxCard'), T = BB.BOX_TIERS.findIndex(t => t[0] === box.tier);
  c.style.setProperty('--bx', box.tcol); $('bbBoxTier').textContent = box.tname; $('bbBoxName').textContent = box.name;
  $('bbBoxOdds').innerHTML = box.odds.map((p, t) => p > 0.0004 ? tierPill(t, TIERS[t].label + ' ' + pct(p)) : '').join('');
  $('bbBoxFeat').textContent = box.feat + ' colour ×3';
  c.hidden = false; c.classList.remove('bb-in'); void c.offsetWidth; c.classList.add('bb-in');
  if (T >= 2) { SFX.reveal(T >= 4 ? 'secret' : 'rare'); flash(box.tcol, 0.3); }
}
const pct = p => (p * 100 >= 10 ? Math.round(p * 100) : p * 100 >= 1 ? (p * 100).toFixed(1) : (p * 100).toFixed(2)) + '%';
function openIt() {
  if (RO.st !== 'box') return; RO.st = 'shake'; RO.t = 0; SFX.rattle(RO.sp.r >= 4 ? 'secret' : RO.sp.r >= 2 ? 'rare' : 'common', 2); setMain('wait'); $('bbBoxCard').hidden = true;
}
function burst() {
  const sp = RO.sp, rc = TIERS[sp.r].rgb, first = !S.seen[sp.r]; S.seen[sp.r] = 1; if (better(sp, S.best)) S.best = sp;
  ME_P.last = { sp, t: now() }; ME_P.rolls = S.rolls; save();
  SFX.rip(); RO.lid = { x: RO.x, y: RO.y + BOX.h * OS, z: RO.z, vx: (Math.random() - .5) * 2, vy: 5, vz: 1.2, r: 0, vr: (Math.random() < .5 ? -1 : 1) * 8 };
  emit(RO.x, RO.y + 0.6, RO.z, 30 + sp.r * 16, rc, { speed: 2.6 + sp.r * 0.5, up: 1.6, g: 1, size: 0.06, life: 0.8 });
  emit(RO.x, RO.y + 0.6, RO.z, 60 + sp.r * 25, sp.r ? [rc, rc, [1, 1, 1]] : CONF, { kind: 1, speed: 2.4 + sp.r * 0.4, up: 4.5, life: 1.8, size: 0.06 });
  setTimeout(() => SFX.reveal(sp.r >= 4 ? 'secret' : sp.r >= 2 ? 'rare' : 'common'), 200);
  if (sp.r >= 2 || (first && sp.r >= 1)) {   // something to see: a flash, rings of sparks, the camera shakes, a banner
    flash(TIERS[sp.r].hex, 0.45 + sp.r * 0.08); SHAKE.k = 0.25 + sp.r * 0.12;
    for (let i = 0; i < 3 + sp.r; i++) setTimeout(() => emit(RO.x + (Math.random() - .5) * 3, RO.y + 1 + Math.random() * 2, RO.z + (Math.random() - .5) * 2, 40, [rc, [1, 1, 1]], { speed: 4, up: 2, g: 2, size: 0.07, life: 0.9 }), 120 * i);
    banner(first ? 'New rarity!' : TIERS[sp.r].label + '!', first ? TIERS[sp.r].label : sp.n || '', sp.r);
    if (sp.r >= 4) setTimeout(() => SFX.complete(), 500);
  } else if (first) banner('New rarity!', TIERS[sp.r].label, sp.r);
}
function showReveal() {
  const sp = RO.sp, c = $('bbCard'); c.style.setProperty('--t', TIERS[sp.r].hex);
  $('bbRarW').textContent = TIERS[sp.r].label; $('bbRarS').textContent = topWord(sp.sc); $('bbName').textContent = sp.n || '';
  $('bbWhy').innerHTML = rarest(sp).slice(0, 3).map(x => tierPill(x.tier, x.value + ' · 1 in ' + x.one.toLocaleString())).join('');
  $('bbSellP').textContent = priceOf(sp).toLocaleString();
  c.hidden = false; c.classList.remove('bb-in'); void c.offsetWidth; c.classList.add('bb-in'); setMain('hide');
}
function keepIt() {
  if (RO.st !== 'reveal') return; const sp = RO.sp; sp.id = S.next++; sp.t = Date.now(); S.inv.push(sp);
  if (better(sp, wornOf(sp.k))) { S.wear[sp.k] = sp.id; ME_P.wear[sp.k] = sp; }
  save(); SFX.coin(0.5); toast(S.wear[sp.k] === sp.id ? 'Kept · you\u2019re wearing it' : 'Kept'); endReveal();
  const b = $('bbInvBtn'); b.classList.remove('bb-bump'); void b.offsetWidth; b.classList.add('bb-bump');
}
function sellIt() {
  if (RO.st !== 'reveal') return; const sp = RO.sp; sp.id = S.next++; const i = placeOnShelf(sp, [RO.x, RO.y + 1.2, RO.z]);
  SFX.thump(); toast(i < 0 ? 'Queued for a shelf · ' + S.queue.length : 'On the shelf'); RO.flyOff = true; endReveal();
}
function endReveal() { $('bbCard').hidden = true; RO.st = 'out'; RO.t = 0; setMain('roll'); }
const hexRGB = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
function roTick(dt) {
  RO.t += dt;
  if (RO.st === 'drop' && RO.t > 0.55) { RO.st = 'box'; RO.t = 0; SFX.thump(); emit(RO.x, RO.y + 0.05, RO.z, 14, [[1, 1, 1]], { speed: 1.5, up: 0.7, size: 0.05, life: 0.5 }); setMain('open'); }
  if (RO.st === 'shake' && RO.t > 0.75) { const h = MESH.get(RO.sp.s); if (h && h.m !== undefined) { RO.st = 'pop'; RO.t = 0; burst(); } }
  if (RO.st === 'pop' && RO.t > 0.8) { RO.st = 'reveal'; RO.t = 0; showReveal(); }
  if (RO.st === 'out' && RO.t > 0.4) { RO.st = 'idle'; RO.flyOff = false; }
  if ((RO.st === 'shake' || RO.st === 'box') && (RO.hintT -= dt) < 0) { RO.hintT = RO.st === 'shake' ? 0.025 : 0.2; const c = RO.st === 'shake' ? TIERS[RO.sp.r].rgb : hexRGB(RO.box.tcol), a = Math.random() * TAU;
    emit(RO.x + Math.cos(a) * 0.3 * OS, RO.y + BOX.h * OS + 0.05, RO.z + Math.sin(a) * 0.3 * OS, 1, c, { speed: 0.3, up: 1.4, g: -0.5, size: 0.05, life: 0.9 }); }
  if (RO.st === 'drop') emit(RO.x + (Math.random() - .5) * 0.5, RO.y + 4 * Math.pow(1 - RO.t / 0.55, 2), RO.z, 2, hexRGB(RO.box.tcol), { speed: 0.3, up: 0.5, g: 0, size: 0.06, life: 0.5 });
  if ((RO.st === 'reveal' || RO.st === 'pop') && RO.sp.r >= 2 && Math.random() < RO.sp.r * 0.12) emit(RO.x + (Math.random() - .5), RO.y + 1 + Math.random() * 0.8, RO.z + (Math.random() - .5) * 0.6, 1, TIERS[RO.sp.r].rgb, { speed: 0.1, up: 0.5, g: 0, size: 0.06, life: 0.8 });
  if (RO.lid) { const l = RO.lid; l.vy -= 12 * dt; l.x += l.vx * dt; l.y += l.vy * dt; l.z += l.vz * dt; l.r += l.vr * dt; if (l.y < YY + 0.02) { l.y = YY + 0.02; l.vy = Math.abs(l.vy) > 1.5 ? -l.vy * 0.35 : 0; l.vx *= 0.6; l.vz *= 0.6; l.vr *= 0.5; } }
  if (RO.st !== 'idle') { P.mx = P.mz = 0; P.x = P.px = RO.x - RO.dx * 2; P.z = P.pz = RO.z - RO.dz * 2; }   // you stand behind your box
}
function drawRoll() {
  if (RO.st === 'idle') return; const t = RO.t, sp = RO.sp; let y = RO.y, rx = 0, rz = 0, s = OS; const yaw = 0.5;
  if (RO.st === 'drop') { const k = clamp(t / 0.55, 0, 1); y = RO.y + 4 * (1 - k) * (1 - k) + Math.abs(Math.sin(k * PI * 2)) * 0.15 * (1 - k); }
  if (RO.st === 'box') s *= 1 + Math.sin(now() * 6) * 0.025;
  if (RO.st === 'shake') { const f = 0.08 + t * 0.4; rz = Math.sin(t * 45) * f; rx = Math.cos(t * 37) * f * 0.6; y += Math.abs(Math.sin(t * 22)) * 0.1 * (0.5 + t); }
  if (RO.st === 'out') s *= 1 - ease(t / 0.4);
  if (RO.st === 'drop' || RO.st === 'box' || RO.st === 'shake') boxAt(RO.tex, RO.x, y, RO.z, yaw, s, rx, rz);
  else { if (s > 0.02) put(G.body, RO.tex, RO.x, RO.y, RO.z, yaw, s, 0, 0); if (RO.lid && s > 0.02) put(G.lid, RO.tex, RO.lid.x, RO.lid.y, RO.lid.z, yaw + RO.lid.r, OS, RO.lid.r * 0.6, 0); }
  if (RO.st === 'pop' || RO.st === 'reveal' || (RO.st === 'out' && !RO.flyOff)) {
    const k = RO.st === 'pop' ? t / 0.8 : 1, sz = entry('size', sp.k, sp.sz)[3], py = RO.y + 0.3 + ease(k) * 1.1 + (RO.st === 'reveal' ? Math.sin(now() * 2) * 0.05 : 0), ps = 2.3 * sz * back(k) * (RO.st === 'out' ? 1 - ease(t / 0.4) : 1);
    if (ps > 0.02) pieceDraw(sp, RO.x, py, RO.z, RO.st === 'pop' ? (1 - k) * (1 - k) * 16 + now() * 1.5 : now() * 1.5, ps, RO.st === 'pop' && k < 0.2); }
}
function pieceDraw(sp, x, y, z, yaw, s, flash_) {
  const h = MESH.get(sp.s); if (!h || h.m === undefined) { meshOf(sp); return false; }
  put(h.m, h.tex, x, y + h.dy * s / 2, z, yaw, s, 0, 0, sp.fin === 'prism' ? PRISM : null, h.glow || flash_ || sp.r >= 5, 'p' + sp.s); return true;
}
const wornOf = k => { const id = S.wear[k]; return id ? S.inv.find(s => s.id === id) : null; };

/* ---------------- the big moments: a flash, a banner, the camera shakes ---------------- */
const SHAKE = { k: 0 };
function flash(col, a) { const f = $('bbFlash'); f.style.background = col; f.style.setProperty('--a', a); f.classList.remove('is-on'); void f.offsetWidth; f.classList.add('is-on'); }
let bannerT = 0;
function banner(big, small, t) { const b = $('bbBanner'); b.style.setProperty('--t', TIERS[t].hex); $('bbBannerBig').textContent = big; $('bbBannerSmall').textContent = small; b.hidden = false; b.classList.remove('is-on'); void b.offsetWidth; b.classList.add('is-on'); clearTimeout(bannerT); bannerT = setTimeout(() => { b.hidden = true; }, 2300); }

/* ---------------- coins and words ---------------- */
let shownCoins = S.coins;
function addCoins(n) { S.coins = Math.max(0, S.coins + n); save(); if (n > 0) { const c = $('bbCoins'); c.classList.remove('bb-bump'); void c.offsetWidth; c.classList.add('bb-bump'); } upBadge(); }
function coinTick() { if (shownCoins === S.coins) return; const d = S.coins - shownCoins; shownCoins += Math.abs(d) < 4 ? d : Math.round(d * 0.25); $('bbCoinN').textContent = shownCoins.toLocaleString(); }
let toastT = 0; function toast(t) { const e = $('bbToast'); e.textContent = t; e.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('is-on'), 1800); }
const coinTag = n => `<span class="bb-price">${svgIcon('coin')}<b>${n.toLocaleString()}</b></span>`;
const tierPill = (t, txt) => `<span class="bb-tp" style="--t:${TIERS[t].hex}">${txt || TIERS[t].label}</span>`;
function broke() { SFX.deny(); const c = $('bbCoins'); c.classList.remove('bb-shake'); void c.offsetWidth; c.classList.add('bb-shake'); toast('Not enough coins'); }
function rarest(sp) { return TRAITS_OF(sp).map(([t, key]) => { const e = entry(t, sp.k, key), p = chance(t, sp.k, key); return { t, word: TRAIT_WORD[t], value: e ? e[1] : key, p, one: oneIn(p), tier: traitTier(p) }; }).sort((a, b) => a.p - b.p); }

/* ---------------- the main button: ROLL, then OPEN ---------------- */
function setMain(m) { const b = $('bbRoll'); b.dataset.m = m; b.hidden = m === 'hide'; $('bbRollW').textContent = m === 'open' ? 'Open' : 'Roll'; b.classList.toggle('is-wait', m === 'wait'); }
function mainPress() { initA(); if (RO.st === 'idle') roll(); else if (RO.st === 'box') openIt(); }
const initA = () => { try { if (typeof initAudio === 'function') initAudio(); } catch (e) {} };

/* ---------------- screens: items, upgrades, a person, the menu ---------------- */
const UI = { inv: false, up: false, who: false, menu: false, towns: false };
const busy = () => UI.inv || UI.up || UI.who || UI.menu || UI.towns;
function sheet(id, on) { const k = { bbInv: 'inv', bbUp: 'up', bbWho: 'who', bbMenu: 'menu', bbTowns: 'towns' }[id]; UI[k] = on; $(id).hidden = !on; if (on) SFX.tap(); if (!on && id === 'bbInv') $('bbDetail').hidden = true; }
function closeAll() { for (const id of ['bbInv', 'bbUp', 'bbWho', 'bbMenu', 'bbTowns']) if (!$(id).hidden) sheet(id, false); $('bbDetail').hidden = true; }
let invSort = 'new', io = null, sel = null;
function openInv() { closeAll(); sheet('bbInv', true); drawInv(); }
function drawInv() {
  const inv = S.inv.slice(); if (invSort === 'rare') inv.sort((a, b) => b.sc - a.sc); else inv.reverse();
  $('bbInvN').textContent = inv.length.toLocaleString(); document.querySelectorAll('#bbInv [data-sort]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sort === invSort));
  const counts = [0, 0, 0, 0, 0, 0]; inv.forEach(sp => counts[sp.r]++); $('bbInvTiers').innerHTML = counts.map((n, t) => n ? tierPill(t, TIERS[t].label + ' ' + n) : '').join('');
  const grid = $('bbGrid'); grid.innerHTML = ''; $('bbInvEmpty').hidden = inv.length > 0;
  if (io) io.disconnect(); io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); tilePic(e.target); } }), { root: grid, rootMargin: '200px' }) : null;
  for (const sp of inv.slice(0, 600)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'bb-tile'; b._sp = sp;
    b.innerHTML = `<span class="bb-tile-pic" style="--t:${TIERS[sp.r].hex}"></span><span class="bb-tile-n">${sp.n || ''}</span>${tierPill(sp.r)}${S.wear[sp.k] === sp.id ? `<span class="bb-pin">${svgIcon('checkmark')}</span>` : ''}`;
    b.addEventListener('click', ev => { ev.stopPropagation(); showDetail(sp); }); grid.appendChild(b); if (io) io.observe(b); else tilePic(b); }
}
function tilePic(b) { picOf(b._sp).then(c => { if (!c) return; const d = cnv(128, 128); d.getContext('2d').drawImage(c, 0, 0); const h = b.querySelector('.bb-tile-pic'); h.innerHTML = ''; h.appendChild(d); if (b._sp.n) b.querySelector('.bb-tile-n').textContent = b._sp.n; }); }
function showDetail(sp) {
  sel = sp; SFX.tap(); const d = $('bbDetail'); d.hidden = false; d.style.setProperty('--t', TIERS[sp.r].hex);
  $('bbDName').textContent = sp.n || '…'; $('bbDTier').innerHTML = `<span>${TIERS[sp.r].label}</span><b>${topWord(sp.sc)}</b>`;
  $('bbDTraits').innerHTML = rarest(sp).map(x => `<li><span class="bb-dw">${x.word}</span><b>${x.value}</b>${tierPill(x.tier, '1 in ' + x.one.toLocaleString())}</li>`).join('');
  const pic = $('bbDPic'); pic.innerHTML = '<span class="bb-spin"></span>'; picOf(sp).then(c => { if (!c || sel !== sp) return; const big = cnv(256, 256); big.getContext('2d').drawImage(c, 0, 0, 256, 256); pic.innerHTML = ''; pic.appendChild(big); $('bbDName').textContent = sp.n || ''; });
  const worn = S.wear[sp.k] === sp.id; $('bbDWearW').textContent = worn ? 'Take off' : 'Wear'; $('bbDWear').classList.toggle('is-on', worn);
  $('bbDSellP').textContent = priceOf(sp).toLocaleString();
}
function wearSel() { const sp = sel; if (!sp) return; if (S.wear[sp.k] === sp.id) { delete S.wear[sp.k]; delete ME_P.wear[sp.k]; } else { S.wear[sp.k] = sp.id; ME_P.wear[sp.k] = sp; meshOf(sp); } save(); showDetail(sp); drawInv(); }
function sellSel() { const sp = sel; if (!sp) return; const i = S.inv.indexOf(sp); if (i < 0) return; S.inv.splice(i, 1); if (S.wear[sp.k] === sp.id) { delete S.wear[sp.k]; delete ME_P.wear[sp.k]; }
  const k = placeOnShelf(sp, [P.x, P.y + 1.5, P.z]); save(); $('bbDetail').hidden = true; sel = null; drawInv(); toast(k < 0 ? 'Queued for a shelf · ' + S.queue.length : 'On the shelf'); }
// upgrades
const upCost = id => { const u = BB.UPGRADES.find(x => x.id === id), l = lvl(id); return l >= BB.MAX_LEVEL || (id === 'shelves' && openShelves() >= PR.shelvesMax) ? 0 : Math.round(u.base * Math.pow(u.grow, l) / 5) * 5; };
function openUp() { closeAll(); sheet('bbUp', true); drawUp(); }
function drawUp() {
  const bo = boxOddsNow(); $('bbUpBox').innerHTML = BB.BOX_TIERS.map((t, i) => bo[i] > 0.0004 ? `<span class="bb-tp" style="--t:${t[4]}">${t[1].replace(' Box', '')} ${pct(bo[i])}</span>` : '').join('');
  $('bbUpList').innerHTML = BB.UPGRADES.map(u => { const l = lvl(u.id), c = upCost(u.id), max = !c;
    return `<div class="bb-up"><span class="bb-up-ic">${svgIcon(u.icon)}</span><div class="bb-up-t"><b>${u.label}</b><span>${u.what}</span><span class="bb-meter"><i style="width:${l / BB.MAX_LEVEL * 100}%"></i></span></div>
      <button type="button" class="bb-btn bb-primary bb-up-buy${!max && S.coins < c ? ' is-broke' : ''}" data-up="${u.id}" ${max ? 'disabled' : ''}>${max ? 'Max' : coinTag(c)}</button></div>`; }).join('');
  $('bbUpList').querySelectorAll('[data-up]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); buyUp(b.dataset.up); }));
}
function buyUp(id) { const c = upCost(id); if (!c) return; if (S.coins < c) { broke(); return; } S.coins -= c; shownCoins = Math.min(shownCoins, S.coins); S.up[id] = lvl(id) + 1; save(); SFX.win();
  emit(P.x, P.y + 1.5, P.z, 50, CONF, { kind: 1, speed: 2.5, up: 4 }); if (id === 'shelves') { paintShelves(); fillFromQueue(); const s = SHELVES[openShelves() - 1]; emit(s.x + 0.5, YY + 1.5, s.z + 0.5, 60, CONF, { kind: 1, speed: 3, up: 5 }); flash('#9BE338', 0.25); } if (UI.up) drawUp(); upBadge(); }
function upBadge() { const any = BB.UPGRADES.some(u => { const c = upCost(u.id); return c && S.coins >= c; }); $('bbUpBtn').classList.toggle('is-ready', any); const nt = nextTown(); $('bbTownBtn').classList.toggle('is-ready', !!nt && S.coins >= nt.price); }

/* ---------------- towns: open the next one with coins, move your shop to any you've opened (the page loads it) ---------------- */
const nextTown = () => BB.TOWNS.find(t => !S.towns.includes(t.id));
function openTowns() { closeAll(); sheet('bbTowns', true); drawTowns(); }
function drawTowns() {
  const nt = nextTown(), list = $('bbTownList'); list.innerHTML = '';
  for (const t of BB.TOWNS) { const open = S.towns.includes(t.id), here = t.id === BB.TOWN.id, isNext = nt && t.id === nt.id, d = document.createElement('div');
    d.className = 'bb-town' + (open ? '' : ' is-locked') + (here ? ' is-here' : '');
    d.innerHTML = `<div class="bb-town-pic" style="background-image:url(/arcade/blind-box/towns/${t.id}.webp)"><span class="bb-town-n">${t.i + 1}</span>${open ? '' : `<span class="bb-town-lock">${svgIcon('lock')}</span>`}</div>
      <div class="bb-town-t"><b>${t.name}</b><span>${t.tag}</span>${t.i ? `<span class="bb-town-x">Sells for ×${t.mult}</span>` : ''}</div>
      ${here ? '<button type="button" class="bb-btn bb-here" disabled>You\u2019re here</button>' : open ? '<button type="button" class="bb-btn bb-primary" data-g-accent="lime" data-go>Move here</button>' : `<button type="button" class="bb-btn bb-primary${S.coins < t.price ? ' is-broke' : ''}" data-g-accent="yellow" data-buy ${isNext ? '' : 'disabled'}>${isNext ? '<span class="bb-unl">Unlock</span>' : ''}${coinTag(t.price)}</button>`}`;
    const go = d.querySelector('[data-go]'), buyB = d.querySelector('[data-buy]');
    if (go) go.addEventListener('click', ev => { ev.stopPropagation(); travel(t); });
    if (buyB) buyB.addEventListener('click', ev => { ev.stopPropagation(); if (S.coins < t.price) { broke(); return; } S.coins -= t.price; shownCoins = Math.min(shownCoins, S.coins); S.towns.push(t.id); save(); SFX.complete(); flash('#FFC833', 0.35); banner(t.name, 'Unlocked!', 4); drawTowns(); upBadge(); });
    list.appendChild(d); }
}
function travel(t) {   // the shelves and the queue come along; the page loads the new town
  S.town = t.id; S.arrive = true; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  SFX.win(); $('bbTravel').classList.add('is-on'); setTimeout(() => { location.href = location.pathname; }, 500);
}
// a person: what they wear
function openWho(e) {
  closeAll(); const p = e ? personOf(e) : ME_P, best = e ? p.best : S.best, wear = SLOTS.map(k => p.wear[k]).filter(Boolean);
  $('bbWhoName').textContent = p.name; $('bbWhoSub').textContent = (e ? p.rolls : S.rolls).toLocaleString() + ' rolls' + (best ? ' · best: ' + TIERS[best.r].label : '');
  const list = $('bbWhoList'); list.innerHTML = wear.length ? '' : '<p class="bb-muted">Wearing nothing yet</p>';
  for (const sp of wear) { const li = document.createElement('div'); li.className = 'bb-who-it'; const t = rarest(sp)[0];
    li.innerHTML = `<span class="bb-tile-pic" style="--t:${TIERS[sp.r].hex}"><span class="bb-spin"></span></span><div><b>${sp.n || entry('shape', sp.k, sp.sh)[1]}</b><span class="bb-who-pills">${tierPill(sp.r, TIERS[sp.r].label + ' · ' + topWord(sp.sc))}${tierPill(t.tier, t.value + ' · 1 in ' + t.one.toLocaleString())}</span></div>`;
    list.appendChild(li); picOf(sp, true).then(c => { if (!c) return; const d = cnv(128, 128); d.getContext('2d').drawImage(c, 0, 0); const h = li.querySelector('.bb-tile-pic'); h.innerHTML = ''; h.appendChild(d); if (sp.n) li.querySelector('b').textContent = sp.n; }); }
  sheet('bbWho', true);
}
function menu(on) { if (on === undefined) on = !UI.menu; closeAll(); sheet('bbMenu', on); if (on) syncSound(); }
function syncSound() { const on = opts.sound !== false; $('bbSoundW').textContent = on ? 'Sound on' : 'Sound off'; $('bbSoundI').innerHTML = svgIcon(on ? 'speaker' : 'speaker_mute'); }

/* ---------------- the camera: from above, closer while a box is out, shaking for the big ones ---------------- */
let camK = 0, POSE = null;
function cam(pose, dt, fx, fy, fz) {
  const want = RO.st !== 'idle' && RO.st !== 'out' ? 1 : 0; camK += (want - camK) * (1 - Math.exp(-4 * dt));
  const k = ease(camK), D0 = clamp(7 + LOBBY.camTarget() * 2.6, 11, 30), D = lerp(D0, 5.6, k), pitch = lerp(-0.95, -0.62, k), c = -pitch, cp = Math.cos(c), yaw = pose.yaw;
  let ax = fx, ay = fy, az = fz; if (RO.st !== 'idle') { ax = lerp(fx, RO.x + RO.dx * 1.25, k); az = lerp(fz, RO.z + RO.dz * 1.25, k); ay = lerp(fy, RO.y + 0.35, k); }
  SHAKE.k = Math.max(0, SHAKE.k - dt * 0.9); const sh = SHAKE.k * SHAKE.k, j = now() * 40;
  return POSE = { x: ax + Math.sin(yaw) * cp * D + Math.sin(j) * sh * 0.6, y: ay + Math.sin(c) * D + Math.cos(j * 1.3) * sh * 0.5, z: az + Math.cos(yaw) * cp * D + Math.sin(j * 0.7) * sh * 0.6, yaw, pitch };
}

/* ---------------- the prompt: the next locked shelf, opened where it stands ---------------- */
let near = null, promptKey = '', promptXY = [0, 0];
function nearShelf() { const n = openShelves(); if (n >= PR.shelvesMax || RO.st !== 'idle' || busy()) return null; const s = SHELVES[n], dx = P.x - (s.x + 0.5), dz = P.z - (s.z + 1.8); return dx * dx + dz * dz < 4.5 ? s : null; }
function promptTick() {
  const s = nearShelf(), el = $('bbPrompt'); near = s; if (!s) { el.hidden = true; return; }
  const c = upCost('shelves'), key = 'sh' + s.i + c + (S.coins >= c); if (key !== promptKey || el.hidden) { promptKey = key; $('bbPPriceN').textContent = c.toLocaleString(); $('bbPAct').classList.toggle('is-broke', S.coins < c); el.hidden = false; }
}
function placePrompt() {
  const el = $('bbPrompt'); if (el.hidden || !near) return; const p = LOBBY.spot(near.x + 0.5, YY + 2.6, near.z + 0.5); if (!p) return;
  const d = HUDS.d || 1, x = Math.round(p[0] / d), y = Math.round(p[1] / d); if (x !== promptXY[0] || y !== promptXY[1]) { promptXY = [x, y]; el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; }
}

/* ---------------- wiring the page ---------------- */
function bindUI() {
  document.querySelectorAll('#bb [data-i]').forEach(e => { e.innerHTML = svgIcon(e.getAttribute('data-i')); });
  const on = (id, f) => { const e = $(id); if (e) e.addEventListener('click', ev => { ev.stopPropagation(); initA(); f(ev); }); };
  on('bbRoll', mainPress); on('bbKeep', keepIt); on('bbSell', sellIt);
  on('bbInvBtn', () => UI.inv ? sheet('bbInv', false) : openInv()); on('bbUpBtn', () => UI.up ? sheet('bbUp', false) : openUp()); on('bbMeBtn', () => UI.who ? sheet('bbWho', false) : openWho(null));
  on('bbMenuBtn', () => menu()); on('bbResume', () => menu(false)); on('bbTownBtn', () => UI.towns ? sheet('bbTowns', false) : openTowns()); on('bbTownsX', () => sheet('bbTowns', false));
  on('bbInvX', () => sheet('bbInv', false)); on('bbUpX', () => sheet('bbUp', false)); on('bbWhoX', () => sheet('bbWho', false));
  on('bbDBack', () => { $('bbDetail').hidden = true; sel = null; SFX.tap(); }); on('bbDWear', wearSel); on('bbDSell', sellSel);
  on('bbPAct', () => buyUp('shelves'));
  on('bbSound', () => { opts.sound = opts.sound === false; try { saveOpts(); } catch (e) {} syncSound(); SFX.tap(); });
  document.querySelectorAll('#bbInv [data-sort]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); invSort = b.dataset.sort; SFX.tap(); drawInv(); }));
  for (const id of ['bbCtaChar', 'bbCtaPacks']) on(id, () => {});   // placeholders: where these go is still to be decided (the itch.io pages)
  addEventListener('keydown', e => { if (!busy()) return; if (e.code === 'Escape') { closeAll(); e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  $('bbCoinN').textContent = S.coins.toLocaleString(); queueUI(); upBadge(); setMain('roll');
  if (window.matchMedia && matchMedia('(pointer: coarse)').matches) document.body.classList.add('bb-touch');
  addEventListener('touchstart', e => { const t = e.changedTouches[0]; if (t && t.clientX < innerWidth * 0.4 && t.clientY > innerHeight * 0.35 && e.target.tagName === 'CANVAS') document.body.classList.add('bb-joy'); }, { passive: true });   // the engine's rule for where the stick starts
  addEventListener('touchend', e => { if (!e.touches.length) document.body.classList.remove('bb-joy'); }, { passive: true });
}

let lastT = 0;
return {
  start() {
    YY = LOBBY.Y; cuts(); for (const sp of S.inv) if (sp.r === undefined) finish(sp);
    B_SHELF = ID_OF[BB.TOWN.shelf[0]]; B_LOCK = ID_OF[BB.TOWN.shelf[1]];
    bindUI(); makeMeshes(); shelvesInit(); fillFromQueue();
    for (const k of SLOTS) { const sp = wornOf(k); if (sp) ME_P.wear[k] = sp; }
    ME_P.rolls = S.rolls;
    if (!S.towns.includes(BB.TOWN.id) && !new URLSearchParams(location.search).has('town')) S.towns.push(BB.TOWN.id);   // (a ?town= test visit opens nothing)
    if (S.arrive) { S.arrive = false; save(); setTimeout(() => { banner(BB.TOWN.name, 'Your shop moved here', BB.TOWN.i ? 4 : 1); SFX.complete(); }, 1500); }
    (document.fonts ? Promise.all([document.fonts.load('700 50px Fredoka'), document.fonts.load('800 20px "Schibsted Grotesk"')]) : Promise.resolve()).then(() => setTimeout(() => { paint(); LBL.clear(); }, 200)).catch(() => {});
    window.GrugBlindBox = { state: () => S, give: n => addCoins(n | 0), roll, open: openIt, keep: keepIt, sell: sellIt, RO, inv: openInv, up: openUp, who: openWho, people: () => PEOPLE, buyUp, towns: openTowns, travel: id => travel(BB.TOWNS.find(t => t.id === id)),
      grant: (n, boost) => { for (let i = 0; i < (n || 1); i++) { const sp = finish(rollSpec({ boost: boost || 1, name: 'Test' }, newSeed() + 'x' + i)); sp.id = S.next++; sp.t = Date.now(); S.inv.push(sp); } save(); },
      shelve: (n, boost) => { for (let i = 0; i < (n || 1); i++) { const sp = finish(rollSpec({ boost: boost || 1, name: 'Test' }, newSeed() + 's' + i)); sp.id = S.next++; placeOnShelf(sp); } },
      at: (x, z) => LOBBY.toSpot(x, YY, z), cuts: () => CUT, reset: () => { S = fresh(); save(); shownCoins = -1; }, ready: () => !!GA };
  },
  tick() {
    const dt = 0.05; coinTick();
    if (RO.st !== 'idle') roTick(dt);
    shopTick(dt);
    for (const e of LOBBY.NPCS) { if (!e.ready) continue; const p = personOf(e); if ((p.next -= dt) <= 0) { p.next = 10 + Math.random() * 22; npcRoll(e, p); } }
    const b = busy() || RO.st !== 'idle'; if (b !== document.body.classList.contains('bb-busy')) document.body.classList.toggle('bb-busy', b);
    promptTick();
  },
  click(x, y, hit) {
    if (RO.st === 'box') { openIt(); return; }
    if (hit && hit.who) { openWho(hit.who); return; }
    const p = LOBBY.spot(P.x, P.y + 1, P.z), d = HUDS.d || 1; if (p) { const dx = p[0] / d - x, dy = p[1] / d - y; if (dx * dx + dy * dy < 50 * 50) openWho(null); }
  },
  key(code) {
    if (code === 'KeyE' || code === 'Enter') { if (RO.st === 'reveal') keepIt(); else if (near) buyUp('shelves'); else mainPress(); return true; }
    if (code === 'KeyX' && RO.st === 'reveal') { sellIt(); return true; }
    if (code === 'KeyI' || code === 'KeyB') { UI.inv ? sheet('bbInv', false) : openInv(); return true; }
    if (code === 'KeyU') { UI.up ? sheet('bbUp', false) : openUp(); return true; }
    return false;
  },
  draw(partial, ex, ey, ez) {
    EX = ex; EY = ey; EZ = ez; const t = now(), dt = lastT ? Math.min(0.05, t - lastT) : 0.016; lastT = t; FD_ = dt;
    const pc = hsl2rgb((t * 0.25) % 1, 0.7, 0.75); PRISM[0] = 0.6 + pc[0] * 0.6; PRISM[1] = 0.6 + pc[1] * 0.6; PRISM[2] = 0.6 + pc[2] * 0.6;
    put(G.quad, G.posters.shop, 0.5, YY + 2.1, L.shelves.z - 2 + 0.03, 0, 3, 0, 0, null, true, 'ps');
    BB.TOWN.posters.forEach((p, i) => put(G.quad, G.posters.town[i], p[3], YY + p[4], p[5], p[6], 2.6, 0, 0, null, true, 'pt' + i));
    drawShelves(); drawRoll();
    // what everyone wears
    const myYaw = P.pbyaw == null ? P.yaw : lerpA(P.pbyaw, P.byaw, partial);
    for (const k of SLOTS) { const sp = ME_P.wear[k]; if (sp) wearDraw(sp, lerp(P.px, P.x, partial), lerp(P.py, P.y, partial), lerp(P.pz, P.z, partial), myYaw); }
    for (const e of LOBBY.NPCS) { if (!e.ready) continue; const dx = e.x - ex, dz = e.z - ez; if (dx * dx + dz * dz > 40 * 40) continue; const p = personOf(e);
      for (const k of SLOTS) { const sp = p.wear[k]; if (sp) wearDraw(sp, lerp(e.px, e.x, partial), lerp(e.py, e.y, partial), lerp(e.pz, e.z, partial), lerpA(e.pyaw, e.yaw, partial)); } }
    drawParts(dt);
  },
  hud(ctx, s) {
    placePrompt(); coinTickFx(FD_);
    const d = HUDS.d || 1, fs = Math.round(12 * d), tn = now();
    const lab = (name, last, x, y, z) => { const roll_ = last && tn - last.t < 7 ? last.sp : null; const l = headLabel(name, roll_ ? (last.bought ? 'Bought ' : '') + (roll_.n || TIERS[roll_.r].label) : '', roll_ ? roll_.r : 0, fs);
      const p = LOBBY.spot(x, y, z); if (!p) return; const X = Math.round(p[0] - l.w / 2), Yv = Math.round(p[1] - l.h); ctx.drawImage(l.c, X, Yv); LOBBY.ink(X, Yv, X + l.w, Yv + l.h); };
    for (const e of LOBBY.NPCS) { if (!e.ready) continue; const dx = e.x - P.x, dz = e.z - P.z; if (dx * dx + dz * dz > 24 * 24) continue; const p = personOf(e); lab(p.name, p.last, e.x, e.y + 2.3, e.z); }
    if (RO.st === 'idle') lab('You', ME_P.last, P.x, P.y + 2.3, P.z);
    for (let i = FLOATS.length - 1; i >= 0; i--) { const f = FLOATS[i]; f.t += 1 / 60; if (f.t > 1.4) { FLOATS.splice(i, 1); continue; }
      const p = LOBBY.spot(f.x, f.y + f.t * 1.2, f.z); if (!p) continue; const fz = Math.round(34 * d * f.big * (f.t < 0.15 ? 0.6 + f.t / 0.15 * 0.4 : 1)); ctx.font = `700 ${fz}px Fredoka, ui-rounded, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.globalAlpha = clamp(1.8 - f.t * 1.3, 0, 1); ctx.lineWidth = Math.max(4, fz * 0.18); ctx.strokeStyle = '#1F1A17'; ctx.strokeText(f.text, p[0], p[1]); ctx.fillStyle = f.col; ctx.fillText(f.text, p[0], p[1]);
      const w = fz * 4; LOBBY.ink(p[0] - w, p[1] - fz, p[0] + w, p[1] + fz); }
    ctx.globalAlpha = 1;
  },
  npc, cam, menu: () => { if (busy()) closeAll(); else menu(true); }, hideNames: true,
};
})();
