// The list without an end for the parts whose maker hands over whole designs with their pictures (barding.js): what is finished comes first, then new ones for as long as somebody scrolls.
import { el, btn } from './ui.js';
/* first(): [{ id, name, src: a picture's address, or pic(): something to show }], more(): a promise of a new one, or of null when there is none. same(one): is it the one that is on. pick(one) */
export function list({ first, more, same, pick }) {
  const room = el('div', { class: 'ar-list' }), grid = el('div', { class: 'tm-designs' }); room.append(grid); let rest = [], got = [], turn = 0;
  const dress = (b, a) => { b.item = a; b.dataset.f = 'd' + a.id; b.firstChild.replaceChildren(a.src ? el('img', { src: a.src, alt: '', loading: 'lazy', decoding: 'async' }) : a.pic()); b.lastChild.textContent = a.name; b.setAttribute('aria-pressed', String(same(a))); };
  const tile = a => { const b = btn('tm-design', () => b.item && pick(b.item), {}, el('i', {}), el('span', {})); got.push(b); if (a) dress(b, a); return b; };
  function add(k) { const t = turn, empty = []; grid.append(...Array.from({ length: k }, () => { const a = rest.shift(), b = tile(a); if (!a) empty.push(b); return b; })); for (const b of empty.reverse()) more().then(a => { if (t === turn) a ? dress(b, a) : b.remove(); }, () => { if (t === turn) b.remove(); }); }   // the last one is drawn first (work.js), so the top row is asked for last
  const fill = () => { while (room.clientHeight && room.scrollTop + room.clientHeight * 2.5 > room.scrollHeight && got.length < 3000) add(12); }, mark = () => { for (const b of got) if (b.item) b.setAttribute('aria-pressed', String(same(b.item))); };
  // the one that is on stands first, unless it is among the first ones anyway
  const front = a => { if (!got.slice(0, 9).some(b => b.item && b.item.id === a.id)) { const b = tile(a); got.unshift(got.pop()); grid.prepend(b); } mark(); room.scrollTop = 0; };
  const start = now => { turn++; got = []; rest = first(); grid.replaceChildren(); add(12); if (now) front(now); fill(); };
  room.addEventListener('scroll', fill, { passive: true });
  return { room, start, fill, mark, front };
}
