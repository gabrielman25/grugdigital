// Small helpers for making the page's elements. The icons are the brand kit's (window.GRUG, static/grug/grug.js).
export const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v); e.append(...c.flat().filter(x => x != null && x !== false)); return e; };
export const icon = n => { const t = document.createElement('template'); t.innerHTML = window.GRUG.icon(n); return t.content.firstElementChild; };
export const btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
export const round = (n, name, act, a = {}) => btn('ha-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(n));
/* what is drawn anew keeps the focus of whoever uses a keyboard */
export function keepFocus(box, act) { const f = box.contains(document.activeElement) ? document.activeElement.dataset.f : null; act(); if (f) box.querySelector(`[data-f="${CSS.escape(f)}"]`)?.focus({ preventScroll: true }); }
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
