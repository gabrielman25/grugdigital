/* ===== The head maker: the Character Studio's own heads, hair and faces for Blocky and Kenney (December 2026, the owner's call) =====
   The owner wants the studio's whole character editor in the game, with its systems, not copies of them. So the real
   studio (/character/?embed) runs out of sight in a tiny frame, and the converter's Head, Hair and Face tabs drive it:
   GrugStudio.set() for the head shape, head size, hair style and colour, eyes, brows, mouth, brow colour and skin, and
   the studio's own sliders (#sl0 to #sl5 on its Eyes, Brows and Mouth pages) for where each face part sits. Then it
   reads back what the studio made, as its .glb download does (buildCharacterGLB): the head shape (roundHeadGeo), the
   face painted on the head's picture (headTex) and the hair (hairExport), in the studio's units with the head size
   applied, and hands them to the world (play/lobby.js), which draws them on the blocky and the Kenney characters.
   The frame is 2 pixels and invisible but stays in the page, because the studio's face moves on its own animation frames.
   Not here yet: the studio's Cut and Tufts tools, which shape hair with a brush on its own 3D view.
   GrugHeadMaker.make(look) gives a Promise of { head: {p, n, t, i}, hair: {p, n, i} or null, color, tex (an ImageBitmap) },
   or of null when a newer look was asked for meanwhile. */
