/* ---------------- words over the world: zone names from afar, floating +coins (on the HUD canvas) ---------------- */
const FLOATS = [];
const floatAt = (x, y, z, text, col) => { FLOATS.push({ x, y, z, text, col: col || '#FFC833', t: 0 }); if (FLOATS.length > 24) FLOATS.shift(); };
const ICON_IMG = {};
function iconImg(name, colour) { const k = name + colour; if (ICON_IMG[k]) return ICON_IMG[k]; const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" style="color:' + colour + '">' + (BB_ICONS[name] || '') + '</svg>'); return ICON_IMG[k] = im; }
const svgIcon = n => '<svg viewBox="0 0 16 16" aria-hidden="true">' + (BB_ICONS[n] || '') + '</svg>';
const ZLBL = [
  { name: 'Box Shop', icon: 'shop', at: () => [0.5, YY + 5.5, -40] },
  { name: 'Gallery', icon: 'star', at: () => [-39.5, YY + 5, -10] },
  { name: 'My Stall', icon: 'coins', at: () => [40.5, YY + 5, -10] },
  { name: 'Charm Rain', icon: 'gem', at: () => [-34.5, YY + 3, 29] },
];
const LBL = new Map();
function label(text, icon, fs) {
  const k = text + icon + fs; let l = LBL.get(k); if (l) return l;
  const c = cnv(4, 4); let x = c.getContext('2d'); const font = `800 ${fs}px "Schibsted Grotesk", system-ui, sans-serif`; x.font = font;
  const tw = Math.ceil(x.measureText(text).width), pad = Math.round(fs * 0.7), ic = icon ? Math.round(fs * 1.1) : 0, gap = icon ? Math.round(fs * 0.4) : 0, h = Math.round(fs * 2.1);
  c.width = pad * 2 + ic + gap + tw; c.height = h; x = c.getContext('2d'); x.font = font;
  x.fillStyle = '#FFFFFF'; rrect(x, 0, 0, c.width, h, h / 2); x.fill();
  const im = icon && iconImg(icon, '#1F1A17'); if (im && im.complete) x.drawImage(im, pad, (h - ic) / 2, ic, ic);
  x.fillStyle = '#1F1A17'; x.textBaseline = 'middle'; x.fillText(text, pad + ic + gap, h / 2 + 1);
  l = { c, w: c.width, h }; if (!icon || (im && im.complete)) LBL.set(k, l); return l;
}

/* ---------------- stations: what is where. The shop's stands and the Gallery's desk open their screens when you walk up;
   the rest show a prompt card with one button (E, a click or a tap) ---------------- */
const ST = [];
function stations() {
  YY = LOBBY.Y;
  L.shop.stands.forEach(([x, z], i) => ST.push({ kind: 'stand', i, x: x + 0.5, z: z + 2.3, r: 2.1, auto: 'shop', spot: [x + 0.5, YY + 1, z + 0.5] }));
  const [dx, dz] = L.gallery.desk; ST.push({ kind: 'desk', x: dx + 0.5, z: dz + 1.6, r: 1.8, auto: 'bag' });
  ST.push({ kind: 'gift', x: L.gift.x + 0.5, z: L.gift.z + 0.5, r: 2.4, at: [L.gift.x + 0.5, YY + 2.2, L.gift.z + 0.5] });
  L.stall.tables.forEach(([tx, tz, side], i) => ST.push({ kind: 'table', s: i, x: tx + 0.5, z: side === 's' ? tz + 2.7 : tz - 0.7, r: 2.1, at: [tx + 0.5, YY + 2.0, tz + 1] }));
  ST.push({ kind: 'till', x: L.stall.till[0] - 1.3, z: L.stall.till[1] + 0.5, r: 2.1, at: [L.stall.till[0] + 0.5, YY + 2.0, L.stall.till[1] + 0.5] });
  ST.push({ kind: 'board', x: L.stall.board[0] + 0.5, z: L.stall.board[1] + 3, r: 2.2, at: [L.stall.board[0] + 0.5, YY + 2.4, L.stall.board[1] + 1.5] });
  ST.push({ kind: 'rain', x: L.rain.pad[0] + 0.5, z: L.rain.pad[1] + 0.5, r: 1.9, at: [L.rain.pad[0] + 0.5, YY + 2.0, L.rain.pad[1] + 0.5] });
}
const busy = () => OPEN.on || RAIN.on || RES.on || MENU.on || SHOP.on || BAG.on;
let near = null, promptKey = '', armed = true, lastStand = 2;
function nearest() {
  let best = null, bd = 1e9; for (const s of ST) { const dx = P.x - s.x, dz = P.z - s.z, d = dx * dx + dz * dz; if (d < s.r * s.r && d < bd && Math.abs(P.y - YY) < 2) { bd = d; best = s; } } return best;
}
function offer(s) {
  const sh = S.shop, sc = STALL_COLS;
  switch (s.kind) {
    case 'gift': return S.daily === today() ? { name: 'Free box', info: 'Back tomorrow' } : { name: 'Free box', info: 'One a day', act: 'Open', acc: 'lime' };
    case 'table': { const nm = ['Teal', 'Pink', 'Purple', 'Blue'][s.s] + ' table', acc = ['teal', 'pink', 'purple', 'blue'][s.s];
      if (!sh.open[s.s]) return { name: nm, act: 'Unlock', price: PR.tables[s.s], acc };
      if (sh.stock[s.s] >= PR.crateN) return { name: nm, info: 'Full' };
      return { name: nm, info: sh.stock[s.s] + ' / ' + PR.crateN, act: 'Stock up', price: PR.crate, acc }; }
    case 'till': return sh.till > 0 ? { name: 'Till', act: 'Collect', price: sh.till, acc: 'yellow', give: true } : { name: 'Till', info: 'Empty' };
    case 'board': return sh.sign >= PR.sign.length ? { name: 'Shop sign', info: 'Biggest' } : { name: 'Bigger sign', info: 'More customers', act: 'Upgrade', price: PR.sign[sh.sign], acc: 'orange' };
    case 'rain': return { name: 'Charm Rain', info: S.best ? 'Best ' + S.best : '30 seconds', act: 'Play', acc: 'lime' };
  }
  return null;
}
function act(s) {
  if (!s) return; const o = offer(s); if (!o || !o.act) return; const sh = S.shop;
  if (o.price && !o.give && S.coins < o.price) { broke(); return; }
  SFX.tap();
  switch (s.kind) {
    case 'gift': S.daily = today(); save(); startOpen({ id: 'gift', name: 'Free gift', boost: 2.2, price: 0, gift: true }, [L.gift.x + 0.5, YY + 1, L.gift.z + 0.5]); break;
    case 'table': addCoins(-o.price); if (!sh.open[s.s]) { sh.open[s.s] = 1; emit(s.at[0], YY + 1.2, s.at[2], 26, CONF, { kind: 1, speed: 2, up: 3 }); }
      else { sh.stock[s.s] = PR.crateN; SFX.thump(); emit(s.at[0], YY + 1.3, s.at[2], 14, [[1, 1, 1], [1, 0.78, 0.2]], { speed: 1.5 }); } save(); break;
    case 'till': { const n = sh.till; sh.till = 0; addCoins(n); flyCoins(s.at[0], YY + 1.1, s.at[2], Math.min(14, 4 + (n / 40 | 0))); SFX.coin(1.4); for (let i = 0; i < 3; i++) setTimeout(() => SFX.coin(0.8), 120 + i * 90); floatAt(s.at[0], YY + 2.4, s.at[2], '+' + n); save(); break; }
    case 'board': addCoins(-o.price); sh.sign++; SFX.win(); emit(s.at[0], s.at[1], s.at[2], 30, CONF, { kind: 1, speed: 2, up: 2 }); save(); break;
    case 'rain': startRain(); break;
  }
  promptKey = '';
}
function broke() { SFX.deny(); const c = $('bbCoins'); c.classList.remove('bb-shake'); void c.offsetWidth; c.classList.add('bb-shake'); toast('Not enough coins'); }

/* ---------------- coins ---------------- */
let shownCoins = S.coins;
function addCoins(n) { S.coins = Math.max(0, S.coins + n); save(); if (n > 0) { const c = $('bbCoins'); c.classList.remove('bb-bump'); void c.offsetWidth; c.classList.add('bb-bump'); } refreshPrices(); }
function coinTick() { if (shownCoins === S.coins) return; const d = S.coins - shownCoins; shownCoins += Math.abs(d) < 4 ? d : Math.round(d * 0.25); $('bbCoinN').textContent = shownCoins.toLocaleString(); }
let toastT = 0; function toast(t) { const e = $('bbToast'); e.textContent = t; e.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('is-on'), 1800); }
const coinTag = n => `<span class="bb-price">${svgIcon('coin')}<b>${n.toLocaleString()}</b></span>`;
const tierPill = (t, txt) => `<span class="bb-tp" style="--t:${TIERS[t].hex}">${txt || TIERS[t].label}</span>`;

