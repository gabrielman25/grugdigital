/* A shuffled gallery of Grug-generated examples. No visitor events or account data.
   Skins use makeSkin(seed) and renderIso in the Minecraft editor. Asset filenames
   identify the exact public catalog cards whose preview canvases supplied the PNGs. */
(function () {
  'use strict';
  const panel = document.getElementById('grug-examples');
  if (!panel || !window.GRUG) return;
  const room = matchMedia('(min-width:80em) and (min-height:36em)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const list = panel.querySelector('ul');
  const play = panel.querySelector('[data-play]');
  const next = panel.querySelector('[data-next]');
  const skins = [
    ["mc-482", "Moss Hoodie", "lime"],
    ["mc-2012", "Pumpkin Miner", "teal"],
    ["mc-55", "Stone Guard", "yellow"],
    ["mc-109", "Shadow Gamer", "pink"],
    ["mc-970", "Stone Farmer", "lime"],
    ["mc-304", "Royal Rebel", "teal"],
    ["mc-128", "Ocean Butler", "yellow"],
    ["mc-31", "Bubblegum Crafter", "teal"],
    ["mc-800", "Cocoa Skater", "pink"],
    ["mc-705", "Royal Butler", "lime"]
  ];
  const assets = [
    ["monstertoad-rk", "Toast toad", "lime"],
    ["monsteranteater-ri", "Vacuum anteater", "yellow"],
    ["monsterray-rh", "Waffle ray", "teal"],
    ["elfsword-r3", "Vine blade", "yellow"],
    ["potion-r1", "Emberwake", "teal"],
    ["mburger-r3", "Garden burger", "pink"],
    ["roundshield-r0", "Viking shield", "yellow"],
    ["trophy-rk", "Cup trophy", "lime"],
    ["toonorc-r3", "Plaid orc", "pink"],
    ["toonwoman-r8", "Red bob", "teal"]
  ];
  // Alternate the tools, shuffle each deck without repeats and load only the next thumbnail.
  const decks = [[], []];
  let kind = Math.random() < .5 ? 0 : 1;
  let timer, loading = false, paused = reduced.matches;
  function choose() {
    const deck = decks[kind];
    if (!deck.length) deck.push(...(kind ? assets : skins));
    let i = Math.floor(Math.random() * deck.length);
    if (deck.length > 1 && list.querySelector('img[src$="/' + deck[i][0] + '.png"]')) i = (i + 1) % deck.length;
    return deck.splice(i, 1)[0];
  }
  function setControl() {
    play.title = paused ? 'Play examples' : 'Pause examples';
    play.setAttribute('aria-label', play.title);
    play.innerHTML = GRUG.icon(paused ? 'play' : 'pause');
  }
  function canRotate() {
    return room.matches && !paused && !document.hidden && !document.documentElement.classList.contains('gm-lock') &&
      !panel.matches(':hover') && !list.contains(document.activeElement);
  }
  function schedule() {
    clearTimeout(timer);
    if (room.matches && !paused && !document.hidden) timer = setTimeout(() => {
      if (canRotate()) advance(false);
      else schedule();
    }, 7200);
  }
  async function advance(manual) {
    if (loading || !room.matches) return;
    loading = true;
    clearTimeout(timer);
    const [key, name, accent] = choose();
    const skin = kind === 0;
    const image = new Image();
    image.alt = '';
    image.decoding = 'async';
    image.src = '/static/grug/examples/' + key + '.png';
    try {
      await image.decode();
      if (!room.matches || (!manual && !canRotate())) return;
      const row = document.createElement('li');
      const target = document.createElement('a');
      target.href = skin ? '/mcskins/#/editor' : '/asset-studio/#item-' + key;
      target.title = skin ? 'Open the Minecraft skin editor' : 'View this model in Asset Studio';
      target.setAttribute('aria-label', name + ' · ' + target.title);
      target.setAttribute('data-g-accent', accent);
      if (skin) target.className = 'skin';
      const copy = document.createElement('span');
      const title = document.createElement('b');
      const source = document.createElement('small');
      title.textContent = name;
      source.textContent = skin ? 'Minecraft skin' : 'Asset Studio';
      copy.append(title, source);
      target.append(image, copy);
      row.append(target);
      const prior = list.firstElementChild;
      list.replaceChildren(row);
      if (prior) list.append(prior.cloneNode(true));
      kind = 1 - kind;
      panel.hidden = list.children.length < 2;
    } catch (_) {
      // Leave the previous examples in place if a thumbnail fails.
    } finally {
      loading = false;
      schedule();
    }
  }
  async function start() {
    if (!room.matches || document.hidden) { clearTimeout(timer); return; }
    if (panel.hidden) {
      for (let n = 0; n < 4 && panel.hidden; n++) await advance(true);
    } else schedule();
  }
  play.addEventListener('click', () => {
    paused = !paused;
    setControl();
    schedule();
  });
  next.addEventListener('click', () => advance(true));
  reduced.addEventListener('change', () => {
    if (reduced.matches) { paused = true; setControl(); schedule(); }
  });
  room.addEventListener('change', start);
  document.addEventListener('visibilitychange', start);
  setControl();
  start();
})();
