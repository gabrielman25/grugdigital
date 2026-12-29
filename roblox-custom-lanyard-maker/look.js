// The pictured tabs and Shuffle. The maker itself is tool.js; this only looks at its choices and presses them.
const $ = id => document.getElementById(id);
const all = q => [...document.querySelectorAll(q)];
const any = list => list[Math.floor(Math.random() * list.length)];

// Each tab shows what is picked in it, copied from the maker's own previews.
const copy = (from, to) => {
  if (!from?.width || !from.height) return;
  to.width = from.width; to.height = from.height;
  to.getContext('2d').drawImage(from, 0, 0);
};
let due = 0;
const paint = () => {
  due = 0;
  const pick = q => document.querySelector(q + ' [aria-pressed=true]')?.dataset.value;
  copy($('pat-' + pick('#patterns')) || $('strip'), $('tab-ribbon'));
  copy($('preview-' + pick('#layouts')), $('tab-badge'));
  $('tab-spot').src = './pics/' + (pick('#placement') || 'neck') + '.webp';
};
const soon = () => { clearTimeout(due); due = setTimeout(paint, 180); };
new MutationObserver(soon).observe($('controls'), { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'width', 'height'] });
$('controls').addEventListener('input', soon);
$('palette').addEventListener('click', soon);

// Shuffle keeps your words, your pictures and where you wear it, and rolls the rest.
const roll = (q, skip = []) => any(all(q + ' button:not([aria-pressed=true])').filter(b => !skip.includes(b.dataset.value)))?.click();
const setting = (name, value) => {
  const el = document.querySelector(`#ribbon [data-setting="${name}"]`);
  if (el.type === 'checkbox') el.checked = value; else el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
};
$('shuffle').onclick = () => {
  roll('#palette');
  if ($('whole-ribbon').getAttribute('aria-pressed') !== 'true') roll('#patterns', ['logo']);
  if (document.querySelector('#layouts [aria-pressed=true]')?.dataset.value !== 'full') roll('#layouts', ['full']);
  roll('#finishes');
  setting('repeat', 2 + Math.floor(Math.random() * 5));
  setting('stitch', Math.random() < .5);
};
