/* The Grug Code step (window.GrugCode): the last step before a skin is downloaded. The skin stands in 3D under Grug Digital watermarks, a
   4-digit code from the Roblox game gives a spin of the wheel, and every slice pays for the skin. Settings and words: settings.js. The code is
   checked on the server (functions/api/grug-code.js). Read src/grug-code/README.md.

     GrugCode.on                       is the step on here? (test links only, until LIVE)
     GrugCode.owned(canvas)            has this exact skin been paid for in this browser?
     GrugCode.preview(canvas)          the skin as a picture to show: watermarked until it is owned
     GrugCode.open({ skin, sizes, save, done })   the step. skin(): the clean canvas; sizes(): promise of every size of it, all owned after one
                                       payment; save(): promise, makes and saves the file, called only after the payment; done(): afterwards

   Kept in this browser only (grug.code.v1): the points, the day of the last code, a spin that wasn't taken yet, and fingerprints of the skins paid
   for. The skin is made in the browser, so someone determined can get round this. The owner has accepted that. */
window.GrugCode = (() => {
'use strict';
const S = window.GRUG_CODE, W = S.WORDS, KEY = 'grug.code.v1', TEST = /\.pages\.dev$|^localhost$|^127\./.test(location.hostname);
const on = !!S.LIVE || TEST, PEARLS = S.PAYS === 'pearls' && !!window.GrugPearls, CALM = matchMedia('(prefers-reduced-motion: reduce)');
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const fill = (t, o) => t.replace(/\{(\w)\}|\{(\w+)\}/g, (_, a, b) => o[a || b]);
const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });

/* ---------- the wallet ---------- */
let db = { points: 0, day: '', spin: null, owned: [] };
const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') db = Object.assign(db, o); } catch (e) {} if (!Array.isArray(db.owned)) db.owned = []; db.points = Math.max(0, Math.floor(+db.points || 0)); };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
read();
const has = () => PEARLS ? GrugPearls.balance() : db.points;
const earn = async (n, day) => { if (PEARLS) await GrugPearls.visit('code-' + day, n, 'Grug Code'); else { db.points += n; keep(); } };
const spend = async n => { if (PEARLS) await GrugPearls.spend(n, 'Minecraft skin'); else { if (db.points < n) throw new Error('short'); db.points -= n; keep(); } };
const giveBack = async n => { if (PEARLS) await GrugPearls.visit('back-' + Date.now(), n, 'Minecraft skin, not saved'); else { db.points += n; keep(); } };
const today = () => new Date().toISOString().slice(0, 10);   // the server's day (UTC), as in the game
const wait = () => { const m = Math.ceil((Date.parse(today()) + 864e5 - Date.now()) / 6e4); return m >= 60 ? Math.round(m / 60) + (Math.round(m / 60) === 1 ? ' hour' : ' hours') : m + ' min'; };