/* ---------------- the Box Shop screen ---------------- */
const SHOP = { on: false, sel: 0 };
const ACC_OF = { plain: 'lime', deluxe: 'purple', limited: 'yellow' }, TIER_WORD = { plain: 'Box', deluxe: 'Deluxe', limited: 'Limited' };
function openShop(at) {
  if (Date.now() > Math.min(...BOXES.map(b => b.ends))) { BOXES = boxesNow(); tidyPools(); G.boxTex = new Map(); }
  SHOP.on = true; hidePrompt(); const list = $('bbShopList'); list.innerHTML = '';
  BOXES.forEach((box, i) => list.appendChild(boxCard_(box, i)));
  $('bbDots').innerHTML = BOXES.map((b, i) => `<i data-n="${i}"></i>`).join('');
  $('bbShop').hidden = false; SFX.tap();
  requestAnimationFrame(() => { goCard(at === undefined ? SHOP.sel : at, true); });
}
function closeShop() { if (!SHOP.on) return; SHOP.on = false; $('bbShop').hidden = true; SFX.tap(); }
function boxCard_(box, i) {
  const el = document.createElement('article'); el.className = 'bb-box'; el.setAttribute('data-g-accent', ACC_OF[box.tier]); el.dataset.i = i;
  const odds = oddsOf(box), feat = BB.PALETTES.find(p => p.id === box.feat[3]), focus = box.focus ? BB.KINDS.find(k => k[0] === box.focus)[1] : 'Everything';
  el.innerHTML = `<div class="bb-box-top"><span class="bb-box-art"></span>${box.tier !== 'plain' ? `<span class="bb-flag">${TIER_WORD[box.tier]}<b>${box.tier === 'limited' ? 'Ends in ' + fmtTime(box.ends - Date.now()) : 'New every 6 hours'}</b></span>` : ''}</div>
    <h3 class="bb-box-name">${box.name}</h3><p class="bb-box-sub">${focus} · ${feat.label} colours</p>
    <div class="bb-odds6">${odds.map((p, t) => p > 0.0005 ? tierPill(t, TIERS[t].label + ' ' + (p * 100 >= 10 ? Math.round(p * 100) : (p * 100).toFixed(1)) + '%') : '').join('')}</div>
    <p class="bb-next">Next open: one of these six</p>
    <div class="bb-six"></div><p class="bb-pick"></p>
    <button class="bb-btn bb-primary bb-buy" type="button">Open ${coinTag(box.price)}</button>`;
  const art = boxCard(box, 220); art.className = 'bb-art'; el.querySelector('.bb-box-art').appendChild(art);
  el.querySelector('.bb-buy').addEventListener('click', ev => { ev.stopPropagation(); buyBox(box); });
  fillSix(el, box);
  return el;
}
function fillSix(el, box) {
  const six = el.querySelector('.bb-six'), pick = el.querySelector('.bb-pick'), pool = poolOf(box); six.innerHTML = '';
  pool.forEach((sp, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'bb-slot'; b.style.setProperty('--t', TIERS[sp.r].hex);
    b.innerHTML = `<span class="bb-slot-pic"><span class="bb-spin"></span></span><span class="bb-slot-t">${TIERS[sp.r].label}</span>`;
    b.addEventListener('click', ev => { ev.stopPropagation(); SFX.tap(); six.querySelectorAll('.bb-slot').forEach(x => x.classList.toggle('is-on', x === b)); pick.innerHTML = slotWords(sp); });
    six.appendChild(b); });
  pick.innerHTML = '<span class="bb-muted">Tap one to see what makes it rare</span>';
  el._pool = pool; el._filled = false;
}
function slotWords(sp) { const t = rarest(sp).slice(0, 3); return `<b>${sp.n || entry('shape', sp.k, sp.sh)[1]}</b> ` + t.map(x => tierPill(x.tier, x.value + ' · 1 in ' + x.one)).join(''); }
function fillPics(el) {   // the six pictures, made as the card comes into view
  if (!el || el._filled) return; el._filled = true; const slots = el.querySelectorAll('.bb-slot-pic');
  el._pool.forEach((sp, k) => picOf(sp).then(c => { if (!c || !slots[k].isConnected) return; const d = cnv(128, 128); d.getContext('2d').drawImage(c, 0, 0); slots[k].innerHTML = ''; slots[k].appendChild(d); }));
}
function goCard(i, instant) {
  const list = $('bbShopList'), cards = list.children; i = clamp(i, 0, cards.length - 1); SHOP.sel = i; SHOP.moving = performance.now(); const c = cards[i]; if (!c) return;
  list.scrollTo({ left: c.offsetLeft - (list.clientWidth - c.clientWidth) / 2, behavior: instant ? 'auto' : 'smooth' });
  [...cards].forEach((x, k) => { if (Math.abs(k - i) <= 1) fillPics(x); }); $('bbDots').querySelectorAll('i').forEach((d, k) => d.classList.toggle('is-on', k === i));
}
function markCard(force) {
  if (!force && performance.now() - (SHOP.moving || 0) < 700) { setTimeout(() => markCard(), 300); return; }
  const list = $('bbShopList'), mid = list.scrollLeft + list.clientWidth / 2; let best = 0, bd = 1e9;
  [...list.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
  SHOP.sel = best; [...list.children].forEach((c, i) => { if (Math.abs(i - best) <= 1) fillPics(c); });
  $('bbDots').querySelectorAll('i').forEach((d, i) => d.classList.toggle('is-on', i === best));
}
function refreshPrices() { if (!SHOP.on) return; $('bbShopList').querySelectorAll('.bb-box').forEach(el => { const b = BOXES[+el.dataset.i]; el.querySelector('.bb-buy').classList.toggle('is-broke', !!b && S.coins < b.price); }); }
function buyBox(box) {
  if (S.coins < box.price) { broke(); return; }
  const st = ST.find(s => s.kind === 'stand' && s.i === lastStand) || ST.find(s => s.kind === 'stand');
  closeShop(); addCoins(-box.price); startOpen(box, st.spot);
}

/* ---------------- the Collection screen: every piece you have; tap one to see why it's rare ---------------- */
const BAG = { on: false, sort: 'new', sel: null };
function rarest(sp) {   // its traits, rarest first: { word, value, p, one, tier }
  return TRAITS_OF(sp).map(([t, key]) => { const e = entry(t, sp.k, key), p = chance(t, sp.k, key); return { t, word: TRAIT_WORD[t], value: e ? e[1] : key, p, one: oneIn(p), tier: traitTier(p) }; }).sort((a, b) => a.p - b.p);
}
let io = null;
function openBag() {
  BAG.on = true; hidePrompt(); $('bbBag').hidden = false; $('bbDetail').hidden = true; SFX.tap(); drawBag();
}
function closeBag() { if (!BAG.on) return; BAG.on = false; $('bbBag').hidden = true; $('bbDetail').hidden = true; SFX.tap(); }
function drawBag() {
  const inv = S.inv.slice(); if (BAG.sort === 'rare') inv.sort((a, b) => b.sc - a.sc); else inv.reverse();
  $('bbBagN').textContent = inv.length.toLocaleString() + (inv.length === 1 ? ' piece' : ' pieces');
  document.querySelectorAll('#bbBag [data-sort]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sort === BAG.sort));
  const counts = [0, 0, 0, 0, 0, 0]; inv.forEach(sp => counts[sp.r]++);
  $('bbBagTiers').innerHTML = counts.map((n, t) => n ? tierPill(t, TIERS[t].label + ' ' + n) : '').join('');
  const grid = $('bbGrid'); grid.innerHTML = ''; $('bbBagEmpty').hidden = inv.length > 0;
  if (io) io.disconnect(); io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); tilePic(e.target); } }), { root: grid, rootMargin: '200px' }) : null;
  for (const sp of inv.slice(0, 600)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'bb-tile'; b.style.setProperty('--t', TIERS[sp.r].hex); b._sp = sp;
    b.innerHTML = `<span class="bb-tile-pic"></span><span class="bb-tile-n">${sp.n || ''}</span>${tierPill(sp.r)}${S.pins.includes(sp.id) ? `<span class="bb-pin">${svgIcon('star')}</span>` : ''}`;
    b.addEventListener('click', ev => { ev.stopPropagation(); showDetail(sp); }); grid.appendChild(b); if (io) io.observe(b); else tilePic(b); }
}
function tilePic(b) { picOf(b._sp).then(c => { if (!c) return; const d = cnv(128, 128); d.getContext('2d').drawImage(c, 0, 0); const h = b.querySelector('.bb-tile-pic'); h.innerHTML = ''; h.appendChild(d); if (b._sp.n) b.querySelector('.bb-tile-n').textContent = b._sp.n; }); }
function showDetail(sp) {
  BAG.sel = sp; SFX.tap(); const d = $('bbDetail'); d.hidden = false; d.setAttribute('data-g-accent', TIERS[sp.r].acc);
  $('bbDName').textContent = sp.n || '…'; $('bbDTier').innerHTML = `<span>${TIERS[sp.r].label}</span><b>${topWord(sp.sc)}</b>`; $('bbDTier').style.setProperty('--t', TIERS[sp.r].hex);
  $('bbDFrom').textContent = 'From ' + (sp.box || 'a box') + ' · #' + sp.id;
  $('bbDTraits').innerHTML = rarest(sp).map(x => `<li><span class="bb-dw">${x.word}</span><b>${x.value}</b>${tierPill(x.tier, '1 in ' + x.one.toLocaleString())}</li>`).join('');
  const pic = $('bbDPic'); pic.innerHTML = '<span class="bb-spin"></span>'; picOf(sp).then(c => { if (!c || BAG.sel !== sp) return; const big = cnv(256, 256), x = big.getContext('2d'); x.imageSmoothingEnabled = true; x.drawImage(c, 0, 0, 256, 256); pic.innerHTML = ''; pic.appendChild(big); $('bbDName').textContent = sp.n || ''; });
  const pinned = S.pins.includes(sp.id); $('bbDPinW').textContent = pinned ? 'In the Gallery' : 'Show in the Gallery'; $('bbDPin').classList.toggle('is-on', pinned);
  $('bbDSellP').innerHTML = coinTag(PR.sell[sp.r]);
}
function pinSel() { const sp = BAG.sel; if (!sp) return; const i = S.pins.indexOf(sp.id); if (i >= 0) S.pins.splice(i, 1); else { S.pins.push(sp.id); if (S.pins.length > 20) S.pins.shift(); } save(); showDetail(sp); galleryDirty = true; }
function sellSel() { const sp = BAG.sel; if (!sp) return; const i = S.inv.indexOf(sp); if (i < 0) return; S.inv.splice(i, 1); const p = S.pins.indexOf(sp.id); if (p >= 0) S.pins.splice(p, 1); addCoins(PR.sell[sp.r]); SFX.coin(1); save(); $('bbDetail').hidden = true; BAG.sel = null; galleryDirty = true; drawBag(); toast('Sold for ' + PR.sell[sp.r]); }

