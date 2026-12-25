// A part of the converter's way through for a thing that is one line of text, its code, out of a catalog without an end: the horse (horse.js) and its armor (barding.js). Pack Shack's catalog has the pictures of the
// finished ones as files, and its worker makes the new ones. thing.js does the same for the makers that work with a seed and a look.
/* host: { items(), put({ slot: thing or null }), back(), next(), home(), show(what for the 3D picture) }
   K: { cls, key: where its own state is kept, art: the folder with the finished ones' pictures, fresh: the worker for new ones, list: its name there, finished: [{ id, code, name }], kinds: [[id, name]], kindOf(code), first, title(code), read(code) -> a clean one or null, roll(kind) -> a code,
        extra: more that is kept, clean(state, what was stored), pull(state): what the pack has, tabs(T) -> { name: () => rows }, foot(T) -> what stands over Back and Next, pic(code) -> a small picture of any one, show(state), save(state), flat(state) } */
import { menu } from '../tool-maker/page/menu.js'; import { el, icon, on, btn, round, pill, hold, bench } from './ui.js'; import { hand, canvas } from './work.js'; import { list } from './list.js';
export function coded(host, K) {
  const s = { code: K.first, size: 16, ...K.extra }, was = [], KINDS = [['', 'All kinds'], ...K.kinds]; let kind = '', tab = 'Design', all = null, pose = 0;
  const keep = () => { try { localStorage.setItem(K.key, JSON.stringify({ ...s, kind })); } catch { } };
  try { const o = JSON.parse(localStorage.getItem(K.key)), c = o && K.read(o.code); if (c) { s.code = c; s.size = o.size === 8 ? 8 : 16; K.clean?.(s, o); if (KINDS.some(k => k[0] === o.kind)) kind = o.kind; } } catch { } K.pull(s);

  const fresh = hand(K.fresh), known = new Map(K.finished.map(x => [x.code, x])), one = c => { const x = known.get(c); return x ? { id: c, name: x.name, src: K.art + x.id + '.webp' } : { id: c, name: K.title(c), pic: () => K.pic(c) }; };
  const more = () => fresh.ask({ list: K.list, want: { type: kind, style: '', color: '', tag: [] }, turn: pose++ }).then(d => { if (d.none) return null; const c = canvas(d), t = el('canvas', { width: 160, height: 128 }), g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 160, 128); return { id: d.id, name: d.name, pic: () => t }; });
  const first = () => K.finished.filter(x => !kind || K.kindOf(x.code) === kind).sort((a, b) => (b.code === K.first) - (a.code === K.first)).map(x => one(x.code));

  const { root, $, page, choices } = bench('is-thing is-coded ' + K.cls, { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { K.save(s); keep(); host.next(); } });
  $('.tm-side').prepend(el('div', { class: 'ar-kind' })); if (K.foot) $('.tm-foot').prepend(el('div', { class: 'tm-slot' }));
  const step = () => { was.push(JSON.stringify(s)); if (was.length > 60) was.shift(); }, act = f => () => { step(); f(); draw(); }, T = { s, act, draw: () => draw(), tab: () => tab };
  const endless = () => { const L = list({ first, more, same: a => a.id === s.code, pick: a => { step(); s.code = a.id; L.mark(); keep(); head(); K.show(s); } }); return L; };
  function random() { let c = s.code; while (c === s.code) c = K.roll(kind); s.code = c; all?.front(one(c)); }
  const head = () => hold(root, () => $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) Object.assign(s, JSON.parse(o)); draw(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(random), { 'data-f': 'random' }, icon('dice'), 'Random')));
  function draw() {
    keep(); K.show(s); const P = { Design: null, ...K.tabs(T) }; if (!(tab in P)) tab = 'Design'; const long = tab === 'Design'; hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(n => btn('', act(() => { s.size = n; }), { ...on(s.size === n), 'data-f': 'x' + n }, 'x' + n)))); $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()));
      $('.ar-kind').replaceChildren(menu(el, 'Kind', KINDS.map(k => ({ label: k[1] })), KINDS.findIndex(k => k[0] === kind), i => { kind = KINDS[i][0]; tab = 'Design'; fresh.drop(() => true); all?.start(kind ? null : one(s.code)); draw(); }, { cols: innerWidth < 480 || KINDS.length > 9 ? 2 : 1, key: 'kind' })); head();
      if (K.foot) $('.tm-slot').replaceChildren(...K.foot(T));
      $('.tm-tabs').replaceChildren(...Object.keys(P).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      root.classList.toggle('is-long', long); if (!long) return choices(P[tab]());
      const b = $('.tm-body'), y = all?.room.scrollTop; $('.tm-dots').replaceChildren(); if (!all) { all = endless(); b.replaceChildren(all.room); all.start(kind ? null : one(s.code)); } else if (b.firstChild !== all.room) { b.replaceChildren(all.room); all.room.scrollTop = all.y || 0; } else all.room.scrollTop = y; all.mark(); all.fill();
    });
  }
  new ResizeObserver(() => { if (tab === 'Design') all?.fill(); }).observe($('.tm-body')); root.addEventListener('scroll', e => { if (all && e.target === all.room) all.y = all.room.scrollTop; }, true);
  return { root, draw, flat: () => K.flat(s), open() { K.pull(s); draw(); }, get pad() { return 16; } };
}
/* choices with a picture each. pic(id): something to show */
export function tiles(L, at, pick, pic, key) {
  const i = L.findIndex(x => x[0] === at), far = L.map((x, k) => k).sort((a, b) => Math.abs(b - i) - Math.abs(a - i)), art = []; for (const k of far) art[k] = pic(L[k][0]);   // the one that is on and those around it are asked for last: what is asked for last is drawn first
  return el('div', { class: 'tm-designs' }, ...L.map(([id, name], k) => btn('tm-design', pick(id), { ...on(id === at), 'data-f': key + id }, el('i', {}, art[k]), el('span', {}, name))));
}
