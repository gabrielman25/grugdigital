import { paletteFor, sourceItem } from './paint.js';
import { MIN_SCALE, MAX_SCALE } from './world.js';

// Changing modes temporarily restores the exact original recipe for GLB.
// Returning to the unchanged item can resume its non-destructive finish.
const remembered = new WeakMap();

export function quickTools(app, cur, options, onPaint) {
  const pan = app.main.querySelector('.item .pan'),
    rand = pan?.querySelector('.make [data-act=rand]');
  if (!rand) return;
  const undo = pan.querySelector('[data-act=undo]'),
    own = pan.querySelector('.own');
  const earlier = remembered.get(cur);
  if (earlier?.base === cur.it && earlier.key === app.same(cur.it)) {
    cur.it = earlier.variant;
    cur.name();
  }
  remembered.delete(cur);
  const kit = document.createElement('div');
  kit.className = 'mx-quick';
  kit.innerHTML = `<div class="mx-q-head"><b></b><button type="button" class="mx-link mx-plain">Original colors</button></div>
 <div class="mx-swatches" role="group" aria-label="Roblox Part colors"></div>
 <label class="mx-quick-size">World scale <input type="range" min="${MIN_SCALE}" max="${MAX_SCALE}" step="1"><output></output></label>
 <div class="mx-shape"><b>Full model</b><button type="button" class="mx-link mx-roll">Randomize shape</button></div>`;
  own.prepend(kit);
  const q = (s) => kit.querySelector(s);
  const scale = q('input'),
    output = q('output'),
    swatches = q('.mx-swatches');
  const original = rand.lastChild.textContent;
  rand.lastChild.textContent = 'Randomize colors';
  rand.title = 'Change Roblox Part colors only. Keep this shape and size.';
  const originalUndo = undo?.title;
  const select = (next) => {
    if (q('.mx-roll').disabled) return;
    onPaint(next);
  };
  let full = false,
    palette,
    base;
  function roll(e) {
    const button = e.target.closest('button');
    if (full || !button) return;
    if (button === rand) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const variants = palette?.options.filter((o) => o.v !== cur.it.p.robloxPaint?.to);
      if (variants?.length) {
        const pick = variants[Math.floor(Math.random() * variants.length)];
        select({ from: palette.from, to: pick.v });
      } else select(null);
    } else if (button === undo && cur.it.p.robloxPaint && !JSON.parse(cur.first).robloxPaint) {
      // Reverting just a finish needs no generator. If there are older
      // geometry edits, leave the ordinary 'Back to original' action intact.
      const it = sourceItem(cur.it);
      if (it.seed === cur.seed && JSON.stringify(it.p) === cur.first) {
        e.preventDefault();
        e.stopImmediatePropagation();
        select(null);
      }
    }
  }
  pan.addEventListener('click', roll, true);
  q('.mx-roll').onclick = () => {
    full = true;
    const locked = rand.disabled;
    try {
      rand.disabled = false;
      rand.click();
    } finally {
      full = false;
      rand.disabled = locked;
    }
  };
  q('.mx-plain').onclick = () => select(null);
  scale.oninput = () => options.apply({ ...options.get(), scale: Number(scale.value) });
  const size = () => {
    scale.value = options.get().scale;
    output.value = scale.value + '%';
    scale.setAttribute('aria-valuetext', output.value);
  };
  size();
  return {
    refresh(result, styles, busy) {
      if (result && styles && styles !== base) {
        base = styles;
        palette = paletteFor(app, cur.it, result, styles);
        q('.mx-q-head b').textContent = palette.label + ' · Parts';
        swatches.replaceChildren();
        for (const { v, hex, name } of palette.options) {
          const b = document.createElement('button');
          b.type = 'button';
          b.style.setProperty('--paint', hex);
          b.dataset.rgb = v;
          b.title = name;
          b.setAttribute('aria-label', name);
          b.onclick = () =>
            select(cur.it.p.robloxPaint?.to === v ? null : { from: palette.from, to: v });
          swatches.append(b);
        }
      }
      size();
      const finish = cur.it.p.robloxPaint;
      rand.classList.toggle('mx-finished', !!finish);
      if (finish) {
        const color = finish.palette?.[Math.floor(finish.palette.length / 2)] ?? finish.to;
        rand.style.setProperty('--paint', '#' + color.toString(16).padStart(6, '0'));
      }
      rand.disabled = busy || !palette?.options.length;
      q('.mx-roll').disabled = busy;
      q('.mx-plain').disabled = !finish || busy;
      for (const b of swatches.children) {
        b.setAttribute('aria-pressed', String(Number(b.dataset.rgb) === finish?.to));
        b.disabled = busy;
      }
      if (!palette?.options.length && !busy) {
        rand.title = 'This asset has a single color. Open Customize to change its shape.';
      } else rand.title = 'Change Roblox Part colors only. Keep this shape and size.';
      if (undo && finish) undo.title = 'Restore original model and colors';
      else if (undo) undo.title = originalUndo;
    },
    dispose() {
      pan.removeEventListener('click', roll, true);
      rand.lastChild.textContent = original;
      rand.classList.remove('mx-finished');
      rand.style.removeProperty('--paint');
      rand.removeAttribute('title');
      rand.disabled = false;
      if (undo) undo.title = originalUndo;
      kit.remove();
      if (app.cur === cur && cur.it.p.robloxPaint) {
        const variant = cur.it,
          base = sourceItem(variant);
        cur.it = base;
        remembered.set(cur, { base, key: app.same(base), variant });
        cur.name();
      }
    },
  };
}