(() => {
'use strict';
const ADJ0 = { y: 0, size: 1, x: 1, rot: 0, sx: 1, sy: 1 }, MOUTH0 = { y: 0, size: 1, x: 0, rot: 0, sx: 1, sy: 1 };
// the studio's sliders, in its order, for a face part: [key, words, lowest, highest, step]
const SLIDERS = {
  eye: [['y', 'Up / down', -70, 70, 1], ['size', 'Size', 0.4, 1.9, 0.01], ['x', 'Spacing', 0.4, 1.8, 0.01], ['rot', 'Twist', -60, 60, 1], ['sx', 'Width', 0.5, 1.8, 0.01], ['sy', 'Height', 0.4, 1.8, 0.01]],
  brow: [['y', 'Up / down', -70, 70, 1], ['size', 'Size', 0.4, 1.9, 0.01], ['x', 'Spacing', 0.4, 1.8, 0.01], ['rot', 'Twist', -60, 60, 1], ['sx', 'Width', 0.5, 1.8, 0.01], ['sy', 'Height', 0.4, 1.8, 0.01]],
  mouth: [['y', 'Up / down', -70, 70, 1], ['size', 'Size', 0.4, 1.9, 0.01], ['x', 'Left / right', -40, 40, 1], ['rot', 'Tilt', -60, 60, 1], ['sx', 'Width', 0.5, 1.8, 0.01], ['sy', 'Height', 0.4, 1.8, 0.01]],
};
const adj0 = part => Object.assign({}, part === 'mouth' ? MOUTH0 : ADJ0);
let frame = null, readyP = null, opts = null;
const applied = {};
function ready() {
  if (readyP) return readyP;
  readyP = new Promise((ok, no) => {
    frame = document.createElement('iframe');
    frame.src = '/character/?embed'; frame.tabIndex = -1; frame.setAttribute('aria-hidden', 'true'); frame.title = '';
    frame.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;border:0;opacity:0;pointer-events:none;z-index:-1';
    document.body.appendChild(frame);
    const t0 = Date.now(), poll = () => {
      let w = null; try { w = frame.contentWindow; } catch (e) {}
      if (w && w.GrugStudio && w.GrugStudio.set && w.document.querySelector('#cats')) { try { opts = w.GrugStudio.options(); } catch (e) {} setTimeout(() => ok(w), 300); return; }
      if (Date.now() - t0 > 60000) { no(new Error('The studio did not start')); return; }
      setTimeout(poll, 200);
    };
    poll();
  });
  return readyP;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
// one face part's sliders, through the studio's own page (its face values live inside it)
async function slide(w, part, adj) {
  const want = Object.assign(adj0(part), adj || {}), have = applied[part] || adj0(part);
  if (SLIDERS[part].every(([k]) => +want[k] === +have[k])) return false;
  const d = w.document; d.querySelector(`#cats .cat[data-c=${part}]`).click(); await wait(30);
  SLIDERS[part].forEach(([k], i) => { const s = d.getElementById('sl' + i); if (!s || +s.value === +want[k]) return; s.value = want[k];
    s.dispatchEvent(new w.Event('input', { bubbles: true })); s.dispatchEvent(new w.Event('change', { bubbles: true })); });
  applied[part] = want; return true;
}
async function run(L) {
  const w = await ready();
  await w.GrugStudio.set({ skin: L.tone || '#eab892', head: L.head || 'Classic', headSize: +L.headSize || 1.1, hair: L.style || 'None', hairColor: L.hair || '#5a3a22',
    eyes: L.eyes | 0, brows: L.brows | 0, mouth: L.mouth | 0, browColor: L.browColor || '#2a1d18' });
  let moved = false; for (const part of ['eye', 'brow', 'mouth']) moved = (await slide(w, part, (L.adj || {})[part])) || moved;
  await wait(moved ? 650 : 250);   // the studio eases a face part to its new place, and paints the face as it goes
  const out = w.eval(`(() => { const g = roundHeadGeo(Object.assign({}, HEAD)), hx = window.hairExport ? hairExport() : null, hs = (window.CH && CH.headSize) || 1;
    const tex = headTex(hexRgb(document.getElementById('skin').value));
    const S = (p, k) => { const o = new Float32Array(p.length); for (let i = 0; i < p.length; i += 3) { o[i] = p[i] * hs; o[i + 1] = 4 + (p[i + 1] + k - 4) * hs; o[i + 2] = p[i + 2] * hs; } return o; };
    return { head: { p: S(g.p, 0), n: Float32Array.from(g.n), t: Float32Array.from(g.t), i: Uint32Array.from(g.i) },
      hair: hx && hx.pos.length ? { p: S(hx.pos, 4), n: Float32Array.from(hx.nor), i: Uint32Array.from(hx.idx) } : null, color: CH.hairColor, tex }; })()`);
  out.tex = await createImageBitmap(out.tex);
  // the face alone (the studio's HEAD_FACE: its parts on a clear 600 x 488 picture), the square the parts sit in
  const F = w.HEAD_FACE, c = document.createElement('canvas'); c.width = c.height = 128;
  if (F && F.width) c.getContext('2d').drawImage(F, 100, 40, 400, 400, 0, 0, 128, 128);
  out.face = await createImageBitmap(c);
  return out;
}
// the newest look wins: one asked for while another is being made waits, and only the last one waiting is made
let want = null, busy = false, waiters = [];
function make(L) {
  want = JSON.parse(JSON.stringify(L || {}));
  return new Promise((ok, no) => { waiters.push({ ok, no }); pump(); });
}
async function pump() {
  if (busy) return;
  if (!want) { pumpOthers(); return; }
  busy = true;
  const L = want, ws = waiters; want = null; waiters = [];
  let r = null, err = null; try { r = await run(L); } catch (e) { err = e; }
  busy = false;
  if (want) ws.forEach(x => x.ok(null)); else ws.forEach(x => err ? x.no(err) : x.ok(r));
  pump();
}
/* heads for the lobby's other players (makeFor): their own queue, made only while yours waits for nothing, one at a time,
   so they never hold up or replace your own. Afterwards the studio is left on their look: the next make() sets yours
   again in full. */
const others = [];
function makeFor(L) { return new Promise(ok => { others.push({ L: JSON.parse(JSON.stringify(L || {})), ok }); pump(); }); }
async function pumpOthers() {
  if (busy || want || !others.length) return; busy = true;
  const job = others.shift(); let r = null; try { r = await run(job.L); } catch (e) {}
  busy = false; job.ok(r); pump();
}
window.GrugHeadMaker = { ready, make, makeFor, SLIDERS, adj0, options: () => opts };
})();