/* ---------------- opening a box ---------------- */
const OPEN = { on: false };
function startOpen(box, spot) {
  const pool = box.gift ? [0, 1, 2, 3, 4, 5].map(i => finish(rollSpec(box, newSeed() + '-g' + i))) : poolOf(box), k = Math.floor(Math.random() * 6), sp = Object.assign({}, pool[k]);
  if (!box.gift) { S.pools[box.id] = null; delete S.pools[box.id]; }   // a new six for next time
  S.opened++; save(); meshOf(sp);
  const sx = spot[0], sz = spot[2], d = [0, 1];
  Object.assign(OPEN, { on: true, box, sp, st: 'drop', t: 0, taps: 0, x: sx, y: spot[1], z: sz, lid: null, shown: false, hintT: 0, tex: box.gift ? G.gift : boxTexOf(box),
    cam: { x: sx, y: YY + 2.2, z: sz + 2.7, yaw: 0, pitch: -0.12 }, stand: [sx, sz + 1.7] });
  $('bbCard').hidden = true; $('bbTap').hidden = true; hidePrompt();
}
function tapOpen() {
  if (!OPEN.on) return;
  if (OPEN.st === 'idle') { if (OPEN.taps >= 2 && !(MESH.get(OPEN.sp.s) && MESH.get(OPEN.sp.s).m !== undefined)) { meshOf(OPEN.sp); return; }   // still being made: one more moment
    OPEN.taps++; $('bbTap').hidden = true;
    if (OPEN.taps < 3) { OPEN.st = 'shake'; OPEN.t = 0; SFX.rattle(OPEN.sp.r >= 4 ? 'secret' : OPEN.sp.r >= 2 ? 'rare' : 'common', OPEN.taps); }
    else { OPEN.st = 'pop'; OPEN.t = 0; reveal(); } }
  else if (OPEN.st === 'show') doneOpen();
}
function reveal() {
  const sp = OPEN.sp, rc = TIERS[sp.r].rgb; sp.id = S.next++; sp.t = Date.now(); S.inv.push(sp); save(); galleryDirty = true;
  SFX.rip(); OPEN.lid = { x: OPEN.x, y: OPEN.y + BOX.h * OS, z: OPEN.z, vx: (Math.random() - .5) * 1.4, vy: 4.2, vz: -0.8, r: 0, vr: (Math.random() < .5 ? -1 : 1) * 7 };
  emit(OPEN.x, OPEN.y + BOX.h * OS, OPEN.z, 20 + sp.r * 14, rc, { speed: 2.4 + sp.r * 0.3, up: 1.5, g: 1, size: 0.05, life: 0.7 });
  emit(OPEN.x, OPEN.y + 0.45, OPEN.z, 50 + sp.r * 18, sp.r ? [rc, rc, [1, 1, 1]] : CONF, { kind: 1, speed: 2.2, up: 4, life: 1.6, size: 0.05 });
  setTimeout(() => SFX.reveal(sp.r >= 4 ? 'secret' : sp.r >= 2 ? 'rare' : 'common'), 260);
}
function showCard() {
  const sp = OPEN.sp, card = $('bbCard'); card.setAttribute('data-g-accent', TIERS[sp.r].acc);
  $('bbRar').style.setProperty('--t', TIERS[sp.r].hex); $('bbRarW').textContent = TIERS[sp.r].label; $('bbRarS').textContent = topWord(sp.sc);
  $('bbName').textContent = sp.n || ''; $('bbWhy').innerHTML = rarest(sp).slice(0, 2).map(x => tierPill(x.tier, x.value + ' · 1 in ' + x.one.toLocaleString())).join('');
  $('bbAgain').hidden = !!OPEN.box.gift; $('bbAgainP').textContent = (OPEN.box.price || 0).toLocaleString();
  card.hidden = false; card.classList.remove('g-pop'); void card.offsetWidth; card.classList.add('g-pop');
  if (sp.r >= 4) setTimeout(() => { SFX.complete(); emit(OPEN.x, OPEN.y + 1, OPEN.z, 120, CONF, { kind: 1, speed: 3, up: 5, life: 2 }); }, 600);
}
function doneOpen() { if (!OPEN.on) return; SFX.tap(); OPEN.st = 'out'; OPEN.t = 0; $('bbCard').hidden = true; }
function againOpen() { if (!OPEN.on || OPEN.box.gift) return; const box = BOXES.find(b => b.id === OPEN.box.id) || OPEN.box; if (S.coins < box.price) { broke(); return; } SFX.tap(); addCoins(-box.price); startOpen(box, [OPEN.x, OPEN.y, OPEN.z]); }
function openTick(dt) {
  const O = OPEN; O.t += dt;
  if (O.st === 'drop' && O.t > 0.5) { O.st = 'idle'; O.t = 0; SFX.thump(); emit(O.x, O.y + 0.05, O.z, 10, [[1, 1, 1]], { speed: 1.2, up: 0.6, size: 0.04, life: 0.5 }); $('bbTap').hidden = false; }
  if (O.st === 'shake' && O.t > 0.6) { O.st = 'idle'; O.t = 0; $('bbTap').hidden = false; }
  if (O.st === 'pop' && O.t > 0.8 && !O.shown) { O.shown = true; O.st = 'show'; showCard(); }
  if (O.st === 'out' && O.t > 0.45) { O.on = false; promptKey = ''; }
  if ((O.st === 'shake' || (O.st === 'idle' && O.taps > 0)) && (O.hintT -= dt) < 0) {   // light leaking out: the tier's colour
    O.hintT = O.st === 'shake' ? 0.03 : 0.16; const c = TIERS[O.sp.r].rgb, a = Math.random() * TAU;
    emit(O.x + Math.cos(a) * 0.26 * OS, O.y + BOX.h * OS + 0.02, O.z + Math.sin(a) * 0.26 * OS, 1, c, { speed: 0.25, up: 1.2, g: -0.5, size: O.sp.r ? 0.05 : 0.035, life: 0.9 }); }
  if (O.st === 'show' && O.sp.r >= 2 && Math.random() < O.sp.r * 0.1) emit(O.x + (Math.random() - .5) * 0.8, O.y + 0.8 + Math.random() * 0.6, O.z + (Math.random() - .5) * 0.6, 1, TIERS[O.sp.r].rgb, { speed: 0.1, up: 0.4, g: 0, size: 0.05, life: 0.8 });
  if (O.lid) { const l = O.lid; l.vy -= 12 * dt; l.x += l.vx * dt; l.y += l.vy * dt; l.z += l.vz * dt; l.r += l.vr * dt; if (l.y < YY + 0.02) { l.y = YY + 0.02; l.vy = Math.abs(l.vy) > 1.5 ? -l.vy * 0.35 : 0; l.vx *= 0.6; l.vz *= 0.6; l.vr *= 0.5; } }
  P.x = P.px = O.stand[0]; P.z = P.pz = O.stand[1]; P.mx = P.mz = 0;
}
function drawOpen() {
  const O = OPEN, t = O.t, sp = O.sp; let y = O.y, rx = 0, rz = 0, s = 1; const yaw = 0.35;
  if (O.st === 'drop') { const k = clamp(t / 0.5, 0, 1); y = O.y + 0.9 * (1 - k) * (1 - k) + Math.abs(Math.sin(k * PI * 2)) * 0.12 * (1 - k); }
  if (O.st === 'idle') s = 1 + Math.sin(now() * 6) * 0.015 * (1 + O.taps);
  if (O.st === 'shake') { const k = 1 - t / 0.6, f = (0.18 + O.taps * 0.08) * k; rz = Math.sin(t * 38) * f; rx = Math.cos(t * 31) * f * 0.6; y += Math.abs(Math.sin(t * 19)) * 0.07 * k; }
  if (O.st === 'out') s = 1 - ease(t / 0.45) * 0.9;
  s *= OS;
  if (O.st === 'drop' || O.st === 'idle' || O.st === 'shake') boxAt(O.tex, O.x, y, O.z, yaw, s, rx, rz);
  else { put(G.body, O.tex, O.x, O.y, O.z, yaw, s, 0, 0); if (O.lid) put(G.lid, O.tex, O.lid.x, O.lid.y, O.lid.z, yaw + O.lid.r, OS, O.lid.r * 0.6, 0); }
  if (O.st === 'pop' || O.st === 'show' || O.st === 'out') {
    const k = O.st === 'pop' ? t / 0.8 : 1, sz = entry('size', sp.k, sp.sz)[3], py = O.y + 0.25 + ease(k) * 0.95 + (O.st === 'show' ? Math.sin(now() * 2) * 0.04 : 0), ps = 1.15 * sz * back(k) * (O.st === 'out' ? 1 - ease(t / 0.45) : 1);
    const spin = O.st === 'pop' ? (1 - k) * (1 - k) * 14 + now() * 1.4 : now() * 1.4;
    if (ps > 0.01) pieceDraw(sp, O.x, py, O.z, spin, ps, O.st === 'pop' && k < 0.25); }
}
const PRISM = [0, 0, 0];
function pieceDraw(sp, x, y, z, yaw, s, flash) {   // y: its bottom
  const h = MESH.get(sp.s); if (!h || h.m === undefined) return false;
  let tint = null; if (sp.fin === 'prism') { const c = hsl2rgb((now() * 0.25) % 1, 0.7, 0.75); PRISM[0] = 0.6 + c[0] * 0.6; PRISM[1] = 0.6 + c[1] * 0.6; PRISM[2] = 0.6 + c[2] * 0.6; tint = PRISM; }
  put(h.m, h.tex, x, y + h.dy * s / 2, z, yaw, s, 0, 0, tint, h.glow || flash || sp.r >= 5, 'p' + sp.s); return true;
}

