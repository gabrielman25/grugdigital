// Named carts are local, portable recipes only. Never write license state,
// thumbnails, mesh buffers or generated output to the collection store.
export const CART = 'grug-studio-2',
  COLLECTIONS = 'grug.roblox.collections.v1';
const fields = ['k', 'seed', 'p', 'ready', 'sky', 'q', 'set', 'room'];
export const recipes = (items) =>
  items.map((it) => Object.fromEntries(fields.filter((k) => it[k] != null).map((k) => [k, it[k]])));
export const version = (items) => JSON.stringify([items.map((it) => it.uid), recipes(items)]);
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
const problem =
  'This browser couldn’t save the collection. Allow site storage or free up space, then try again.';
const bad = 'Saved carts could not be read. Your saved data hasn’t been overwritten.';
const outdated = 'Carts changed in another tab. Close this window and review the cart again.';
function read() {
  let raw;
  try {
    raw = localStorage.getItem(COLLECTIONS);
  } catch {
    throw Error('Saved carts need site storage. Allow it in this browser to use collections.');
  }
  if (raw == null) return { raw, list: [] };
  try {
    const parsed = JSON.parse(raw, (k, v) => {
      if (['__proto__', 'prototype', 'constructor'].includes(k)) throw Error();
      return v;
    });
    if (parsed.version !== 1 || !Array.isArray(parsed.list)) throw Error();
    const names = new Set(),
      ids = new Set();
    for (const c of parsed.list) {
      if (
        !c ||
        typeof c.name !== 'string' ||
        !c.name.trim() ||
        c.name.length > 48 ||
        !/^\w{5,64}$/.test(c.id) ||
        names.has(c.name.toLowerCase()) ||
        ids.has(c.id) ||
        !Array.isArray(c.items) ||
        !c.config?.settings ||
        !c.config.plate
      )
        throw Error();
      names.add(c.name.toLowerCase());
      ids.add(c.id);
      for (const it of c.items) {
        if (
          typeof it?.k !== 'string' ||
          !it.k ||
          it.k.length > 180 ||
          Object.hasOwn(Object.prototype, it.k) ||
          !it.seed ||
          !it.p ||
          typeof it.p !== 'object' ||
          Array.isArray(it.p)
        )
          throw Error();
      }
    }
    return { raw, list: parsed.list };
  } catch {
    throw Error(bad);
  }
}
export function countSaved() {
  try {
    return read().list.length;
  } catch {
    return null;
  }
}
function saveList(raw, list) {
  const next = JSON.stringify({ version: 1, list });
  if (read().raw !== raw) throw Error(outdated);
  try {
    localStorage.setItem(COLLECTIONS, next);
    if (localStorage.getItem(COLLECTIONS) !== next) throw Error();
  } catch {
    throw Error(problem);
  }
}
export function persisted(app) {
  try {
    const saved = JSON.parse(localStorage.getItem(CART) || '{"cart":[]}');
    return version(saved.cart) === version(app.store.cart);
  } catch {
    return false;
  }
}

