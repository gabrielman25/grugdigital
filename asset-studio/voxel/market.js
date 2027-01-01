// Presentation layer for Roblox browsing only. The Studio still owns
// generation, stock, search ranking, pricing, recipes, history and checkout.
import { compactKind, compactRecipe } from './compact.js';
const hiddenGroups = new Set([
  'Humans',
  'Fantasy people',
  'Cartoony',
  'People',
  'Characters',
  'Cartoony characters',
]);
export const discoverable = (kind) =>
  compactKind(kind) && !hiddenGroups.has(kind.group) && kind.pack !== 'cartoony';
const onlyPeople =
  /^(?:humans?|people|fantasy[ -]people|cartoon(?:y)?(?:[ -](?:characters?|m[ae]n|wom[ae]n|orc))?|characters?|humanoids?|elves|elf|goblins?|orcs?|devils?)$/i;
const slug = (s) =>
  String(s)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 110);
const categoryNames = new Map([
  ['monsters', 'Creatures'],
  ['roblox-pets', 'Pets'],
  ['pets', 'Pet supplies'],
  ['games-and-tech', 'Games & tech'],
  ['weapons-and-tools', 'Weapons & tools'],
  ['food-and-drink', 'Food & drink'],
]);
const sections = [
  ['monsters', 'Creatures', 'creature'],
  ['roblox-pets', 'Pets', 'paw'],
  ['treasure', 'Treasure', 'chest'],
  ['vehicles', 'Vehicles', 'car'],
  ['fantasy', 'Fantasy', 'spark'],
  ['weapons-and-tools', 'Weapons & tools', 'sword'],
  ['nature', 'Nature', 'plant'],
  ['home', 'Home', 'home'],
  ['doors', 'Doors', 'door'],
  ['food-and-drink', 'Food & drink', 'food'],
  ['games-and-tech', 'Games & tech', 'pad'],
  ['crafts', 'Crafts', 'brush'],
  ['shops', 'Shops', 'shop'],
];
const vehicleWords = new Map([
  ['vehicles',''], ['cars',''], ['car',''], ['vehicle',''], ['pickup','pickup'], ['pickup-truck','pickup'],
  ['trucks','pickup'], ['truck','pickup'], ['pickup-trucks','pickup'], ['sedan','sedan'], ['sedans','sedan'],
  ['sports-car','sport'], ['sports-cars','sport'], ['coupe','sport'], ['sports-coupe','sport'],
  ['hatchback','hatch'], ['hatchbacks','hatch'], ['suv','suv'], ['suvs','suv'], ['muscle-car','classic'],
  ['station-wagon','wagon'], ['station-wagons','wagon'], ['wagon','wagon'], ['wagons','wagon'],
  ['delivery-van','van'], ['delivery-vans','van'], ['van','van'], ['vans','van'],
  ['roadster','roadster'], ['roadsters','roadster'], ['convertible','roadster'],
  ['off-road-buggy','buggy'], ['buggy','buggy'], ['buggies','buggy'],
  ['flatbed-truck','flatbed'], ['flatbed-trucks','flatbed'], ['flatbed','flatbed']
]);
const paths = {
  car: 'M3 11l2.5-5h13L21 11v7H3zm0 0h18M6 14h2m8 0h2M5 18v2m14-2v2',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  creature: 'M4 10 2 4l6 3a10 10 0 0 1 8 0l6-3-2 6v4a8 7 0 0 1-16 0zM8 12v2m8-2v2m-6 3h4',
  paw: 'M8 13q4-6 8 0l2 3q2 6-4 4l-2-1-2 1q-6 2-4-4zM3 8a1.5 2 0 1 0 .1 0m5-5a1.5 2.5 0 1 0 .1 0m7 0a1.5 2.5 0 1 0 .1 0m5 5a1.5 2 0 1 0 .1 0',
  chest: 'M2 10V8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v11H2zM2 10h8m4 0h8M10 9h4v5h-4zM6 4v15m12-15v15',
  spark: 'm9 6 2.5 6L17 14l-5.5 2L9 22l-2.5-6L1 14l5.5-2zM18 2v7m-3.5-3.5h7',
  sword: 'M8 13 18 3h3v3L11 16m-6-6 9 9M3 21l6-6m-7 4 3 3',
  plant: 'M12 21V10m0 3C3 14 3 6 3 6s9 0 9 7zm0 3c9 0 9-8 9-8s-9 0-9 8zM8 21h8',
  home: 'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
  door: 'M3 21h18M5 21V4h13v17M14 12v1M5 4l8-2v19',
  food: 'M4 3v5a3 3 0 0 0 6 0V3M7 3v18m12 0V3q-5 3-4 11h4',
  pad: 'M5 18q-4 2-3-3l2-7q1-3 4-3h8q3 0 4 3l2 7q1 5-3 3l-4-3H9zM8 8v5m-2.5-2.5h5M16 11h.3M18 9h.3',
  brush: 'm9 14 9-11q3-2 3 1l-9 12M9 14q-3 0-4 3 0 3-3 4 10 1 10-5z',
  shop: 'M3 10v10h18V10M2 9l2-6h16l2 6a3.3 3.3 0 0 1-6.6 0 3.4 3.4 0 0 1-6.8 0A3.3 3.3 0 0 1 2 9ZM10 20v-6h4v6',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  free: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9.4 8.4a2.8 2.8 0 1 1 4.1 2.5q-1.5 1-1.5 2.6m0 3v.1',
  down: 'm6 9 6 6 6-6',
  adjust: 'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6h4V4zm5 10v6h4v-6z',
};
function symbol(name) {
  return (
    '<svg class="gm-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[name] +
    '"/></svg>'
  );
}
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}
function routeLink(label, go, icon, current = false) {
  const a = el('a', 'gm-link');
  if (icon) a.innerHTML = symbol(icon);
  a.append(el('span', '', label));
  a.href = '#' + go;
  a.dataset.go = go;
  if (current) a.setAttribute('aria-current', 'page');
  return a;
}
function route(page, changes) {
  const [key, ...raw] = page.split('&');
  const params = new URLSearchParams(raw.join('&'));
  for (const [name, value] of Object.entries(changes)) {
    if (!value) params.delete(name);
    else params.set(name, value);
  }
  const search = key === 'store' ? 'search-everything' : key;
  const values = [...params].filter(
    ([k, v]) =>
      /^(like|in|type|tag|color|price|size|more|sort)$/.test(k) && /^[a-z0-9,._-]+$/i.test(v)
  );
  return !values.length && search === 'search-everything'
    ? 'store'
    : [search, ...values.map(([k, v]) => k + '=' + v)].join('&');
}
function searchBox(app, index, page, initial) {
  const form = el('form', 'gm-search');
  form.setAttribute('role', 'search');
  form.innerHTML =
    app.iconOf('magnifying_glass') +
    '<input aria-label="Search models" type="search" autocomplete="off" spellcheck="false" placeholder="Search models" enterkeyhint="search" maxlength="110"><button type="submit">Search</button><div class="gm-matches" hidden></div>';
  const field = form.querySelector('input'),
    list = form.querySelector('.gm-matches');
  field.value = initial;
  field.setAttribute('role', 'combobox');
  list.id = 'gm-suggestions';
  field.setAttribute('aria-controls', list.id);
  field.setAttribute('aria-autocomplete', 'list');
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Matching models');
  let selected = -1;
  function close() {
    selected = -1;
    list.hidden = true;
    field.setAttribute('aria-expanded', 'false');
    field.removeAttribute('aria-activedescendant');
  }
  close();
  function go(text) {
    const term = slug(text);
    close();
    field.blur();
    const params = new URLSearchParams(page?.split('&').slice(1).join('&'));
    // Keep explicit filters when refining a query from the catalog.
    const key = 'search-' + (term || 'everything');
    if (vehicleWords.has(term)) return app.go(key);
    app.go(
      route(key, {
        type: params.get('type'),
        price: params.get('price'),
        sort: params.get('sort'),
        color: params.get('color'),
      })
    );
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    go(selected < 0 ? field.value : list.children[selected].textContent);
  };
  field.oninput = () => {
    close();
    list.replaceChildren();
    const term = slug(field.value);
    if (!term) return;
    const hits = index()
      .kinds.filter((k) => slug(k.name).includes(term))
      .sort(
        (a, b) =>
          Number(slug(b.name).startsWith(term)) - Number(slug(a.name).startsWith(term)) ||
          a.name.localeCompare(b.name)
      );
    if (['vehicles','cars','pickup trucks','sports cars','sedans','hatchbacks','suv','muscle car','station wagon','delivery van','roadster','off-road buggy','flatbed truck'].some(s => slug(s).startsWith(term)))
      hits.unshift({name:vehicleWords.has(term) ? term.replace(/-/g,' ') : 'Vehicles'});
    for (const k of hits.slice(0, 6)) {
      const opt = el('div', '', k.name.charAt(0).toUpperCase() + k.name.slice(1));
      opt.id = 'gm-suggest-' + list.children.length;
      opt.setAttribute('role', 'option');
      opt.onpointerdown = (e) => e.preventDefault();
      opt.onclick = () => go(k.name);
      list.append(opt);
    }
    list.hidden = !list.childElementCount;
    field.setAttribute('aria-expanded', String(!list.hidden));
  };
  field.onblur = close;
  field.onkeydown = (e) => {
    if (e.key === 'Escape' && !list.hidden) {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (list.hidden || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const n = list.childElementCount;
    selected =
      selected === -1
        ? e.key === 'ArrowDown'
          ? 0
          : n - 1
        : (selected + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
    Array.from(list.children).forEach((o, i) =>
      o.setAttribute('aria-selected', String(i === selected))
    );
    field.setAttribute('aria-activedescendant', list.children[selected].id);
  };
  return form;
}
function choice(app, name, label, links, extra = '') {
  const control = el('label', 'gm-choice ' + extra),
    value = el('span', '', label);
  const select = el('select');
  select.setAttribute('aria-label', name);
  for (const [title, go, current] of links) {
    const option = new Option(title, go, !!current, !!current);
    select.add(option);
    if (current) {
      value.textContent = title;
      control.classList.toggle('gm-selected', title !== label);
    }
  }
  select.onchange = () => app.go(select.value);
  control.append(value);
  control.insertAdjacentHTML('beforeend', symbol('down'));
  control.append(select);
  return control;
}

// The filtered index lives outside the original Studio index. In particular,
// no old recipe, legacy cart or saved collection is edited or discarded.
export function marketplace(app, dialogs) {
  const css = el('link');
  css.rel = 'stylesheet';
  css.href = new URL('./market.css', import.meta.url);
  app.host.append(css);
  let current, subset;
  // Only remember identities of stock seeds whose full measured output was
  // too big. Never put model data in storage or mutate Studio's shelf.
  const skipped = new Set();
  const links = new WeakMap();
  const keyOf = (it) => it.k + ':' + it.seed;
  const visible = (it) => it && compactRecipe(app.S.by[it.k], it) &&
    !(it.ready!=null && skipped.has(keyOf(it)));
  async function library(id) {
    if (!discoverable(app.S.by[id])) return [];
    return (await app.library(id)).filter(visible);
  }
  function omit(card) {
    if (!card.isConnected || !card.closest('.gm-browse,.near')) return;
    const it=card.item;
    if (it.ready!=null && !skipped.has(keyOf(it))) {
      skipped.add(keyOf(it));
      const counter=card.closest('.gm-browse')?.querySelector('.count');
      if (counter && counter.dataset.stockCount) {
        const n=Math.max(0,Number(counter.dataset.stockCount)-1);
        counter.dataset.stockCount=String(n);
        counter.textContent='('+n.toLocaleString('en-US')+' result'+(n===1?'':'s')+')';
      }
    }
    card.remove();
  }
  function index() {
    if (current === app.S && subset) return subset;
    current = app.S;
    const kinds = current.kinds.filter(discoverable);
    const groups = [...new Set(kinds.map((k) => k.group))];
    const absent=new Set(current.groups.filter(g=>!groups.includes(g)).map(slug));
    subset = Object.create(current);
    Object.assign(subset, {
      kinds,
      groups,
      types: null,
      parse(text, ...rest) {
        const parsed = current.parse(text, ...rest);
        // An old group URL should not turn into an unrelated full shelf.
        const type = new URLSearchParams(app.page.split('&').slice(1).join('&')).get('type');
        const trees = /^(?:(?:fruit|maple|oak|birch|willow|palm|pine|spruce|apple|orange|cherry|peach|banana|olive|lemon|blossom|bamboo) )?trees?$/i;
        const matches = absent.has(type) || trees.test(String(text).trim()) ? [] :
          parsed.kinds.filter((m) => discoverable(m.k));
        return { ...parsed, kinds: matches, none: parsed.none || !matches.length };
      },
    });
    return subset;
  }
  const gifts = new WeakMap();
  function feed(grid, stream, tint, ...args) {
    if (grid.matches('.rest .grid')) {
      // Move the original free picks into the same native grid. Keep the
      // exact seed ordering and the Studio's deduplication on shuffle.
      const shelf = grid.closest('.shelf');
      const picks = gifts.get(grid) || Array.from(shelf.querySelectorAll('.gifts .row>.card'));
      const counter=shelf.querySelector('.count');
      if (counter) {
        const n=counter.textContent.replace(/[^0-9]/g,'');
        if(n)counter.dataset.stockCount=n;
      }
      gifts.set(grid, picks);
      grid.append(...picks.filter(c=>visible(c.item)));
      const source = stream;
      stream = (async function* () {
        for await (const it of source) if (visible(it)) yield it;
      })();
    }
    // Use Studio's own color choice. Its native fill() stores the swatch
    // in --c and on the item, so opening a tile keeps its backdrop.
    return app.feed(grid, stream, tint, ...args);
  }
  const header = app.root.querySelector('.bar>.wrap');
  const nav = el('nav', 'gm-nav');
  nav.setAttribute('aria-label', 'Roblox Asset Studio');
  const collections = routeLink('Collections', 'collections', 'bookmark');
  const store = routeLink('Marketplace', 'store');
  const help = el('button', 'gm-help');
  help.innerHTML = symbol('help') + '<span>Help</span>';
  help.type = 'button';
  help.setAttribute('aria-label', 'Roblox guide');
  help.setAttribute('aria-haspopup', 'dialog');
  nav.append(store, collections, help);
  header.querySelector('.brand').after(nav);
  const moreSearch = searchBox(app, index, 'store', '');
  nav.after(moreSearch);
  const cart = header.querySelector('.cart');
  const oldCart = cart.getAttribute('aria-label');
  cart.setAttribute('aria-label', 'Shopping cart');
  const onHelp = (event) => dialogs.guide(event.currentTarget);
  help.onclick = onHelp;
  const clear = (page, field) =>
    route(page, { [field]: null, ...(field === 'type' ? { in: null } : {}) });
  function rail(page,type,price,indexView) {
    const sidebar = el('nav', 'gm-rail');
    sidebar.setAttribute('aria-label', 'Browse models');
    sidebar.append(
      routeLink('All models', 'store', 'grid', !type && !price),
      routeLink('Free models', 'search-everything&price=free', 'free', price === 'free' && !type),
      routeLink('Collections', 'collections', 'bookmark')
    );
    sidebar.append(el('h2', '', 'Categories'));
    const available = sections.filter(([key]) => key === 'vehicles' || (indexView.types ? indexView.types.has(key) : key !== 'doors'));
    for (const [key, name, icon] of available) {
      const link = routeLink(
        name,
        key === 'vehicles' ? 'search-vehicles' : route(page, { type: key, in: null, like: null }),
        icon,
        type === key
      );
      sidebar.append(link);
    }
    sidebar.append(el('div', 'gm-rule'), routeLink('All tags', 'tags', 'grid'));
    const guide = el('button', 'gm-link');
    guide.type = 'button';
    guide.innerHTML = symbol('help') + '<span>How to import</span>';
    guide.onclick = onHelp;
    sidebar.append(guide);
    return sidebar;
  }
  // Experimental vehicle blueprints have no stock IDs. Show them in their
  // own Roblox shelf, without granting a license or changing native carts.
  let vehicleShelf;
  function detachVehicles() {
    vehicleShelf?.controller.abort();
    vehicleShelf = null;
  }
  function syncVehicles() {
    const host = app.main.querySelector('.vg-list');
    if (vehicleShelf?.host === host) return;
    detachVehicles();
    if (!host) return;
    const controller = new AbortController();
    vehicleShelf = {host, controller};
    import('../../roblox-car-maker/shelf.js').then(({displayVehicles})=>{
      if (!controller.signal.aborted) displayVehicles(host, host.dataset.kind, controller.signal);
    }).catch(()=>{
      if (!controller.signal.aborted) {
        const link=el('a','','Open Car Maker');
        link.href='/roblox-car-maker/';
        host.replaceChildren(el('p','','The vehicle previews could not load.'),link);
      }
    });
  }
  function vehicles() {
    const term = app.page.replace(/^search-/, '');
    if (!vehicleWords.has(term)) return false;
    const indexView=index();
    const res=el('div','res gm-browse gm-vehicles'),shelf=el('div','shelf');
    const heading=el('div','gm-heading'), title=el('div','gm-title');
    const base = 'store';
    app.q.value='';
    title.append(el('h1','','Marketplace'));
    const families=[['All categories',base,false],['Vehicles','search-vehicles',true]];
    const entries=indexView.types ? [...indexView.types].map(([key,v])=>[key,categoryNames.get(key)||v.name])
      : sections.filter(([key])=>key!=='vehicles'&&key!=='doors');
    for(const [key,name] of entries) {
      if(!hiddenGroups.has(name)) families.push([name,route(base,{type:key}),false]);
    }
    const category=choice(app,'Category','All categories',families,'gm-type');
    const go=el('a','gm-config');
    go.href='/roblox-car-maker/';
    go.setAttribute('aria-label','Open Car Maker');
    go.innerHTML=symbol('car')+'<span>Car Maker</span>';
    heading.append(title,searchBox(app,index,base,''),category,go);
    const host=el('div','vg-list','Preparing vehicle previews…');
    host.dataset.kind=vehicleWords.get(term);
    shelf.append(heading,host);
    res.append(rail(base,'vehicles','',indexView),shelf);
    app.main.classList.add('shop');
    app.main.replaceChildren(res);
    sync();
    return true;
  }
  function enhance() {
    const page = app.page;
    const res = app.main.querySelector('.res');
    if (!res || res.classList.contains('gm-browse')) return;
    res.classList.add('gm-browse');
    const shelf = res.querySelector('.shelf');
    const params = new URLSearchParams(page.split('&').slice(1).join('&'));
    const indexView = index();
    const type =
      params.get('type') || res.querySelector('[data-key^=type].on')?.dataset.key.slice(4) || '';
    const price = params.get('price');
    const color = params.get('color');
    const any = clear(page, 'type');
    const sidebar = rail(page, type, price, indexView);
    res.insertBefore(sidebar, shelf);

    // Keep native facets, hash navigation, modal focus and filter state.
    // The compact controls below use the exact same destination routes.
    const native = res.querySelector('.tophead');
    const heading = el('div', 'gm-heading');
    const title = el('div', 'gm-title');
    title.append(el('h1', '', 'Marketplace'), native.querySelector('.count'));
    const input = searchBox(app, index, page, app.q.value);
    heading.append(title, input);
    const filters = el('div', 'gm-filters');
    const families = [['All categories', any, !type], ['Vehicles', 'search-vehicles', false]];
    for (const [key, desc] of indexView.types) {
      if (hiddenGroups.has(desc.name)) continue;
      const name = categoryNames.get(key) || desc.name;
      families.push([name, route(page, { type: key, in: null, like: null }), key === type]);
    }
    families.splice(
      1,
      families.length - 1,
      ...families.slice(1).sort((a, b) => a[0].localeCompare(b[0]))
    );
    const own = choice(app, 'Category', 'All categories', families, 'gm-type');
    const quick = el('div', 'gm-bar');
    const active = el('div', 'gm-active');
    for (const chip of res.querySelectorAll('.chips .chip.on')) {
      if (onlyPeople.test(chip.textContent.trim())) continue;
      if (chip.dataset.key === 'type' + type && categoryNames.has(type)) {
        const icon = chip.querySelector('svg')?.cloneNode(true);
        chip.replaceChildren(categoryNames.get(type));
        if (icon) chip.append(icon);
      }
      active.append(chip);
    }
    if (!active.childElementCount) active.append(routeLink('All models', 'store', '', true));
    const colors = Array.from(res.querySelectorAll('.side .sw a'), (a) => [
      a.title,
      a.dataset.go,
      a.classList.contains('on'),
    ]);
    const priceRoutes = [
      ['Any license', clear(page, 'price'), !price],
      ['Free', route(page, { price: 'free' }), price === 'free'],
      ['License required', route(page, { price: 'license' }), price === 'license'],
    ];
    const licenses = choice(app, 'License', 'Any license', priceRoutes);
    const sort = Array.from(res.querySelectorAll('.sorts nav a'), (a) => [
      'Sort by ' + a.textContent.trim().toLowerCase(),
      a.dataset.go,
      a.classList.contains('on'),
    ]);
    filters.append(active, licenses);
    if (colors.length)
      filters.append(
        choice(app, 'Color', 'All colors', [
          ['All colors', clear(page, 'color'), !color],
          ...colors,
        ])
      );
    filters.append(choice(app, 'Sort', 'Sort by featured', sort));
    const button = res.querySelector('[data-filters]');
    button.innerHTML = symbol('adjust') + '<span>Filters</span>';
    const shuffle = res.querySelector('[data-act=shuffle]');
    if (shuffle) shuffle.title = 'Shuffle models';
    const side = res.querySelector('aside.side');
    const tag = res.querySelector('.tagbox');
    if (tag) side.querySelector('.fh').after(tag);
    const allTags = routeLink('Browse all tags', 'tags');
    side.querySelector('.done').before(allTags);
    const licence = el(
      'p',
      'gm-usage',
      'Free models are for non-commercial use. The $40 commercial license covers the whole studio.'
    );
    side.querySelector('.fh').after(licence);
    // Native select options retain every full label, even in the docked view.
    quick.append(button, filters);
    if (shuffle) quick.append(shuffle);
    const toolsLink = el('button', 'gm-config');
    toolsLink.type = 'button';
    toolsLink.setAttribute('aria-label', 'Model settings');
    toolsLink.innerHTML = symbol('adjust') + '<span>Model settings</span>';
    toolsLink.onclick = () => dialogs.settings(toolsLink);
    heading.append(own, toolsLink);
    shelf.prepend(heading, quick);
    res.querySelector('.grid').setAttribute('aria-label', 'Asset results');
    res.querySelector('.grid').setAttribute('role', 'list');
    // Native "Characters" also contained creatures. Only these two
    // families remain in Roblox and their own labels are used throughout.
    res.querySelector('.menu')?.replaceChildren();
  }
  function styleCard(c) {
    const it = c.item;
    const label = c.querySelector('.t');
    if (!it?.p || !label || c.dataset.market || !c.closest('.gm-browse .grid')) return;
    if (!visible(it)) {
      c.remove();
      return;
    }
    c.dataset.market = it.k;
    c.setAttribute('role', 'listitem');
    const author = c.querySelector('.by');
    const link = c.querySelector('a');
    const meta = el('span', 'gm-meta');
    const price = c.querySelector('.pr');
    const free = price.classList.contains('free');
    const badge = c.querySelector('.mx-tag');
    author.textContent = 'By ' + (app.sets?.makerOf?.(app.S.by[it.k])?.name || 'Grug Digital');
    const note = free
      ? 'Free for non-commercial use'
      : 'Commercial license required. $40 once for all models.';
    price.title = note;
    price.setAttribute('aria-label', note);
    price.textContent = free ? 'Free' : 'License';
    price.insertAdjacentHTML('afterbegin', app.iconOf(free ? 'arrow_down_to_line' : 'key'));
    meta.append(price);
    if (badge) meta.append(badge);
    link.title = label.textContent;
    link.draggable = false;
    link.append(author, meta);
    const save = c.querySelector('.co');
    save.title = 'Save to collection';
    const add = c.querySelector('.sv');
    add.title = add.getAttribute('aria-label');
  }
  // The native All tags route is inserted directly, outside front/results.
  // Filter it before paint, including on a cold deep link. Restore exactly
  // the original nodes on exit so Standard keeps its own navigation.
  function filterLinks() {
    if (!app.S) return;
    for (const a of app.main.querySelectorAll('.tagpage .chip,.item .facts a')) {
      if (links.has(a)) continue;
      const txt = a.textContent.trim();
      links.set(a, {hidden:a.hidden, contents:Array.from(a.childNodes)});
      const group=new URLSearchParams((a.dataset.go||'').split('&').slice(1).join('&')).get('type');
      if (onlyPeople.test(txt) || /^(rooms|landscapes|trees|fruit trees|terrain|rocks and ores|doors)$/i.test(txt) ||
          (group && !index().groups.some(g=>slug(g)===group) && !index().types?.has(group))) a.hidden = true;
      if (txt === 'Monsters') a.textContent = 'Creatures';
      if (txt === 'Roblox Pets') a.textContent = 'Pets';
    }
  }
  const tagObserver=new MutationObserver(filterLinks);
  tagObserver.observe(app.main,{childList:true});
  function sync() {
    if (!app.S) return;
    syncVehicles();
    const browsing = !!app.main.querySelector('.gm-browse');
    app.root.classList.toggle('gm-open', browsing);
    if (browsing) store.setAttribute('aria-current', 'page');
    else store.removeAttribute('aria-current');
    if (app.page.startsWith('collections')) collections.setAttribute('aria-current', 'page');
    else collections.removeAttribute('aria-current');
    if (!browsing && moreSearch !== app.host.activeElement?.form)
      moreSearch.querySelector('input').value = app.q.value;
    filterLinks();
    for (const c of app.main.querySelectorAll(
      '.near .card,.gm-browse .grid>.card:not([data-market])'
    )) {
      if (c.closest('.near[hidden]')) continue;
      if (c.item && !visible(c.item)) c.remove();
      else styleCard(c);
    }
  }
  return {
    index,
    vehicles,
    visible,
    omit,
    library,
    feed,
    enhance,
    sync,
    dispose() {
      detachVehicles();
      tagObserver.disconnect();
      for (const a of app.main.querySelectorAll('.tagpage .chip,.item .facts a')) {
        const previous=links.get(a);
        if (!previous) continue;
        a.hidden=previous.hidden;
        a.replaceChildren(...previous.contents);
      }
      nav.remove();
      moreSearch.remove();
      css.remove();
      app.root.classList.remove('gm-open');
      if (oldCart == null) cart.removeAttribute('aria-label');
      else cart.setAttribute('aria-label', oldCart);
    },
  };
}