/* ---------------- the Gallery: pinned pieces first, then your rarest ---------------- */
let galleryDirty = true, SHOW = [];
const SLOTS = [];
function gallerySlots() { const g = L.gallery; for (let i = 0; i < 12; i++) SLOTS.push({ x: g.x0 + 3 + i * 2 + 0.5, y: YY + 1, z: g.z0 + 1.5, big: 1.25 }); for (const [x, z] of g.podiums) SLOTS.push({ x: x + 0.5, y: YY + 1.5, z: z + 0.5, big: 2.3, pad: true }); }
function drawGallery() {
  const g = L.gallery; if (EX < g.x0 - 30 || EX > g.x1 + 30 || EZ < g.z0 - 30 || EZ > g.z1 + 40) return;
  if (galleryDirty) { galleryDirty = false; const byId = new Map(S.inv.map(sp => [sp.id, sp])), pins = S.pins.map(id => byId.get(id)).filter(Boolean), rest = S.inv.filter(sp => !S.pins.includes(sp.id)).sort((a, b) => b.sc - a.sc); SHOW = pins.concat(rest).slice(0, SLOTS.length); }
  const t = now(); SHOW.forEach((sp, i) => { const sl = SLOTS[i]; if (sl.pad || i < 12) put(G.flat, G.white, sl.x, sl.y + 0.01, sl.z, 0, sl.pad ? 0.95 : 0.8, 0, 0, TIERS[sp.r].rgb, true, 'gp' + i);   // a pad of its tier's colour
    if (!meshOf(sp)) return; pieceDraw(sp, sl.x, sl.y + 0.03, sl.z, t * 0.6 + i, sl.big * entry('size', sp.k, sp.sz)[3] * 0.9); });
}