export function collections(app, opts, trigger, action = 'browse') {
  const active = version(app.store.cart);
  const d = opts.show('Saved carts', '<div class="mc-body"></div>', '.mx-close', trigger);
  d.classList.add('mc-modal');
  const body = d.querySelector('.mc-body'),
    title = d.querySelector('h2');
  const note = document.createElement('p');
  note.className = 'mc-error';
  note.setAttribute('role', 'alert');
  d.append(note);
  function report(e) {
    note.textContent = e.message || problem;
  }
  let raw, list;
  try {
    ({ raw, list } = read());
  } catch (e) {
    report(e);
    return;
  }
  function render(name, html) {
    title.textContent = name;
    body.innerHTML = html;
    note.textContent = '';
    body.querySelector('button,input')?.focus({ preventScroll: true });
    d.scrollTop = 0;
  }
  function button(parent, text, fn, cls = 'mx-link') {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = text;
    el.className = cls;
    parent.append(el);
    el.onclick = () => {
      try {
        fn();
      } catch (e) {
        report(e);
      }
    };
    return el;
  }
  function ensure() {
    if (read().raw !== raw || active !== version(app.store.cart) || app.page !== 'cart')
      throw Error(outdated);
  }
  function update(next, message) {
    ensure();
    saveList(raw, next);
    opts.saved();
    d.close();
    app.tell(message);
  }
  function promptName(mode, selected) {
    const labels = { save: 'Save cart', rename: 'Rename collection', duplicate: 'Duplicate collection' };
    render(
      labels[mode],
      `<form class="mc-name">
    <p>Stored in this browser on this device. Saving keeps your current cart open.</p>
    <label for="mc-name">Collection name</label><input id="mc-name" maxlength="48" placeholder="Village props" required autocomplete="off">
    <div class="mx-confirm"><button type="button" class="btn">Cancel</button><button type="submit" class="btn go">Save</button></div>
    </form>`
    );
    const form = body.querySelector('form'),
      input = form.querySelector('input');
    form.querySelector('button').onclick = () => (mode === 'save' ? d.close() : browse());
    if (selected) input.value = mode === 'rename' ? selected.name : selected.name.slice(0, 43) + ' copy';
    input.select();
    form.onsubmit = (e) => {
      e.preventDefault();
      try {
        ensure();
        const name = input.value.trim();
        if (!name || name.length > 48) throw Error('Enter a name with 1 to 48 characters.');
        if (
          list.some(
            (c) => c.name.toLowerCase() === name.toLowerCase() && !(mode === 'rename' && c === selected)
          )
        )
          throw Error('That name is taken. Choose a different collection name.');
        if (mode === 'rename')
          update(
            list.map((c) => (c === selected ? { ...c, name } : c)),
            'Collection renamed'
          );
        else if (mode === 'duplicate')
          update([{ ...selected, id: id(), name }, ...list], 'Collection duplicated');
        else {
          const items = recipes(app.store.cart);
          if (!items.length || items.some((it) => !it.k || !it.p || !it.seed))
            throw Error('Check the recipes in your cart before saving.');
          update([{ id: id(), name, items, config: opts.config() }, ...list], 'Cart saved');
        }
      } catch (error) {
        report(error);
      }
    };
  }
  function replace(c) {
    ensure();
    const next = c ? opts.validate(c.config) : null;
    const before = app.store.cart;
    const current = JSON.parse(localStorage.getItem(CART) || '{"cart":[]}');
    if (version(current.cart) !== active)
      throw Error('The active cart was not saved. Check browser storage before replacing it.');
    const fresh = recipes(c?.items || []).map((it) => ({ ...it, uid: id(), thumb: null }));
    app.store.cart = fresh;
    app.save();
    if (!persisted(app)) {
      app.store.cart = before;
      app.badge();
      throw Error('This browser could not save the restored cart. Your current cart is unchanged.');
    }
    d.close('restore');
    app.cart();
    if (next) opts.restore(next);
    app.tell(c ? 'Collection loaded' : 'Cart cleared');
  }
  function confirm(mode, c) {
    const remove = mode === 'delete',
      clear = mode === 'clear';
    const heading = remove
      ? 'Delete collection?'
      : clear
        ? 'Clear this cart?'
        : 'Replace the current cart?';
    render(heading, '<p class="mc-message"></p><div class="mx-confirm"></div>');
    body.querySelector('p').textContent = remove
      ? 'Delete “' + c.name + '” from this browser? Your active cart stays open.'
      : clear
        ? 'Unsaved changes will be lost. Saved collections stay in this browser.'
        : 'Load “' + c.name + '” and its Roblox settings? Unsaved changes to this cart will be lost.';
    const actions = body.querySelector('div');
    button(actions, 'Cancel', browse, 'btn').focus();
    button(
      actions,
      remove ? 'Delete' : clear ? 'Clear cart' : 'Load collection',
      () =>
        remove
          ? update(
              list.filter((entry) => entry !== c),
              'Collection deleted'
            )
          : replace(c),
      remove || clear ? 'btn mc-danger' : 'btn go'
    );
  }
  function browse() {
    render(
      'Saved carts',
      '<p>Saved in this browser on this device. Each collection keeps its models and Roblox settings. Checkout checks licenses again.</p><div class="mc-list"></div>'
    );
    const root = body.querySelector('.mc-list');
    if (!list.length) root.textContent = 'No collections saved yet.';
    for (const c of list) {
      const row = document.createElement('section');
      row.className = 'mc-saved';
      root.append(row);
      const head = document.createElement('div');
      row.append(head);
      const label = document.createElement('b');
      label.textContent = c.name;
      head.append(label);
      const small = document.createElement('span');
      small.textContent = c.items.length + (c.items.length === 1 ? ' model' : ' models');
      head.append(small);
      const tools = document.createElement('div');
      row.append(tools);
      button(tools, 'Load', () => (app.store.cart.length ? confirm('load', c) : replace(c)), 'btn go');
      for (const what of ['Rename', 'Duplicate', 'Delete'])
        button(tools, what, () =>
          what === 'Delete' ? confirm('delete', c) : promptName(what.toLowerCase(), c)
        );
    }
    const footer = document.createElement('div');
    footer.className = 'mx-confirm';
    body.append(footer);
    if (app.store.cart.length) {
      button(footer, 'Clear cart', () => confirm('clear', null), 'btn');
      button(footer, 'Save cart', () => promptName('save'), 'btn go');
    } else button(footer, 'Done', () => d.close(), 'btn');
    body.querySelector('button')?.focus({ preventScroll: true });
  }
  if (action === 'save') promptName(action);
  else browse();
}
