/* The Grug Code step (window.GrugCode): the last step before a skin is downloaded. The skin stands in 3D under Grug Digital watermarks, a
   4-digit code from the Roblox game gives a spin of the wheel, and every slice pays for the skin. Settings and words: settings.js. The code is
   checked on the server (functions/api/grug-code.js). Read src/grug-code/README.md.

     GrugCode.on                       is the step on here? (test links only, until LIVE)
     GrugCode.owned(canvas)            has this exact skin been paid for in this browser?
     GrugCode.shown(canvas), .preview(canvas)   the skin to show, as a canvas or a picture: watermarked until it is owned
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

/* ---------- the wallet ---------- */
let db = { points: 0, day: '', last: null, spin: null, owned: [] };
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
// UNIT: pixels for one skin pixel (of the 64 layout), so the logo is sharp on a blocky skin
let mark = null;  // the logo in one colour, drawn once
function words() {   // until the logo is here: the same words, typed. Never an unmarked picture
  const c = cnv(64 * 8, 90), x = c.getContext('2d'); x.font = '800 78px "Schibsted Grotesk",Arial,sans-serif'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText('Grug Digital', 4, 48, 504); return c;
}
if (on) {
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/static/grug-code/code.css'; document.head.appendChild(css);
  // white words and a white tile with the creature cut out of it: the kit's own drawing, in one colour
  const draw = t => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml,' + encodeURIComponent(t); });
  fetch('/static/grug/logo-lockup.svg').then(r => r.text()).then(async t => { const [a, b] = await Promise.all([draw(t.replace(/#1F1A17/gi, 'none').replace(/fill="#\w+"/g, 'fill="#fff"')), draw(t.replace(/fill="#(?!1F1A17)\w+"/gi, 'fill="none"'))]);
    const c = cnv(995, 175), x = c.getContext('2d'); x.drawImage(a, 0, 0, 995, 175); x.globalCompositeOperation = 'destination-out'; x.drawImage(b, 0, 0, 995, 175); mark = c; dispatchEvent(new CustomEvent('grug:code')); }).catch(() => {});
}
function cover(skin, UNIT = 8) {
  const N = 64 * UNIT, out = cnv(N, N), x = out.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(skin, 0, 0, N, N);
  const m = mark || words(), w = 8 * UNIT, h = w * m.height / m.width, ink = cnv(m.width, m.height), k = ink.getContext('2d');
  k.drawImage(m, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#1F1A17'; k.fillRect(0, 0, ink.width, ink.height);
  x.globalCompositeOperation = 'source-atop'; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';   // on the skin only: see-through stays see-through
  for (let r = 0, y = UNIT * 1.3; y < N; y += UNIT * 4, r++) for (let X = (r % 2 ? 0 : 4) * UNIT - w; X < N; X += w) {
    x.globalAlpha = .55; x.drawImage(ink, X + 1, y + 1, w, h); x.globalAlpha = .85; x.drawImage(m, X, y, w, h); }
  return out;
}
function print(c) {   // a fingerprint of the skin's pixels
  const a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let p = 0x811c9dc5, q = 5381;
  for (let i = 0; i < a.length; i++) { const v = a[i - i % 4 + 3] ? a[i] : 0; p = Math.imul(p ^ v, 0x01000193); q = (Math.imul(q, 33) + v) | 0; }
  return c.width + '-' + (p >>> 0).toString(36) + (q >>> 0).toString(36);
}
const owned = c => !!c && db.owned.includes(print(c));
const shown = (c, unit) => owned(c) ? c : cover(c, unit);
const preview = c => c ? shown(c).toDataURL('image/png') : null;

/* ---------- the skin in 3D ----------
   Six boxes and their outer layer, drawn on a plain canvas: no WebGL, so it stands in every browser. Seen from a little above, without
   perspective, each side of a box is its part of the picture, slanted. Drag to turn it. */
const BOX = [   // name, where it is in the 64 layout (and its outer layer), width, height, depth, the middle of it, how it swings
  ['head', [0, 0], [32, 0], 8, 8, 8, [0, 28, 0], 0], ['body', [16, 16], [16, 32], 8, 12, 4, [0, 18, 0], 0], ['rarm', [40, 16], [40, 32], 4, 12, 4, [-6, 18, 0], 1], ['larm', [32, 48], [48, 48], 4, 12, 4, [6, 18, 0], -1],
  ['rleg', [0, 16], [0, 32], 4, 12, 4, [-2, 6, 0], -.6], ['lleg', [16, 48], [0, 48], 4, 12, 4, [2, 6, 0], .6]];
function figure(c) {
  const x = c.getContext('2d'), PITCH = .22; let tex = null, yaw = -.5, v = .35, hold = null, raf = 0, last = 0, t = 0;
  const lit = (src, k) => { const o = cnv(src.width, src.height), g = o.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(31,26,23,${k})`; g.fillRect(0, 0, o.width, o.height); return o; };
  const sy = Math.sin(PITCH), cy = Math.cos(PITCH);
  const cut = new Map();   // every side is its own small picture: a side cut out of the big one lets its neighbours shine through as hairlines
  const piece = (src, shade, sx, sy, sw, sh) => { const id = `${shade},${sx},${sy},${sw}`; let o = cut.get(id); if (!o) { o = cnv(sw, sh); o.getContext('2d').drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh); cut.set(id, o); } return o; };
  function draw() {
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); if (!tex) return;
    const s = Math.min(c.height / 41, c.width / 25), S0 = tex[0].width / 64, a = Math.cos(yaw), b = Math.sin(yaw);
    const spot = (p, q) => { const X = p * a + q[2] * b, Z = -p * b + q[2] * a; return [c.width / 2 + X * s, c.height / 2 - (q[1] * cy - Z * sy) * s, Z * cy + q[1] * sy]; };   // on the screen, and how near
    const parts = BOX.map(B => { const swing = B[7] * Math.sin(t * 2.2) * .22, ca = Math.cos(swing), sa = Math.sin(swing), top = B[6][1] + B[4] / 2;
      const P = (u, w, d) => { const h = B[6][1] + w - top; return spot(B[6][0] + u, [0, top + h * ca - d * sa - 16, h * sa + d * ca + B[6][2]]); };
      return { B, P, z: P(0, 0, 0)[2] }; }).sort((m, n) => m.z - n.z);
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    for (const { B, P } of parts) for (const layer of [0, 1]) {
      const [u, w] = B[1 + layer], bw = B[3], h = B[4], d = B[5], g = layer ? .5 : 0, X = bw / 2 + g, Y = h / 2 + g, Z = d / 2 + g;
      const face = (ux, uy, fw, fh, p0, p1, p2, shade) => { const [x0, y0] = P(...p0), [x1, y1] = P(...p1), [x2, y2] = P(...p2);
        if ((x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0) <= .01) return;   // it looks away
        const k = .35 / s; x.setTransform((x1 - x0) / fw, (y1 - y0) / fw, (x2 - x0) / fh, (y2 - y0) / fh, x0, y0); x.drawImage(piece(tex[shade], shade, (u + ux) * S0, (w + uy) * S0, fw * S0, fh * S0),
           -k, -k, fw + 2 * k, fh + 2 * k); };
      face(d, d, bw, h, [-X, Y, Z], [X, Y, Z], [-X, -Y, Z], 0); face(2 * d + bw, d, bw, h, [X, Y, -Z], [-X, Y, -Z], [X, -Y, -Z], 0);
      face(0, d, d, h, [-X, Y, -Z], [-X, Y, Z], [-X, -Y, -Z], 1); face(d + bw, d, d, h, [X, Y, Z], [X, Y, -Z], [X, -Y, Z], 1);
      face(d, 0, bw, d, [-X, Y, -Z], [X, Y, -Z], [-X, Y, Z], 0); face(d + bw, 0, bw, d, [-X, -Y, Z], [X, -Y, Z], [-X, -Y, -Z], 2);
    }
  }
  const tick = n => { raf = 0; const d = Math.min(.05, (n - last) / 1000); last = n; if (hold == null) yaw += v * d; if (!CALM.matches) { t += d; raf = requestAnimationFrame(tick); } draw(); };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  c.addEventListener('pointerdown', e => { hold = e.clientX; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (hold == null) return; yaw += (e.clientX - hold) * .012; hold = e.clientX; wake(); });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { hold = null; });
  return { wear(k, front) { if (front) yaw = -.5; if (k.width < 512) { const o = cnv(1024, 1024), g = o.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(k, 0, 0, 1024, 1024); k = o; } tex = [k, lit(k, .2), lit(k, .42)]; cut.clear(); draw(); }, go: wake, rest() { cancelAnimationFrame(raf); raf = 0; },
    size(w, h) { const r = Math.min(2, devicePixelRatio || 1); const W = Math.round(w * r), H = Math.round(h * r); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; draw(); } } };
}

/* ---------- the step ---------- */
const ICON = { play: 'M14 3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 5v2H1v2h2v2h2V9h2V7H5V5zm9 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2',
  save: 'M14 11a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v1h10v-1a1 1 0 0 1 1-1M8 1a1 1 0 0 1 1 1v5.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L7 7.586V2a1 1 0 0 1 1-1',
  close: 'M12.293 2.293a1 1 0 0 1 1.414 1.414L9.414 8l4.293 4.293a1 1 0 1 1-1.414 1.414L8 9.414l-4.293 4.293a1 1 0 1 1-1.414-1.414L6.586 8 2.293 3.707a1 1 0 1 1 1.414-1.414L8 6.586z' };
const icon = n => `<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="${ICON[n]}"/></svg>`;
const TOTAL = S.WHEEL.reduce((a, s) => a + s.size, 0);
const at = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return (100 + r * Math.cos(t)).toFixed(2) + ' ' + (100 + r * Math.sin(t)).toFixed(2); };
let from = 0; const MID = S.WHEEL.map(s => { const d = s.size / TOTAL * 360, m = from + d / 2; from += d; return { a: m - d / 2, m, d }; });
const wheelSVG = () => `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" fill="#1F1A17"/><g class="gc-turn">${S.WHEEL.map((s, i) => { const { a, m, d } = MID[i];
  return `<path d="M100 100L${at(a, 94)}A94 94 0 ${d > 180 ? 1 : 0} 1 ${at(a + d, 94)}Z" fill="${s.fill}"/><text x="100" y="${s.size > 1 ? 40 : 37}" transform="rotate(${m} 100 100)" fill="${s.ink}" font-size="${s.size > 2 ? 21 : s.size > 1 ? 18 : 14}">${s.prize}</text>`; }).join('')}</g>
  <circle cx="100" cy="100" r="22" fill="#1F1A17"/><image href="/static/grug/logo-tile.svg" x="84" y="84" width="32" height="32"/><path d="M90 1h20L100 19Z" fill="#1F1A17" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`;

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
function size() { const b = $('.gc-skin'); if (view && b.clientWidth) view.size(b.clientWidth, b.clientHeight); }
function stand(front) {   // the skin in 3D, watermarked unless it is owned
  const c = opt.skin(), box = $('.gc-skin'); if (!view) { const k = cnv(2, 2); box.appendChild(k); view = figure(k); }
  size(); view.wear(shown(c, 16), front); view.go();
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
    if (TEST && test && test.test) { const b = document.createElement('button'); b.type = 'button'; b.textContent = W.again; b.onclick = () => { db = { points: 0, day: '', last: null, spin: null, owned: [] }; keep(); dispatchEvent(new CustomEvent('grug:code')); stand(); codeStep(); }; p.append(' ', b); } };
  $('#gcForm').onsubmit = async e => {
    e.preventDefault(); if (busy || i.value.length < 4) return;
    if (db.last && db.last.code === i.value && Date.now() - db.last.at < 144e5) { i.value = ''; draw(); return bad(W.same); }   // a code lives for two windows, and midnight can fall between them
    busy = true; draw(); let d;
    try { d = await (await fetch('/api/grug-code', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: i.value }) })).json(); } catch (x) { d = { why: 'net' }; }
    busy = false;
    if (d.ok && S.WHEEL[d.slice]) { db.day = d.day; db.last = { code: i.value, at: Date.now() }; db.spin = { slice: d.slice, day: d.day }; keep(); i.blur(); return wheelStep(); }
    bad(W[d.why] || W.net); if (d.why === 'wrong') i.value = ''; draw(); i.focus();
  };
}
/* 2: the wheel. The server has already said where it stops; the prize is in the wallet before it turns, so leaving early loses nothing */
function wheelStep() {
  turn = 0; $('.gc-turn').style.transform = 'rotate(0deg)';
  show('wheel', title(W.wheelTitle, fill(W.wheelText, { c: S.COST })) + `<ul class="gc-odds">${S.WHEEL.slice().sort((a, b) => a.prize - b.prize).map(s => `<li data-p="${s.prize}"><b style="background:${s.fill};color:${s.ink}">${s.prize}</b><span>${fill(W.odds, { n: s.size })}</span></li>`).join('')}</ul>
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
  show('pay', title(won ? fill(PEARLS ? W.wonPearls : W.won, { n: won }) : W.payTitle, fill(W.have, { c: S.COST, k: has() - S.COST })) + `<p class="gc-bad" id="gcBad" role="alert"></p><button class="gc-btn go" id="gcPay" type="button">${icon('save')}${W.pay}</button>`);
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
  const b = $('.gc-skin'); b.classList.add('swap'); setTimeout(() => { stand(true); b.classList.remove('swap'); }, CALM.matches ? 0 : 260);
  $('#gcDone').focus(); $('#gcDone').onclick = () => { const o = opt; close(); if (o.done) o.done(); };
}
function open(o) {
  opt = o; read(); if (!dlg) build(); run++; busy = false;
  dlg.showModal(); document.documentElement.classList.add('gc-open'); stand();
  if (db.spin && S.WHEEL[db.spin.slice]) wheelStep(); else if (has() >= S.COST) payStep(0); else codeStep();
  $('#gcTitle').focus();
}
addEventListener('grug:code', () => { if (dlg && dlg.open && dlg.dataset.step !== 'own') stand(); });   // the logo has come: on with the real one
function close() { if (busy) return; run++; if (view) view.rest(); document.documentElement.classList.remove('gc-open'); dlg.close(); }
return { on, owned, shown, preview, open, close, cost: S.COST, points: has, words: W };
})();