/* ---------------- My Stall: tables, customers, the till ---------------- */
const CUST = new Map(); let custT = 6, shoppers = 0;
const STP = { out: [L.stall.x0 - 2.5, 0.5], in: [L.stall.x0 + 2.5, 0.5], till: [L.stall.till[0] - 1.2, L.stall.till[1] + 0.5], road: [12.5, 0.5], south: [0.5, 12.5], back: [5, 18] };   // by the roads, round the gardens
const standOf = i => { const [tx, tz, side] = L.stall.tables[i]; return [tx + 0.5, side === 's' ? tz + 2.6 : tz - 0.6]; };
function stallTick(dt) {
  custT -= dt; const sh = S.shop, stocked = [0, 1, 2, 3].filter(i => sh.open[i] && sh.stock[i] > 0);
  if (custT <= 0) { custT = BB.CUSTOMER_GAP[Math.min(sh.sign, 3)] * (0.75 + Math.random() * 0.5);
    if (stocked.length && shoppers < 3) { const free = LOBBY.NPCS.filter(e => e.ready && !e.sit && !CUST.get(e)); if (free.length) { const e = free[(Math.random() * free.length) | 0], i = stocked[(Math.random() * stocked.length) | 0];
      CUST.set(e, { st: 'in', table: i, path: [STP.south, STP.road, STP.out, STP.in, standOf(i)], n: 0, wait: 0, stuck: 0, carry: -1 }); shoppers++; } } }
}
function npc(e) {
  const c = CUST.get(e); if (!c) return false;
  if (c.wait > 0) { c.wait--; if (c.face !== undefined) e.yaw += angD(e.yaw, c.face) * 0.2; LOBBY.move(e, 0, 0, false); return true; }
  const p = c.path[c.n]; if (!p) return arrive(e, c);
  const dx = p[0] - e.x, dz = p[1] - e.z, d = Math.sqrt(dx * dx + dz * dz);
  if (d < 0.4) { c.n++; c.stuck = 0; if (c.n >= c.path.length) return arrive(e, c); return true; }
  const k = 0.55 / d; LOBBY.move(e, dx * k, dz * k, false);
  if (++c.stuck > 220) { e.x = e.px = p[0]; e.z = e.pz = p[1]; c.stuck = 0; }
  return true;
}
function arrive(e, c) {
  const sh = S.shop;
  if (c.st === 'in') {
    if (sh.stock[c.table] > 0) { sh.stock[c.table]--; c.carry = c.table; save(); c.face = L.stall.tables[c.table][2] === 's' ? 0 : PI; c.wait = 18; c.st = 'pay'; c.path = [STP.till]; c.n = 0; }
    else { const other = [0, 1, 2, 3].filter(i => sh.open[i] && sh.stock[i] > 0); if (other.length) { c.table = other[0]; c.path = [standOf(c.table)]; c.n = 0; } else { c.st = 'out'; c.path = [STP.in, STP.out, STP.road, STP.south, STP.back]; c.n = 0; } }
    return true; }
  if (c.st === 'pay') { c.face = -PI / 2; c.wait = 14; c.st = 'out'; c.path = [STP.in, STP.out, STP.road, STP.south, STP.back]; c.n = 0; c.carry = -1;
    sh.till += PR.sellBox; sh.sold++; save(); const [kx, kz] = L.stall.till; floatAt(kx + 0.5, YY + 2.2, kz + 0.5, '+' + PR.sellBox);
    const dx = P.x - kx, dz = P.z - kz; if (dx * dx + dz * dz < 600) SFX.coin(0.6); return true; }
  CUST.delete(e); shoppers = Math.max(0, shoppers - 1); e.to = -1; e.wait = 40;
  let bi = 0, bd = 1e9; LOBBY.SPOTS.forEach((p, i) => { const dx = p[0] - e.x, dz = p[1] - e.z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } }); e.at = bi; e.from = -1;
  return false;
}
function drawStall() {
  const s = L.stall; if (EX < s.x0 - 34 || EX > s.x1 + 30 || EZ < s.z0 - 30 || EZ > s.z1 + 40) return;
  const sh = S.shop;
  s.tables.forEach(([tx, tz], i) => { for (let n = 0; n < sh.stock[i]; n++) { const c = n % 3, r = Math.floor(n / 3); boxAt(G.stall[i], tx - 0.5 + c, YY + 1, tz + 0.5 + r, (n * 1.7) % 0.6 - 0.3, 1.25); } });
  const coins = Math.min(24, Math.ceil(sh.till / 35)), [kx, kz] = s.till;
  for (let n = 0; n < coins; n++) { const st = n % 4, h = Math.floor(n / 4); put(G.coin, G.white, kx + 0.3 + (st & 1) * 0.36, YY + 1 + h * 0.04, kz + 0.25 + (st >> 1) * 0.36, n, 1, 0, 0, [1, 0.78, 0.2]); }
  for (const [e, c] of CUST) if (c.carry >= 0 && e.ready) { const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw); boxAt(G.stall[c.carry], e.x + fx * 0.42, e.y + 0.95, e.z + fz * 0.42, e.yaw, 0.65); }
}

