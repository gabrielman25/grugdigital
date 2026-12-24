// What the parts of the way through share: making buttons and rows in the sword maker's look (../tool-maker/page/maker.css), and the panel they sit in.
import { pager } from '../tool-maker/page/pages.js';
export const any = L => L[Math.floor(Math.random() * L.length)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v); e.append(...c); return e; };
export const icon = n => { const t = document.createElement('template'); t.innerHTML = window.GRUG.icon(n); return t.content.firstChild; }, on = v => ({ 'aria-pressed': String(!!v) });
export const btn = (cls, act, a = {}, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), round = (n, name, act, a = {}) => btn('tm-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n));
export const row = (name, ...c) => el('div', { class: 'tm-row' }, el('div', { class: 'tm-name' }, el('span', {}, name), el('b', {})), ...c), pill = (name, cls, L) => el('div', { class: 'tm-pill ' + cls, role: 'group', 'aria-label': name }, ...L);
// everything is drawn anew after a change: whoever uses a keyboard stays where they were
export const hold = (box, act) => { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); };
/* the empty part: the room for the 3D picture, the choices in pages, Back and Next. tab(): the one on show. draw(): called again when the panel gets another size */
export function bench(cls, { tab, draw, back, next }) {
  const root = el('div', { class: 'tm is-flow is-paged is-pet ' + cls }, el('div', { class: 'tm-stage is-held' }, el('div', { class: 'tm-tl' }), el('div', { class: 'tm-tr' }), el('div', { class: 'tm-low' })), el('div', { class: 'tm-side g-card' }, el('div', { class: 'tm-head' }), el('div', { class: 'tm-tabs', role: 'tablist' }), el('div', { class: 'tm-body', onscroll: () => page.turned() }), el('div', { class: 'tm-dots' }), el('div', { class: 'tm-foot' }, el('div', { class: 'tm-go' }, round('arrow_left', 'Back', back, { class: 'g-btn g-btn--icon g-btn--lg' }), btn('g-btn g-btn--primary g-btn--lg', next, { 'data-f': 'go' }, 'Next')))));
  const $ = s => root.querySelector(s), page = pager({ el, round, root, tab, on: () => true, calm });
  let high = ''; new ResizeObserver(() => { const b = $('.tm-body'), h = b.offsetHeight + 'x' + b.offsetWidth; if (h === high) return; high = h; draw(); }).observe($('.tm-body'));
  return { root, $, page, choices(rows) { $('.tm-body').replaceChildren(...rows); $('.tm-dots').replaceChildren(); page.deal($('.tm-body'), rows); } };
}
