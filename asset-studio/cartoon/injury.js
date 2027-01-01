// Injuries for the cartoony heads: Noelle's drawn ones (black eye, bruise, cut, split lip, bloody nose), in ten steps.
// Works in a page and in a worker, and needs nothing else. It reads the heads' own data under the names the head files use
// (Head.extras.hurt, and looks.main.faces[name].pic), so a page that loads the big head files can use it as it is.
//   GrugInjury.layers(face, hurt, { amount, seed, puffy })   what to draw over a clean face, in order
//   GrugInjury.panel(host, { set, live })                    the slider with its two buttons
(self => {
  const STEPS = 10, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // the order of a head file's places: nose, chin, then left and right of cheekbone, cheek, jaw, brow, forehead, temple (the person's own left)
  const PLACES = ['nose', 'chin', 'cheekboneLeft', 'cheekboneRight', 'cheekLeft', 'cheekRight', 'jawLeft', 'jawRight'];
  const random = seed => { let s = (Math.imul(seed | 0, 48271) ^ 0x5bd1e995) >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  // Where things go. Seed 0 is the set that was drawn for this person. Any other seed moves the bruise, the cut and the bloody nostril, and may leave one of them out.
  // The black eye keeps its side: that eye was drawn for this face. The bruise stays on the other side of the face, so the two never run together.
  function plan(hurt, seed) {
    if (!seed) return { bruise: null, cut: null, other: false, nose: true, lip: true };
    const r = random(seed), pick = l => l[Math.floor(r() * l.length)], eye = hurt.eye, far = eye === 'Left' ? 'Right' : 'Left', beard = hurt.beard;
    const bruise = pick(beard ? ['cheekbone'] : ['cheekbone', 'cheek', 'jaw']), free = { cheekbone: ['jaw' + far], cheek: [], jaw: ['cheekbone' + far] }[bruise];
    const cut = beard ? null : pick(['cheek' + eye, 'jaw' + eye, 'chin', ...free]), some = r();
    return { bruise: bruise + far, cut, other: r() < .5, nose: some > .25, lip: some < .8 && cut !== 'chin' };
  }
  // face: { nose, cut, bruise, lip, at } in points of the head's 2048 x 1024 picture. Gives [picture, x, y, turned round?] for under the mouth, on the lip and on top, and which drawing of the hurt eye to use
  function layers(face, hurt, o) {
    const a = clamp(o?.amount || 0, 0, 1), n = a > .001 ? Math.max(1, Math.round(a * STEPS)) : 0, out = { under: [], lip: [], over: [], eye: 0, side: hurt.eye }; if (!n) return out;
    const P = plan(hurt, o.seed), spot = (name, own) => { if (!name) return own; const [x, y] = face.at[PLACES.indexOf(name)]; return name === 'chin' ? [x, y + 12] : name.startsWith('jaw') ? [x + (x > 1024 ? 12 : -12), y] : [x, y]; }, // clear of the lips
      bit = (list, kind, at, turn) => { const p = hurt.pieces[kind][n - 1]; if (p) list.push([p[0], Math.round(at[0] + p[1]), Math.round(at[1] + p[2]), turn ? Math.round(2 * at[0]) : 0]); };
    const cut = spot(P.cut, face.cut), nose = [hurt.noseAt[0] + face.nose[0], hurt.noseAt[1] + face.nose[1]], turn = !!P.cut && cut[0] > 1024 !== face.cut[0] > 1024;
    bit(out.under, 'bruise', spot(P.bruise, face.bruise)); bit(out.under, 'eye', hurt.eyeAt); if (!P.cut) bit(out.under, 'specksCut', cut);
    if (P.nose) { bit(out.under, 'specksNose', nose, P.other); bit(out.under, 'nose', nose, P.other); }
    if (P.lip) bit(out.lip, 'lip', face.lip);
    bit(out.over, 'cut', cut, turn); out.eye = o.puffy === false || a < .15 ? 0 : a < .5 ? 1 : a < .85 ? 2 : 3; return out;
  }
  const draw = (pen, pics, list) => { for (const [i, x, y, turn] of list) { const p = pics[i]; if (!turn) { pen.drawImage(p, x, y); continue; } pen.save(); pen.translate(turn, 0); pen.scale(-1, 1); pen.drawImage(p, x, y); pen.restore(); } };
  // what a page keeps of it: [step 0 to 10, seed, puffy eye 1 or 0], or nothing at all for somebody unhurt
  const clean = h => { if (!Array.isArray(h)) return undefined; const n = clamp(Math.round(+h[0] || 0), 0, STEPS), s = Math.round(+h[1] || 0); return n ? [n, s > 0 && s < 1e6 ? s : 0, h[2] === 0 ? 0 : 1] : undefined; };
  const open = h => h ? { amount: h[0] / STEPS, seed: h[1], puffy: h[2] !== 0 } : null;

  // ---------- the slider. host: an empty element. set(h): somebody let go of it or pressed a button. live(h): while it moves
  function panel(host, { set, live }) {
    host.classList.add('injury'); host.innerHTML = '<label><span>Injury</span><input type="range" min="0" max="10" step="1" value="0" aria-label="Injury"></label><div class="more" hidden><button type="button" data-k="random" title="Random places"><i data-g-icon="dice"></i><span>Random places</span></button><button type="button" data-k="puffy" title="Puffy eye" aria-pressed="true"><i data-g-icon="eye_closed"></i><span>Puffy eye</span></button></div>';
    const bar = host.querySelector('input'), more = host.querySelector('.more'), [dice, puffy] = more.children; let seed = 0, puff = 1;
    const now = () => clean([+bar.value, seed, puff]), paint = () => { bar.style.setProperty('--at', bar.value * 10 + '%'); more.hidden = !+bar.value; puffy.setAttribute('aria-pressed', !!puff); bar.setAttribute('aria-valuetext', +bar.value ? bar.value * 10 + '%' : 'None'); };
    bar.oninput = () => { paint(); live?.(now()); }; bar.onchange = () => { paint(); set(now()); };
    dice.onclick = () => { seed = 1 + Math.floor(Math.random() * 99999); set(now()); }; puffy.onclick = () => { puff = puff ? 0 : 1; paint(); set(now()); };
    paint(); window.GRUG?.hydrate?.(host);
    return { show(h) { if (host.matches(':active') && document.activeElement === bar) return; [bar.value, seed, puff] = h || [0, 0, 1]; paint(); } };
  }
  self.GrugInjury = { STEPS, PLACES, plan, layers, draw, clean, open, panel };
})(self);
