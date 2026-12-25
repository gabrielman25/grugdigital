/* The page's side of the land: who stands in it, and from where they are looked at. index.html gives window.GrugSkin ({ view: skinview3d, hero: its box, place(): puts the box where the screen wants it, pose(how
   far round, up): the camera's home, face: how far the character looks aside }) and calls GrugLand.go() when a part changes; kit/kit.js gives its picture (V, the sword maker's viewer).

   Skin and player are the same person in the same place, but two drawings. On the way from the converter to the first part the skin stays standing in the land while the land's camera flies to where the
   player will be seen from, and there the one takes the other's place; on the way back it is the other way round. */
import land from './land.js';
const M = 1.875 / 32, PI = Math.PI, D = document, H = D.documentElement, B = D.body, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ms = calm ? 1 : 850, SIDE = 26 * PI / 180, ease = k => k * k * (3 - 2 * k);
const G = window.GrugSkin, V = () => window.PackShackMaker?.V, part = () => B.dataset.part || 'skin', kit = () => D.getElementById('k-view');
let turn = -148 * PI / 180, turning = null, carry = null;   // turn: how the land lies under the kit's player. carry: the skin is on its way { to: 'kit' or 'skin', ... }
const px = n => n * M, body = f => [[-2, 6, 4, 12, 4], [2, 6, 4, 12, 4], [0, 18, 8, 12, 4], [-6, 18, 4, 12, 4], [6, 18, 4, 12, 4], [0, 28, 8, 8, 8]].map(([x, y, w, h, d]) => [px(x), px(y), 0, px(w), px(h), px(d), f, 0, 0]);
const round = v => Math.round(v * 50) / 50, foot = [0, 0, .46, .5];
/* ---- the skin ---- */
function skin() {
  const v = G.view, h = G.hero, c = v.camera, r = h.getBoundingClientRect(), o = G.over, b = { left: r.left, top: r.top - r.height * (o - 1) / 2, width: r.width, height: r.height * o }, W = c.matrixWorldInverse.elements, y = W.slice(); if (!b.width) return null;
  y[12] = (W[12] - W[4] * 16) * M; y[13] = (W[13] - W[5] * 16) * M; y[14] = (W[14] - W[6] * 16) * M;   // its middle is at 0: feet 16 of its own lengths lower
  const on = h.classList.contains('is-skin') || h.classList.contains('is-av') || h.classList.contains('magic') && h.dataset.on, flat = !h.classList.contains('is-skin'), P = v.playerObject.position.y;
  return { key: 'skin' + (G.turn || 0), view: y, proj: c.projectionMatrix.elements, box: b, turn: 0, who: on && P < 3 ? [body(round(flat ? Math.atan2(c.position.x, c.position.z) + G.face : v.playerWrapper.rotation.y)), [foot]] : null };
}
/* ---- the player of the other parts ---- */
function lies(t) { if (turning) { const k = Math.min(1, (t - turning.t) / ms); turn = turning.from + (turning.to - turning.from) * ease(k); if (k === 1) turning = null; } return turn; }
function player() {
  const v = V(), k = kit(); if (v && !v.after) v.after = after; if (v && !v.look) v.dirty = true; if (!v || !v.look || !k || !k.offsetWidth) return null; const b = k.getBoundingClientRect(), o = v.look, beta = lies(performance.now()), f = round(PI - beta), who = [body(f), [foot]];
  if (v.pet.on) { const [x, z, a] = v.by, c = Math.cos(-beta), s = Math.sin(-beta), X = c * x + s * z, Z = c * z - s * x; who[0].push([0, .52, 0, .34, .4, .9, round(PI - beta + a * PI / 180), round(X), round(Z)]); who[1].push([X, Z, .42, .42]); }
  const T = v.stand; if (T?.on && T.how) { const [x, z, a] = T.how.at, [W, h, d] = T.how.size, c = Math.cos(-beta), s = Math.sin(-beta), X = c * x + s * z, Z = c * z - s * x; if (T.lies) { who[0].length = 0; who[1].length = 0; } who[0].push([0, h / 2, 0, W, h, d, round(PI - beta + a * PI / 180), round(X), round(Z)]); who[1].push([X, Z, W * .8, W * .8]); }
  return { key: 'kit' + o.mode, view: o.view, proj: o.proj, box: b, turn: o.turn + beta, who: o.mode === 'body' && v.mode === 'body' ? who : null };
}
land.see(() => { if (B.classList.contains('is-more')) return { stay: true }; if (carry?.to === 'skin') return carry.look; if (part() === 'skin' || carry && !carry.off) return skin(); return player() || { stay: true }; });
/* ---- on the way ---- */
// the skin is drawn where the land's camera has it: its own camera goes to the same place, and its box is put so that both pictures lie on each other
function ride() {
  const a = land.at(), v = G.view, h = G.hero, c = v.camera; if (!a) return; const e = [Math.sin(a.az) * a.r, a.y, Math.cos(a.az) * a.r], f = [-Math.sin(a.yaw) * Math.cos(a.up), Math.sin(a.up), -Math.cos(a.yaw) * Math.cos(a.up)], far = a.r / M;
  c.position.set(e[0] / M, e[1] / M - 16, e[2] / M); v.controls.target.set(c.position.x + f[0] * far, c.position.y + f[1] * far, c.position.z + f[2] * far); c.lookAt(v.controls.target); c.updateMatrixWorld();
  const P = c.projectionMatrix.elements, L = H.querySelector('#land'), w = innerWidth, t = L.clientHeight || innerHeight, k = a.s[1] / P[5] * t / (h.offsetHeight * G.over), o = h.parentNode.getBoundingClientRect();
  h.style.transform = 'translate(' + ((a.s[2] + 1) / 2 * w - o.left - h.offsetWidth / 2) + 'px,' + ((1 - a.s[3]) / 2 * t - o.top - h.offsetHeight / 2) + 'px) scale(' + k + ')';
  if (carry.face) v.playerWrapper.rotation.y = carry.face[0] + (carry.face[1] - carry.face[0]) * ease(Math.min(1, Math.max(0, (performance.now() - carry.t) / ms))); v.playerWrapper.updateMatrixWorld?.(); draw.call(v);
}
const draw = G.view.render; G.view.render = function () { draw.call(this); if (!carry && part() === 'skin') land.now(); };
function after() { if (part() !== 'skin' && !carry) land.now(); }
function lift() { const h = G.hero, a = h.getBoundingClientRect(); h.classList.remove('glide', 'pop'); D.querySelector('.deck').prepend(h); const b = h.getBoundingClientRect(); h.style.transform = `translate(${a.left - b.left}px,${a.top - b.top}px) ` + h.style.transform; H.classList.add('riding'); }
function drop() { const c = carry; carry = null; if (c) cancelAnimationFrame(c.f); H.classList.remove('riding', 'swap'); const h = G.hero, app = D.getElementById('app'); if (h.parentNode !== app) app.prepend(h); G.place(); }
function step() {
  const c = carry; if (!c) return; c.f = requestAnimationFrame(step); const t = performance.now();
  if (c.to === 'kit') {
    const v = V(); if (v) v.after = after; if (!c.off) { if (c.ready && v && v.look && v.landed) { c.off = true; c.t = t; land.hurry(ms); const w = G.view.playerWrapper.rotation.y; c.face = [w, w - SIDE]; turning = null; turn = PI - c.face[1]; } else { if (t - c.t0 > 20000) drop(); return; } }
    land.now(); ride(); if (t - c.t > ms + 40 && !c.end) { c.end = t; H.classList.add('swap'); } if (c.end && t - c.end > (calm ? 0 : 200)) drop();
  } else { land.now(); ride(); if (t - c.t > ms + 40) { G.view.playerWrapper.rotation.y = c.face[1]; const az = c.az; drop(); G.pose(az); G.free(); } }
}
/* from one part to another. ready: when the new one is there. False: the page does it its own way (no land, or no such pictures) */
land.go = (from, to, ready, side) => {
  if (!land.on || calm && to === from) return false; if (carry) { const c = carry; drop(); if (c.to === 'skin') G.pose(c.az); }
  if (from !== 'skin' && to !== 'skin') { const t = performance.now(); lies(t); turning = { from: turn, to: turn - side * SIDE, t }; return true; }
  if (!G.view || !G.hero.classList.contains('is-skin')) return false;
  if (to !== 'skin') { carry = { to: 'kit', t0: performance.now() }; lift(); const c = carry; Promise.resolve(ready).then(() => { c.ready = true; }, () => { if (carry === c) drop(); }); G.view.controls.enabled = false; G.view.autoRotate = false; step(); return true; }
  const v = V(); if (!v || !v.look || v.mode !== 'body' || !land.at()) return false;
  // back to the skin: where its camera belongs is worked out first, then it rides there from where the player was
  const w = PI - lies(performance.now()), end = w + SIDE, az = end - G.face; G.pose(az); drop(); void G.hero.offsetWidth; const o = skin(); o.key = 'back' + performance.now(); o.who = [body(round(end)), [foot]]; o.view = o.view.slice(); o.proj = o.proj.slice(); { const b = o.box, s = D.getElementById('strip').getBoundingClientRect(); o.box = { left: b.left - s.left, top: b.top, width: b.width, height: b.height }; }
  carry = { to: 'skin', look: o, t: performance.now(), face: [w, end], az }; lift(); land.hurry(ms); G.view.controls.enabled = false; step(); return true;
};
/* ---- another landscape ---- */
const R = D.getElementById('roll'); if (R) { land.busy = y => { R.classList.toggle('is-busy', y); R.setAttribute('aria-busy', String(y)); }; R.onclick = () => land.roll(); }
