// The page as one still screen: nothing on it scrolls. Settings are dealt out over pages (arrows, dots, a swipe or the Tab key), and what else fits into the pack
// opens over the bar at the bottom. How it is laid out is screen.css. Both files can be swapped for a layout the makers share.
import { pop } from '../../tool-maker/page/menu.js';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, at = {};
/* rows: the settings of a tab, one grid of small buttons ({ grid, size }), or one thing that fills the page ({ whole }). key: which page was open is kept by it */
export function pager(el, box, dots, round) {
  let key = '', now = [], left = null;
  const width = () => box.clientWidth, go = i => box.scrollTo({ left: Math.max(0, Math.min(now.length - 1, i)) * width(), behavior: calm ? 'instant' : 'smooth' });
  const mark = () => { const t = dots.querySelector('.sh-turn>b'); if (t) t.textContent = `${at[key] + 1} / ${now.length}`; dots.querySelectorAll('span button').forEach((b, k) => b.setAttribute('aria-current', String(k === at[key]))); };
  box.addEventListener('scroll', () => { const i = Math.round(box.scrollLeft / Math.max(1, width())); if (now.length < 2 || i === at[key] || i >= now.length) return; at[key] = i; mark(); }, { passive: true });
  let turned = 0; box.addEventListener('wheel', e => { if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; e.preventDefault(); if (Math.abs(e.deltaY) < 8 || now.length < 2 || e.timeStamp - turned < 300) return; turned = e.timeStamp; go(at[key] + Math.sign(e.deltaY)); }, { passive: false });
  function deal(k, rows, beside) {
    key = k; left = { k, rows, beside }; const H = box.clientHeight, W = width(); if (H < 40 || W < 40) return; now = []; const page = (...c) => { const p = el('div', { class: 'sh-page' }, ...c); now.push(p); return p; };
    if (rows.whole) page(rows.whole);
    else if (rows.grid) { const gap = 6, cols = Math.max(4, Math.floor((W - 32 + gap) / (rows.size + gap))), lines = Math.max(1, Math.floor((H - 8 + gap) / (rows.size + gap))), n = cols * lines; for (let i = 0; i < rows.grid.length; i += n) page(el('div', { class: rows.cls, style: `--cols:${cols};--lines:${lines}` }, ...rows.grid.slice(i, i + n))); at[k] ??= Math.max(0, Math.floor(rows.grid.findIndex(b => b.getAttribute('aria-pressed') === 'true') / n)); }
    else { box.replaceChildren(el('div', { class: 'sh-page' }, ...rows)); const high = rows.map(r => r.getBoundingClientRect().height); split = most => { const o = [[]]; let used = 0; rows.forEach((r, i) => { if (used + high[i] > most && o.at(-1).length) { o.push([]); used = 0; } o.at(-1).push(r); used += high[i]; }); return o; };
      let out = split(H + 1); for (let m = H - 8; m > 60; m -= 8) { const o = split(m); if (o.length > out.length) break; out = o; } /* as many on each, not one alone at the end (the shield chat's idea) */ out.forEach(l => page(...l)); }
    box.replaceChildren(...now); const n = now.length; at[k] = Math.max(0, Math.min(n - 1, at[k] || 0)); box.scrollTo({ left: at[k] * W, behavior: 'instant' });
    dots.replaceChildren(...(beside ? [beside] : []), ...(n > 1 ? [el('div', { class: 'sh-turn' }, round('arrow_left', 'Previous page', () => go(at[key] - 1)), n > 7 ? el('b', { class: 'g-num' }, `${at[k] + 1} / ${n}`) : el('span', {}, ...now.map((_, i) => el('button', { type: 'button', tabindex: '-1', 'aria-label': `Page ${i + 1} of ${n}`, 'aria-current': String(i === at[k]), onclick: () => go(i) }))), round('arrow_right', 'Next page', () => go(at[key] + 1)))] : []));
  }
  let was = ''; new ResizeObserver(() => { const s = box.clientWidth + 'x' + box.clientHeight; if (s === was) return; was = s; if (left && !box.contains(document.activeElement?.closest('.sh-page input[type=range]'))) deal(left.k, left.rows, left.beside); }).observe(box);
  return { deal, first: k => { delete at[k]; } };
}
/* "Add more to your pack": the page's own picture cards, over the bar */
export function more(el, btn) { const cards = document.querySelector('.ps-more .ps-small'); if (!cards) return; const box = el('div', { class: 'sh-more', role: 'dialog', 'aria-label': 'Add more to your pack' }, ...[...cards.children].map(c => { const k = c.cloneNode(true); k.querySelectorAll('img').forEach(i => i.removeAttribute('loading')); return k; })); pop(btn, box, box.querySelector('a')); }