/* ---------------- Charm Rain ---------------- */
const RAIN = { on: false, items: [] }, RES = { on: false };
const RAIN_COLS = [[0.31, 0.85, 0.77], [1, 0.56, 0.76], [0.55, 0.3, 1], [0.35, 0.5, 1], [1, 0.78, 0.2], [0.61, 0.89, 0.22]];
function startRain() { Object.assign(RAIN, { on: true, t: 0, left: BB.RAIN_SECONDS, score: 0, combo: 0, items: [], next: 0.4 }); $('bbRain').hidden = false; $('bbRainN').textContent = '0'; hidePrompt(); SFX.win(); }
function rainTick(dt) {
  const R = L.rain; RAIN.t += dt; RAIN.left = Math.max(0, BB.RAIN_SECONDS - RAIN.t); RAIN.next -= dt;
  const sec = Math.ceil(RAIN.left); if (sec !== RAIN.sec) { RAIN.sec = sec; $('bbRainT').textContent = sec; if (sec <= 5 && sec > 0) SFX.tap(); }
  if (RAIN.next <= 0 && RAIN.left > 0.5) { RAIN.next = 0.28 + Math.random() * 0.3 - Math.min(0.12, RAIN.t * 0.004);
    let x, z; if (Math.random() < 0.6) { x = P.x + (Math.random() - .5) * 9; z = P.z + (Math.random() - .5) * 9; } else { x = R.x0 + 2 + Math.random() * (R.x1 - R.x0 - 3); z = R.z0 + 2 + Math.random() * (R.z1 - R.z0 - 3); }
    x = clamp(x, R.x0 + 1.6, R.x1 - 0.6); z = clamp(z, R.z0 + 1.6, R.z1 - 0.6);
    const spike = Math.random() < 0.2 + Math.min(0.1, RAIN.t * 0.004);
    RAIN.items.push({ x, z, y: YY + 13 + Math.random() * 3, vy: -2, spike, c: spike ? [0.94, 0.31, 0.14] : RAIN_COLS[(Math.random() * RAIN_COLS.length) | 0], land: 0, rot: Math.random() * TAU, alive: true }); }
  for (const it of RAIN.items) { if (!it.alive) continue;
    if (!it.land) { it.vy -= 14 * dt; if (it.vy < -11) it.vy = -11; it.y += it.vy * dt; if (it.y <= YY + 0.3) { it.y = YY + 0.3; it.land = RAIN.t; if (!it.spike) emit(it.x, YY + 0.2, it.z, 4, it.c, { speed: 0.8, up: 1, size: 0.035, life: 0.4 }); } }
    else if (RAIN.t - it.land > (it.spike ? 3 : 2.4)) { it.alive = false; continue; }
    const dx = it.x - P.x, dz = it.z - P.z, dy = it.y - (P.y + 0.9);
    if (dx * dx + dz * dz < 0.9 * 0.9 && Math.abs(dy) < 1.25) { it.alive = false;
      if (it.spike) { RAIN.score = Math.max(0, RAIN.score - 3); RAIN.combo = 0; SFX.bad(); emit(it.x, it.y, it.z, 18, [[0.94, 0.31, 0.14], [0.2, 0.2, 0.2]], { speed: 2, up: 2 }); floatAt(it.x, it.y + 0.8, it.z, '-3', '#EF5023'); }
      else { RAIN.score++; RAIN.combo++; SFX.gem(RAIN.combo); emit(it.x, it.y, it.z, 12, [it.c, [1, 1, 1]], { speed: 1.6, up: 2.2, size: 0.05 }); floatAt(it.x, it.y + 0.8, it.z, '+1', '#FFFFFF'); }
      $('bbRainN').textContent = RAIN.score; } }
  if (RAIN.items.length > 80) RAIN.items = RAIN.items.filter(i => i.alive);
  if (RAIN.left <= 0) endRain();
}
function drawRain() {
  const t = now(); for (const it of RAIN.items) { if (!it.alive) continue; const fade = it.land ? clamp(1 - (RAIN.t - it.land - (it.spike ? 2.5 : 1.9)) / 0.5, 0, 1) : 1;
    if (it.spike) put(G.spike, G.white, it.x, it.y, it.z, t * 2 + it.rot, 0.8 * fade, t * 1.3, 0, [0.94, 0.31, 0.14]);
    else put(G.gem, G.white, it.x, it.y + Math.sin(t * 4 + it.rot) * (it.land ? 0.08 : 0), it.z, t * 3 + it.rot, 1.15 * fade, 0, 0, it.c, true); }
}
function endRain() {
  RAIN.on = false; $('bbRain').hidden = true; const n = RAIN.score, coins = n * PR.charm, best = n > S.best;
  if (best) S.best = n; addCoins(coins); save(); SFX.win(); if (coins) setTimeout(() => SFX.coin(1.2), 300);
  emit(P.x, P.y + 1.5, P.z, 60, CONF, { kind: 1, speed: 2.5, up: 4, life: 1.6 });
  RES.on = true; $('bbResN').textContent = n; $('bbResC').textContent = '+' + coins; $('bbResBest').hidden = !best; const r = $('bbResult'); r.hidden = false; r.classList.remove('g-pop'); void r.offsetWidth; r.classList.add('g-pop');
}
function closeResult(again) { RES.on = false; $('bbResult').hidden = true; SFX.tap(); promptKey = ''; if (again) startRain(); }

