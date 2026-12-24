// Our own drop-down in the brand kit look, in place of the browser's. A button that opens a card of choices, with a picture each where there is one.
// It lies in the browser's top layer (popover), so nothing around it cuts it off. Arrow keys, Home, End, letters, Enter and Escape work as in any list.
/* opts: [{ label, pic, note }], pic: a node or nothing. at: the one picked. cols: how many side by side. pick(i) */
let open = null; const shut = back => { const o = open; if (!o) return; open = null; o.box.remove(); o.btn.setAttribute('aria-expanded', 'false'); if (back) o.btn.focus({ preventScroll: true }); };
addEventListener('pointerdown', e => { if (open && !open.box.contains(e.target) && !open.btn.contains(e.target)) shut(); }, true); addEventListener('resize', () => shut()); addEventListener('scroll', e => { if (open && !open.box.contains(e.target)) shut(); }, true);
export const closeMenu = () => shut();
export function menu(el, name, opts, at, pick, { cols = 1, key = name, host } = {}) {
  const face = (o, note) => [...(o.pic ? [el('i', { class: 'tm-m-pic' }, o.pic())] : []), el('span', {}, o.label, ...(note && o.note ? [el('small', {}, o.note)] : []))];
  const btn = el('button', { type: 'button', class: 'tm-menu', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-label': `${name}: ${opts[at]?.label || ''}`, 'data-f': key, onclick: () => open?.btn === btn ? shut(true) : show(), onkeydown: e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(); } } }, ...face(opts[at] || opts[0]), el('b', { class: 'tm-m-arrow' }));
  function show() {
    shut(); const all = opts.map((o, i) => el('button', { type: 'button', role: 'option', class: 'tm-m-one', tabindex: '-1', 'aria-selected': String(i === at), onclick: () => { shut(true); pick(i); } }, ...face(o, true)));
    const box = el('div', { class: 'tm-m-box' + (opts[0].pic ? ' has-pics' : ''), role: 'listbox', 'aria-label': name, popover: 'manual', style: `--cols:${cols}` }, ...all); (host || btn.closest('.tm')).append(box); try { box.showPopover(); } catch { }
    // under the button or over it, wherever there is more room, and never past the edge of the screen
    const b = btn.getBoundingClientRect(), w = Math.min(innerWidth - 16, Math.max(b.width, box.offsetWidth)); box.style.width = w + 'px'; const h = box.offsetHeight, up = innerHeight - b.bottom < h + 16 && b.top > innerHeight - b.bottom;
    box.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.right - w)) + 'px'; box.style.top = Math.max(8, up ? b.top - h - 8 : Math.min(innerHeight - h - 8, b.bottom + 8)) + 'px'; box.dataset.up = up;
    open = { btn, box }; btn.setAttribute('aria-expanded', 'true'); let typed = '', last = 0; const to = i => all[Math.max(0, Math.min(all.length - 1, i))].focus({ preventScroll: false }); to(at);
    box.addEventListener('keydown', e => { const i = all.indexOf(document.activeElement), step = { ArrowDown: cols, ArrowUp: -cols, ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (step) to(i + step); else if (e.key === 'Home') to(0); else if (e.key === 'End') to(all.length); else if (e.key === 'Escape') { e.stopPropagation(); shut(true); } else if (e.key === 'Tab') return shut(true); else if (e.key.length === 1 && e.key !== ' ') { typed = e.timeStamp - last < 700 ? typed + e.key : e.key; last = e.timeStamp; const k = opts.findIndex(o => o.label.toLowerCase().startsWith(typed.toLowerCase())); if (k >= 0) to(k); } else return; e.preventDefault(); });
  }
  return btn;
}
