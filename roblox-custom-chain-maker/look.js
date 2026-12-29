// The pictured tabs and Shuffle. The maker itself is tool.js; this only looks at its choices and presses them.
const all = (q, el = document) => [...el.querySelectorAll(q)];
const tabs = all('.mk-tabs .tile');

// Each tab shows what is picked in it: the maker draws every .tile, so a tab only has to name the pick.
const sync = () => {
  for (const tab of tabs) {
    const pick = document.querySelector(`.mk-tiles .tile[data-kind="${tab.dataset.kind}"][aria-pressed=true]`);
    if (!pick || pick.dataset.key === tab.dataset.key) continue;
    tab.dataset.key = pick.dataset.key;
    tab.style.setProperty('--bg', pick.style.getPropertyValue('--bg'));
  }
};
new MutationObserver(sync).observe(document.getElementById('controls'), { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });

// Shuffle keeps your words, your picture and the kind of pendant, and rolls the rest.
const any = list => list[Math.floor(Math.random() * list.length)];
const roll = id => any(all(`#${id} .tile:not([aria-pressed=true])`))?.click();
const flip = (name, chance) => {
  const box = document.querySelector(`[data-check="${name}"]`);
  if (box.checked !== Math.random() < chance) box.click();
};
document.getElementById('shuffle').onclick = () => {
  for (const id of ['metals', 'styles', 'jewels', 'fonts', 'cuts']) roll(id);
  const charms = all('#charms .tile');
  (Math.random() < .45 ? charms[0] : any(charms)).click();
  flip('icedLinks', .4); flip('icedText', .6); flip('icedFrame', .6);
  any(all('.back')).click();
};