/* ---------- the watermark: the Grug Digital logo in rows over the whole skin, in the picture's own pixels ---------- */
const UNIT = 8;   // pixels for one skin pixel (of the 64 layout), so the logo is sharp on a blocky skin
let mark = null;  // the logo in one colour, drawn once
function words() {   // until the logo is here: the same words, typed. Never an unmarked picture
  const c = cnv(64 * 8, 90), x = c.getContext('2d'); x.font = '800 78px "Schibsted Grotesk",Arial,sans-serif'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText('Grug Digital', 4, 48, 504); return c;
}
if (on) {
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/static/grug-code/code.css'; document.head.appendChild(css);
  const i = new Image(); i.src = '/static/grug/logo-lockup.svg';
  i.onload = () => { const c = cnv(995, 175), x = c.getContext('2d'); x.drawImage(i, 0, 0, 995, 175); x.globalCompositeOperation = 'source-in';
    x.fillStyle = '#fff'; x.fillRect(0, 0, 995, 175);
    mark = c; dispatchEvent(new CustomEvent('grug:code', { detail: 'mark' })); };
}
function cover(skin) {
  const N = 64 * UNIT, out = cnv(N, N), x = out.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(skin, 0, 0, N, N);
  const m = mark || words(), w = 8 * UNIT, h = w * m.height / m.width, ink = cnv(m.width, m.height), k = ink.getContext('2d');
  k.drawImage(m, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#1F1A17'; k.fillRect(0, 0, ink.width, ink.height);
  x.globalCompositeOperation = 'source-atop'; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';   // on the skin only: see-through stays see-through
  for (let r = 0, y = UNIT * .6; y < N; y += UNIT * 2.5, r++) for (let X = (r % 2 ? 4 : 0) * UNIT - w; X < N; X += w + UNIT) {
    x.globalAlpha = .5; x.drawImage(ink, X + 1, y + 1, w, h); x.globalAlpha = .82; x.drawImage(m, X, y, w, h); }
  return out;
}
function print(c) {   // a fingerprint of the skin's pixels
  const a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let p = 0x811c9dc5, q = 5381;
  for (let i = 0; i < a.length; i++) { const v = a[i - i % 4 + 3] ? a[i] : 0; p = Math.imul(p ^ v, 0x01000193); q = (Math.imul(q, 33) + v) | 0; }
  return c.width + '-' + (p >>> 0).toString(36) + (q >>> 0).toString(36);
}
const owned = c => !!c && db.owned.includes(print(c));
const preview = c => !c ? null : (owned(c) ? c : cover(c)).toDataURL('image/png');

/* ---------- the step ---------- */
const ICON = { play: 'M14 3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 5v2H1v2h2v2h2V9h2V7H5V5zm9 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2',
  save: 'M14 11a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v1h10v-1a1 1 0 0 1 1-1M8 1a1 1 0 0 1 1 1v5.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L7 7.586V2a1 1 0 0 1 1-1',
  close: 'M12.293 2.293a1 1 0 0 1 1.414 1.414L9.414 8l4.293 4.293a1 1 0 1 1-1.414 1.414L8 9.414l-4.293 4.293a1 1 0 1 1-1.414-1.414L6.586 8 2.293 3.707a1 1 0 1 1 1.414-1.414L8 6.586z' };
const icon = n => `<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="${ICON[n]}"/></svg>`;
const TOTAL = S.WHEEL.reduce((a, s) => a + s.size, 0);
const at = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return (100 + r * Math.cos(t)).toFixed(2) + ' ' + (100 + r * Math.sin(t)).toFixed(2); };
let from = 0; const MID = S.WHEEL.map(s => { const d = s.size / TOTAL * 360, m = from + d / 2; from += d; return { a: m - d / 2, m, d }; });
const wheelSVG = () => `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" fill="#1F1A17"/><g class="gc-turn">${S.WHEEL.map((s, i) => { const { a, m, d } = MID[i];
  return `<path d="M100 100L${at(a, 94)}A94 94 0 ${d > 180 ? 1 : 0} 1 ${at(a + d, 94)}Z" fill="${s.fill}"/><text x="100" y="${s.size > 1 ? 36 : 30}" transform="rotate(${m} 100 100)" fill="${s.ink}" font-size="${s.size > 2 ? 21 : s.size > 1 ? 18 : 14}">${s.prize}</text>`; }).join('')}</g>
  <circle cx="100" cy="100" r="22" fill="#1F1A17"/><image href="/static/grug/logo-tile.svg" x="84" y="84" width="32" height="32"/><path d="M88 1h24L100 24Z" fill="#1F1A17" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`;