/* ---------------- the camera: from above, looking down at you; in close while a box opens ---------------- */
let camK = 0, POSE = null;
const TOP = { pitch: -0.95 };
function cam(pose, dt, fx, fy, fz) {
  const D = clamp(7 + LOBBY.camTarget() * 2.6, 11, 30), c = -TOP.pitch, cp = Math.cos(c), yaw = pose.yaw;
  const top = { x: fx + Math.sin(yaw) * cp * D, y: fy + Math.sin(c) * D, z: fz + Math.cos(yaw) * cp * D, yaw, pitch: TOP.pitch };
  const want = OPEN.on && OPEN.st !== 'out' ? 1 : 0; camK += (want - camK) * (1 - Math.exp(-(want ? 5 : 7) * dt)); if (Math.abs(camK - want) < 0.002) camK = want;
  if (!camK || !OPEN.cam) return POSE = top;
  const o = OPEN.cam, k = ease(camK);
  return POSE = { x: lerp(top.x, o.x, k), y: lerp(top.y, o.y, k), z: lerp(top.z, o.z, k), yaw: top.yaw + angD(top.yaw, o.yaw) * k, pitch: lerp(top.pitch, o.pitch, k), hide: k > 0.6 };
}

/* ---------------- the prompt over the thing you're next to ---------------- */
function hidePrompt() { $('bbPrompt').hidden = true; promptKey = ''; }
function showPrompt(s) {
  const o = offer(s), el = $('bbPrompt'); if (!o) { el.hidden = true; return; }
  const key = s.kind + s.s + JSON.stringify(o); if (key === promptKey && !el.hidden) return; promptKey = key;
  el.setAttribute('data-g-accent', o.acc || 'lime'); $('bbPName').textContent = o.name; $('bbPInfo').textContent = o.info || ''; $('bbPInfo').hidden = !o.info;
  const a = $('bbPAct'); a.hidden = !o.act; if (o.act) { $('bbPLabel').textContent = o.act; $('bbPPrice').hidden = !o.price; $('bbPPriceN').textContent = o.price ? o.price.toLocaleString() : ''; a.classList.toggle('is-broke', !!o.price && !o.give && S.coins < o.price); }
  el.hidden = false;
}
let promptXY = [0, 0];
function placePrompt() {
  const el = $('bbPrompt'); if (el.hidden || !near || !near.at) return; const p = LOBBY.spot(near.at[0], near.at[1], near.at[2]); if (!p) { el.style.visibility = 'hidden'; return; }
  const d = HUDS.d || 1, x = Math.round(p[0] / d), y = Math.round(p[1] / d); el.style.visibility = '';
  if (x !== promptXY[0] || y !== promptXY[1]) { promptXY = [x, y]; el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; }
}

/* ---------------- going places: the zone buttons ---------------- */
function go(z) {
  const zn = BB.ZONES.find(q => q.id === z); if (!zn || OPEN.on || RAIN.on) return;
  closeShop(); closeBag(); MENU.on && menu(false); SFX.tap();
  emit(P.x, P.y + 1, P.z, 24, [[1, 1, 1], [0.61, 0.89, 0.22]], { speed: 2, up: 2, life: 0.6 });
  LOBBY.toSpot(zn.to[0], YY, zn.to[1]); armed = true;
  setTimeout(() => emit(zn.to[0], YY + 1, zn.to[1], 30, [[1, 1, 1], [0.61, 0.89, 0.22]], { speed: 2, up: 2.5, life: 0.7 }), 30);
}

/* ---------------- the menu ---------------- */
const MENU = { on: false };
function menu(on) { MENU.on = on === undefined ? !MENU.on : on; $('bbMenu').hidden = !MENU.on; if (MENU.on) { hidePrompt(); syncSound(); SFX.tap(); } }
function syncSound() { const on = opts.sound !== false; $('bbSoundW').textContent = on ? 'Sound on' : 'Sound off'; $('bbSoundI').innerHTML = svgIcon(on ? 'speaker' : 'speaker_mute'); }

