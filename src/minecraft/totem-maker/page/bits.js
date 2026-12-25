// Small things that the page's parts share. ICONS is filled in by ../build.mjs from the brand kit: only the ones in use
import ICONS from 'icons';
export const icon = n => `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">${ICONS[n] || ''}</svg>`;
export const el = (tag, at = {}, text) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(at)) v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
export const button = (cls, name, text, label) => { const b = el('button', { type: 'button', class: cls, ...(label ? { 'aria-label': label, title: label } : {}) }); b.innerHTML = name ? icon(name) : ''; if (text) b.append(el('span', {}, text)); return b; };
export const CARDS = ['#9CC7EA', '#F6D57F', '#A9DCB6', '#F3B3A6', '#C7B8EE', '#9FDCD8', '#F7C3DC', '#C9DE8E', '#F4C48A'];
export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const hydrate = root => root.querySelectorAll('[data-i]').forEach(e => { e.insertAdjacentHTML('afterbegin', icon(e.dataset.i)); e.removeAttribute('data-i'); });