let dlg = null, opt = null, view = null, turn = 0, run = 0, busy = false, test = null;
const $ = q => dlg.querySelector(q);
function build() {
  dlg = document.createElement('dialog'); dlg.className = 'gc'; dlg.setAttribute('aria-labelledby', 'gcTitle');
  dlg.innerHTML = `<div class="gc-stage"><div class="gc-skin" role="img" aria-label="${W.view}"></div><div class="gc-wheel">${wheelSVG()}</div>
    <button class="gc-x" type="button" aria-label="${W.close}">${icon('close')}</button></div><section class="gc-panel"><div class="gc-in"></div></section>`;
  document.body.appendChild(dlg);
  $('.gc-x').onclick = close; dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  const fit = () => { const v = window.visualViewport; if (v && dlg.open) { dlg.style.height = v.height + 'px'; dlg.style.top = v.offsetTop + 'px'; } size(); };   // the keyboard takes its part, the step keeps the rest
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); } addEventListener('resize', fit);
  new ResizeObserver(size).observe($('.gc-stage'));
}
function size() { const b = $('.gc-skin'); if (view && b.clientWidth) { view.width = b.clientWidth; view.height = b.clientHeight; } }
async function stand() {   // the skin in 3D, watermarked unless it is owned
  const c = opt.skin(), box = $('.gc-skin'), tex = owned(c) ? c : cover(c);
  try {
    if (!window.skinview3d) await load('/static/vendor/skinview3d-3.4.2.bundle.js');
    if (!view) { box.textContent = ''; const k = cnv(300, 400); box.appendChild(k); view = new skinview3d.SkinViewer({ canvas: k, width: 300, height: 400 }); view.fov = 30; view.zoom = .84;
      view.controls.enablePan = false; view.controls.enableZoom = false; view.autoRotateSpeed = .7; view.playerWrapper.rotation.y = -.45; }
    size(); await view.loadSkin(tex, { model: 'default' });
    const skin = view.playerObject.skin; if (skin.map && !owned(c)) { skin.map.minFilter = 1006; skin.map.needsUpdate = true; }   // linear when small, so the logo stays readable
    view.animation = CALM.matches ? null : new skinview3d.IdleAnimation(); view.autoRotate = !CALM.matches; view.renderPaused = false;
  } catch (e) { view = null; box.innerHTML = `<img alt="" src="${tex.toDataURL('image/png')}">`; }
}
function show(name, html) {
  dlg.dataset.step = name; const box = $('.gc-in'); box.innerHTML = html; box.classList.remove('in'); void box.offsetWidth; box.classList.add('in');
}
const title = (t, s) => `<h2 id="gcTitle" tabindex="-1">${t}</h2>${s ? `<p class="gc-text">${s}</p>` : ''}`;

