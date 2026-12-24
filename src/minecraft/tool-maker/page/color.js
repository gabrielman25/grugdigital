// Any color, in our own picker instead of the browser's: a field to drag in (how strong, how bright) and a rainbow slider under it.
import { pop } from './menu.js';
const hsv = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), x = Math.max(r, g, b), d = x - Math.min(r, g, b); return [d ? (x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0, x ? d / x : 0, x]; };
const rgb = (h, s, v) => '#' + [5, 3, 1].map(n => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0'); }).join('');
const clip = v => Math.max(0, Math.min(1, v));
/* the button that opens it. pick(hex) comes once, when a drag ends or a key is let go */
export function color(el, name, at, face, pick, key) {
  const btn = el('button', { type: 'button', class: face.class, title: 'Any color', 'aria-label': `${name}: any color`, 'aria-haspopup': 'dialog', 'aria-expanded': 'false', style: face.style, 'data-f': key, onclick: () => open() }, ...face.inside);
  function open() {
    let [h, s, v] = hsv(at || '#3cf0ff'), was = at; const dot = el('i', {}), field = el('div', { class: 'tm-c-field', tabindex: '0', role: 'slider', 'aria-label': `${name}: strength and brightness` }, dot), hue = el('input', { type: 'range', class: 'g-range tm-c-hue', min: 0, max: 359, step: 1, value: Math.round(h), 'aria-label': `${name}: hue` }), box = el('div', { class: 'tm-c-box', role: 'dialog', 'aria-label': name }, field, hue);
    const draw = () => { const c = rgb(h, s, v); field.style.backgroundColor = rgb(h, 1, 1); dot.style.cssText = `left:${s * 100}%;top:${(1 - v) * 100}%;background:${c}`; field.setAttribute('aria-valuetext', c); field.setAttribute('aria-valuenow', Math.round(v * 100)); hue.style.setProperty('--thumb', rgb(h, 1, 1)); }, send = () => { const c = rgb(h, s, v); if (c !== was) pick(was = c, true); };
    const put = e => { const r = field.getBoundingClientRect(); s = clip((e.clientX - r.left) / r.width); v = 1 - clip((e.clientY - r.top) / r.height); draw(); };
    field.addEventListener('pointerdown', e => { field.setPointerCapture(e.pointerId); put(e); }); field.addEventListener('pointermove', e => { if (field.hasPointerCapture(e.pointerId)) put(e); }); field.addEventListener('pointerup', send);
    field.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); s = clip(s + d[0] * .05); v = clip(v + d[1] * .05); draw(); }); field.addEventListener('keyup', send);
    hue.addEventListener('input', () => { h = +hue.value; draw(); }); hue.addEventListener('change', send); draw(); pop(btn, box, field);
  }
  return btn;
}