/* ---------------- wiring the page ---------------- */
function bindUI() {
  document.querySelectorAll('#bb [data-i]').forEach(e => { e.innerHTML = svgIcon(e.getAttribute('data-i')); });
  const on = (id, f) => { const e = $(id); if (e) e.addEventListener('click', ev => { ev.stopPropagation(); f(ev); }); };
  on('bbPAct', () => act(near)); on('bbAgain', againOpen); on('bbDone', doneOpen); on('bbWhyBtn', () => { const sp = OPEN.sp; doneOpen(); setTimeout(() => { openBag(); showDetail(sp); }, 350); });
  on('bbMenuBtn', () => menu()); on('bbResume', () => menu(false)); on('bbBagBtn', () => BAG.on ? closeBag() : openBag());
  on('bbSound', () => { opts.sound = opts.sound === false; try { saveOpts(); } catch (e) {} syncSound(); SFX.tap(); });
  on('bbAgainRain', () => closeResult(true)); on('bbResDone', () => closeResult(false));
  on('bbShopX', closeShop); on('bbPrev', () => { SFX.tap(); goCard(SHOP.sel - 1); }); on('bbNext', () => { SFX.tap(); goCard(SHOP.sel + 1); });
  on('bbBagX', closeBag); on('bbDBack', () => { $('bbDetail').hidden = true; BAG.sel = null; SFX.tap(); }); on('bbDPin', pinSel); on('bbDSell', sellSel);
  document.querySelectorAll('#bbBag [data-sort]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); BAG.sort = b.dataset.sort; SFX.tap(); drawBag(); }));
  for (const id of ['bbCtaChar', 'bbCtaPacks']) on(id, () => {});   // placeholders: where these go is still to be decided (the itch.io pages)
  const list = $('bbShopList'); let st = 0; list.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(markCard, 60); }, { passive: true });
  list.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { list.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  $('bbDots').addEventListener('click', e => { const n = e.target.dataset && e.target.dataset.n; if (n !== undefined) goCard(+n); });
  const zb = $('bbZones'); zb.innerHTML = BB.ZONES.map(z => `<button type="button" class="bb-zone" data-z="${z.id}">${svgIcon(z.icon)}<span>${z.label}</span></button>`).join('');
  zb.querySelectorAll('[data-z]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); go(b.dataset.z); }));
  addEventListener('keydown', e => {   // the screens' own keys, ahead of the game's
    if (!(SHOP.on || BAG.on)) return; let used = true;
    if (e.code === 'Escape') { if (!$('bbDetail').hidden) { $('bbDetail').hidden = true; BAG.sel = null; } else { closeShop(); closeBag(); } }
    else if (SHOP.on && (e.code === 'ArrowLeft' || e.code === 'KeyA')) goCard(SHOP.sel - 1); else if (SHOP.on && (e.code === 'ArrowRight' || e.code === 'KeyD')) goCard(SHOP.sel + 1);
    else if (SHOP.on && (e.code === 'Enter' || e.code === 'KeyE')) buyBox(BOXES[SHOP.sel]); else used = ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code);
    if (used) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  $('bbCoinN').textContent = S.coins.toLocaleString();
  if (window.matchMedia && matchMedia('(pointer: coarse)').matches) document.body.classList.add('bb-touch');
}

let lastT = 0, pinAt = null;
return {
  start() {
    YY = LOBBY.Y; cuts(); BOXES = boxesNow(); tidyPools(); for (const sp of S.inv) if (sp.r === undefined) finish(sp);
    stations(); gallerySlots(); bindUI(); makeMeshes();
    (document.fonts ? Promise.all([document.fonts.load('700 50px Fredoka'), document.fonts.load('800 20px "Schibsted Grotesk"')]) : Promise.resolve()).then(() => setTimeout(paint, 200)).catch(() => {});
    setInterval(() => { if (SHOP.on) $('bbShopList').querySelectorAll('.bb-box').forEach(el => { const b = BOXES[+el.dataset.i], f = el.querySelector('.bb-flag b'); if (b && f && b.tier === 'limited') f.textContent = 'Ends in ' + fmtTime(b.ends - Date.now()); }); }, 20000);
    window.GrugBlindBox = { state: () => S, give: n => addCoins(n | 0), boxes: () => BOXES, shop: openShop, bag: openBag, go, tap: tapOpen, rain: startRain, OPEN, RAIN,
      buy: i => buyBox(BOXES[i | 0]), roll: (n, boost) => { const out = []; for (let i = 0; i < (n || 1); i++) out.push(finish(rollSpec({ boost: boost || 1 }, newSeed() + i))); return out; },
      grant: (n, boost) => { for (let i = 0; i < (n || 1); i++) { const sp = finish(rollSpec({ boost: boost || 1, name: 'Test' }, newSeed() + 'x' + i)); sp.id = S.next++; sp.t = Date.now(); S.inv.push(sp); } save(); galleryDirty = true; },
      at: (x, z, yaw) => { LOBBY.toSpot(x, YY, z); if (yaw !== undefined) { P.yaw = yaw; } }, cuts: () => CUT, reset: () => { S = fresh(); save(); shownCoins = -1; }, ready: () => !!GA };
  },
  tick() {
    const dt = 0.05; coinTick();
    const b = busy() || RAIN.on; if (b !== document.body.classList.contains('bb-busy')) document.body.classList.toggle('bb-busy', b);
    if (OPEN.on) openTick(dt);
    if (RAIN.on) rainTick(dt);
    stallTick(dt);
    if (SHOP.on || BAG.on) { if (pinAt) { P.x = P.px = pinAt[0]; P.z = P.pz = pinAt[1]; P.mx = P.mz = 0; } } else pinAt = null;
    const n = busy() ? null : nearest();
    if (n && n.auto) { if (armed) { armed = false; pinAt = [P.x, P.z]; if (n.auto === 'shop') { lastStand = n.i; openShop(); } else openBag(); } near = null; $('bbPrompt').hidden = true; return; }
    if (!n && !busy()) armed = true;
    if (n !== near) { near = n; if (!n) $('bbPrompt').hidden = true; } if (near) showPrompt(near); else $('bbPrompt').hidden = true;
  },
  click(x, y, hit) { if (OPEN.on) tapOpen(); },
  key(code) {
    if (OPEN.on && (code === 'KeyE' || code === 'Space' || code === 'Enter')) { if (OPEN.st === 'show' && code !== 'Space') doneOpen(); else tapOpen(); return true; }
    if (RES.on && (code === 'KeyE' || code === 'Enter')) { closeResult(false); return true; }
    if (code === 'KeyB' || code === 'KeyI') { BAG.on ? closeBag() : openBag(); return true; }
    if (/^Digit[1-5]$/.test(code)) { go(BB.ZONES[+code.slice(5) - 1].id); return true; }
    if (code === 'KeyE' || code === 'Enter') { if (near) act(near); return true; }
    return false;
  },
  draw(partial, ex, ey, ez) {
    EX = ex; EY = ey; EZ = ez; const t = now(), dt = lastT ? Math.min(0.05, t - lastT) : 0.016; lastT = t;
    // the Box Shop: a box on each stand (today's boxes), the sign on the back wall
    L.shop.stands.forEach(([x, z], i) => { const box = BOXES[i % BOXES.length]; if (box && !(OPEN.on && OPEN.x === x + 0.5 && OPEN.z === z + 0.5)) boxAt(boxTexOf(box), x + 0.5, YY + 1, z + 0.5, t * 0.4 + i, 2.2 + Math.sin(t * 2 + i) * 0.03); });
    put(G.quad, G.posters.shop, 0.5, YY + 1.6, L.shop.z0 + 1.03, 0, 5, 0, 0, null, true, 'ps');
    put(G.quad, G.posters.gallery, (L.gallery.x0 + L.gallery.x1) / 2 + 0.5, YY + 2.2, L.gallery.z0 + 1.03, 0, 3.6, 0, 0, null, true, 'pg');
    put(G.quad, G.posters.stall, 40.5, YY + 1.6, L.stall.z0 + 1.03, 0, 4.4, 0, 0, null, true, 'pt');
    if (S.daily !== today() && !(OPEN.on && OPEN.box.gift)) boxAt(G.gift, L.gift.x + 0.5, YY + 1, L.gift.z + 0.5, t * 0.5, 1.4 + Math.sin(t * 3) * 0.02);
    if (OPEN.on) drawOpen();
    drawGallery(); drawStall(); if (RAIN.on) drawRain();
    drawFly(dt); drawParts(dt);
  },
  hud(ctx, s) {
    placePrompt();
    const d = HUDS.d || 1;
    if (!busy()) for (const zn of ZLBL) { const a = zn.at(), dx = a[0] - P.x, dz = a[2] - P.z, dist = Math.sqrt(dx * dx + dz * dz); if (dist < 9 || dist > 70) continue;
      const p = LOBBY.spot(a[0], a[1], a[2]); if (!p) continue; const l = label(zn.name, zn.icon, Math.round(14 * d)), x = Math.round(p[0] - l.w / 2), y = Math.round(p[1] - l.h);
      ctx.globalAlpha = clamp((dist - 9) / 5, 0, 1) * 0.95; ctx.drawImage(l.c, x, y); LOBBY.ink(x, y, x + l.w, y + l.h); }
    ctx.globalAlpha = 1;
    for (let i = FLOATS.length - 1; i >= 0; i--) { const f = FLOATS[i]; f.t += 1 / 60; if (f.t > 1.2) { FLOATS.splice(i, 1); continue; }
      const p = LOBBY.spot(f.x, f.y + f.t * 0.8, f.z); if (!p) continue; const fs = Math.round(30 * d); ctx.font = `700 ${fs}px Fredoka, ui-rounded, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.globalAlpha = clamp(1.6 - f.t * 1.4, 0, 1); ctx.lineWidth = Math.max(3, fs * 0.16); ctx.strokeStyle = '#1F1A17'; ctx.strokeText(f.text, p[0], p[1]); ctx.fillStyle = f.col; ctx.fillText(f.text, p[0], p[1]);
      const w = fs * 3; LOBBY.ink(p[0] - w, p[1] - fs, p[0] + w, p[1] + fs); }
    ctx.globalAlpha = 1;
  },
  npc, cam, menu: () => { if (SHOP.on) closeShop(); else if (BAG.on) closeBag(); else menu(); }, hideNames: true,
};
})();