/* 1: the code */
function codeStep() {
  const used = db.day === today();
  show('code', title(W.codeTitle, used ? fill(W.used, { h: wait() }) : W.codeText) +
    `${S.GAME ? `<a class="gc-btn go" href="${S.GAME}" target="_blank" rel="noopener">${icon('play')}${W.play}</a>` : `<button class="gc-btn go" id="gcPlay" type="button">${icon('play')}${W.play}</button><p class="gc-test" id="gcTest" role="status" hidden></p>`}
    <form id="gcForm" autocomplete="off"><div class="gc-digits"><input id="gcCode" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" enterkeyhint="go" aria-label="${W.field}" aria-describedby="gcBad"${used ? ' disabled' : ''}><i></i><i></i><i></i><i></i></div>
    <p class="gc-bad" id="gcBad" role="alert"></p><button class="gc-btn ink" id="gcUse" disabled>${W.use}</button></form>`);
  const i = $('#gcCode'), bad = t => { $('#gcBad').textContent = t || ''; $('.gc-digits').classList.toggle('bad', !!t); };
  const draw = () => { i.value = i.value.replace(/\D/g, '').slice(0, 4); dlg.querySelectorAll('.gc-digits i').forEach((b, n) => { b.textContent = i.value[n] || ''; b.classList.toggle('at', document.activeElement === i && n === Math.min(3, i.value.length)); }); $('#gcUse').disabled = busy || i.value.length < 4; };
  i.oninput = () => { bad(''); draw(); }; i.onfocus = i.onblur = draw;
  if ($('#gcPlay')) $('#gcPlay').onclick = async () => { const p = $('#gcTest'); try { test = await (await fetch('/api/grug-code', { cache: 'no-store' })).json(); } catch (e) { test = null; }
    p.textContent = test && test.code ? fill(W.soon, { code: test.code }) : W.off; p.hidden = false;
    if (TEST && test && test.test) { const b = document.createElement('button'); b.type = 'button'; b.textContent = W.again; b.onclick = () => { db = { points: 0, day: '', spin: null, owned: [] }; keep(); dispatchEvent(new CustomEvent('grug:code')); stand(); codeStep(); }; p.append(' ', b); } };
  $('#gcForm').onsubmit = async e => {
    e.preventDefault(); if (busy || i.value.length < 4) return; busy = true; draw(); let d;
    try { d = await (await fetch('/api/grug-code', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: i.value }) })).json(); } catch (x) { d = { why: 'net' }; }
    busy = false;
    if (d.ok && S.WHEEL[d.slice]) { db.day = d.day; db.spin = { slice: d.slice, day: d.day }; keep(); i.blur(); return wheelStep(); }
    bad(W[d.why] || W.net); if (d.why === 'wrong') i.value = ''; draw(); i.focus();
  };
}
/* 2: the wheel. The server has already said where it stops; the prize is in the wallet before it turns, so leaving early loses nothing */
function wheelStep() {
  turn = 0; $('.gc-turn').style.transform = 'rotate(0deg)';
  show('wheel', title(W.wheelTitle, W.wheelText) + `<ul class="gc-odds">${S.WHEEL.slice().sort((a, b) => a.prize - b.prize).map(s => `<li data-p="${s.prize}"><b style="background:${s.fill};color:${s.ink}">${s.prize}</b><span>${fill(W.odds, { n: s.size })}</span></li>`).join('')}</ul>
    <button class="gc-btn go" id="gcSpin" type="button">${W.spin}</button>`);
  $('#gcSpin').onclick = async () => { $('#gcSpin').disabled = true; const s = db.spin, prize = S.WHEEL[s.slice].prize; db.spin = null; keep(); await earn(prize, s.day); await roll(s.slice); if (dlg.open) payStep(prize); };
}
/* One smooth run: never faster than half a turn a second, so colours pass slowly. With reduced motion it just arrives */
function roll(n) {
  const { m, d } = MID[n], end = 720 + (360 - m) + (Math.random() - .5) * d * .7, el = $('.gc-turn'), V = 180, UP = .8, DOWN = 3.4, mine = ++run;
  if (CALM.matches) { el.style.transform = `rotate(${end}deg)`; return new Promise(ok => setTimeout(ok, 900)); }
  const mid = (end - V * UP / 2 - V * DOWN / 2) / V, t0 = performance.now();
  return new Promise(ok => { const all = UP + mid + DOWN, step = () => { if (mine !== run) return ok(); const t = Math.min(all, (performance.now() - t0) / 1000);
    turn = t < UP ? V * t * t / 2 / UP : t < UP + mid ? V * UP / 2 + V * (t - UP) : end - V * (all - t) ** 2 / 2 / DOWN; el.style.transform = `rotate(${turn}deg)`;
    if (t < all) requestAnimationFrame(step); else setTimeout(ok, 700); }; requestAnimationFrame(step); });
}
/* 3: pay with the points, and only then make the file */
function payStep(won) {
  show('pay', title(won ? fill(PEARLS ? W.wonPearls : W.won, { n: won }) : W.payTitle, fill(W.have, { n: has(), c: S.COST })) + `<p class="gc-bad" id="gcBad" role="alert"></p><button class="gc-btn go" id="gcPay" type="button">${icon('save')}${W.pay}</button>`);
  $('#gcPay').focus();
  $('#gcPay').onclick = async () => {
    if (busy) return; busy = true; $('#gcPay').disabled = true; let paid = false;
    try {
      const all = await opt.sizes(); await spend(S.COST); paid = true;
      await opt.save(); db.owned = all.map(print).concat(db.owned).slice(0, 80); keep(); dispatchEvent(new CustomEvent('grug:code'));
      busy = false; ownStep();
    } catch (e) { console.error(e); if (paid) await giveBack(S.COST).catch(() => {}); busy = false; if ($('#gcPay')) { $('#gcPay').disabled = false; $('#gcBad').textContent = W.failed; } }
  };
}
function ownStep() {   // the watermarks go
  show('own', title(W.ownTitle, fill(W.ownText, { n: has() })) + `<button class="gc-btn go" id="gcDone" type="button">${W.done}</button>`);
  const b = $('.gc-skin'); b.classList.add('swap'); setTimeout(async () => { await stand(); b.classList.remove('swap'); }, CALM.matches ? 0 : 260);
  $('#gcDone').focus(); $('#gcDone').onclick = () => { const o = opt; close(); if (o.done) o.done(); };
}
function open(o) {
  opt = o; read(); if (!dlg) build(); run++; busy = false;
  dlg.showModal(); document.documentElement.classList.add('gc-open'); stand();
  if (db.spin && S.WHEEL[db.spin.slice]) wheelStep(); else if (has() >= S.COST) payStep(0); else codeStep();
  $('#gcTitle').focus();
}
function close() { if (busy) return; run++; if (view) { view.renderPaused = true; } document.documentElement.classList.remove('gc-open'); dlg.close(); }
return { on, owned, preview, open, close, cost: S.COST, points: has, words: W };
})();
