// A panel's choices, side by side in pages, so there is never a scroll bar: arrows, dots, a swipe or the Tab key.
/* root: holds .tm-body (the pages) and .tm-dots. tab(): which panel is on show, on(): whether it is in pages at all. round(icon, name, act) and el make the buttons */
export function pager({ el, round, root, tab, on, calm }) {
  const $ = s => root.querySelector(s), pages = {};
  // the rows dealt out over pages as high as the panel
  function deal(box, rows) {
    const H = box.clientHeight - parseFloat(getComputedStyle(box).paddingTop) - 2, W = box.clientWidth; if (H < 60) return; const out = []; let now = null, used = 0; const add = (e, h) => { if (!now || used + h > H) { out.push(now = el('div', { class: 'tm-page' })); used = 0; } now.append(e); used += h; };
    const grid = box.querySelector('.tm-designs'); let per = 0, tall = 0, lines = 1; if (grid) { const B = [...grid.children], top = B[0].offsetTop, cols = B.findIndex(b => b.offsetTop > top); tall = (cols > 0 ? B[cols].offsetTop : top + B[0].offsetHeight + 8) - top; lines = Math.max(1, Math.round((H + 8) / tall)); tall = Math.min(tall * 1.2, (H + 8) / lines); per = lines * (cols > 0 ? cols : B.length); }   // as many rows as fit, a little lower or higher so they fill the page
    // a row of buttons that is higher than the panel goes on, under the same name, on the next page
    rows = rows.flatMap(r => { const seg = r.querySelector('.tm-seg'), name = r.querySelector('.tm-name'); if (!seg || r.offsetHeight <= H || name.querySelector('button')) return [r];
      const B = [...seg.children], top = B.map(b => b.offsetTop), tops = [...new Set(top)], line = tops[1] - tops[0], n = Math.max(1, Math.floor((H - r.offsetHeight + seg.offsetHeight + 5) / line)); if (!(line > 0) || tops.length <= n) return [r];
      return Array.from({ length: Math.ceil(tops.length / n) }, (_, i) => { const part = r.cloneNode(), s = seg.cloneNode(); s.append(...B.filter((_, k) => Math.floor(tops.indexOf(top[k]) / n) === i)); part.append(name.cloneNode(true), s); return part; }); });
    box.append(...rows);
    const high = new Map(rows.map(r => [r, r.offsetHeight]));
    for (const r of rows) if (r === grid) { const B = [...grid.children]; for (let i = 0; i < B.length; i += per) { const g = el('div', { class: grid.className, style: `grid-auto-rows:${tall - 8}px` }, ...B.slice(i, i + per)); now = null; add(g, Math.ceil(Math.min(per, B.length - i) / (per / lines)) * tall); } } else add(r, high.get(r));
    box.replaceChildren(...out); const n = out.length, there = out.findIndex(p => p.querySelector('.tm-design[aria-pressed=true]')), at = Math.min(n - 1, pages[tab()] ??= Math.max(0, there)); box.scrollTo({ left: at * W, behavior: 'instant' });
    const go = i => box.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * W, behavior: calm ? 'instant' : 'smooth' });
    if (n > 1) $('.tm-dots').replaceChildren(round('arrow_left', 'Previous page', () => go(pages[tab()] - 1)), n > 9 ? el('b', { class: 'tm-count g-num' }, `${at + 1} / ${n}`) : el('span', {}, ...out.map((_, i) => el('button', { type: 'button', onclick: () => go(i), 'aria-label': `Page ${i + 1} of ${n}`, 'aria-current': String(i === at), tabindex: '-1' }))), round('arrow_right', 'Next page', () => go(pages[tab()] + 1)));
  }
  function turned() { const box = $('.tm-body'), i = Math.round(box.scrollLeft / Math.max(1, box.clientWidth)); if (!on() || i === pages[tab()]) return; pages[tab()] = i; const c = $('.tm-count'); if (c) c.textContent = c.textContent.replace(/^\d+/, i + 1); [...$('.tm-dots').querySelectorAll('span button')].forEach((b, k) => b.setAttribute('aria-current', String(k === i))); }
  return { pages, deal, turned };
}
