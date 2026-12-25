// What is free, and the commercial license for the rest. Playing, changing and picking is open to everybody; only the download asks.
'use strict';
const { encode, decode } = require('./gen.js');
// THE ONE PLACE that says which designs are free (the owner's call: ten, the rest needs the license). Codes as in the link of an effect.
// A design that was changed by hand is another design. STAND-INS until the ten are picked.
const FREE = ['slash-frost-1042', 'cross-ember-31', 'portal-hex-5', 'dome-lagoon-3', 'levelup-dawn-3', 'slam-magma-6', 'aura-hex-4', 'spawn-moon-4', 'collect-dawn-3', 'waterfall-tide-3'];
const own = new Set(FREE), isFree = o => own.has(encode(o)), freeOnes = () => FREE.map(decode).filter(Boolean);

// The same $15 license, codes and saved box as Pack Shack and the asset studio. codes.js and license-table.js are shared: never change them here
const SHOP = 'https://polysw.itch.io/pack-shack-license', PRICE = 15, BASE = '/static/pack-shack/', BOX = 'grug.packshack.license.v1', KEEP = 30 * 24;
let opened = 0, table = null, loading = null; // opened: the hour of the code in use
const asks = !!window.FX_SITE; // a copy of the page away from the site has no codes to check, so nothing is locked there
const add = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = BASE + f; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(f)); }; document.head.append(s); });
const load = () => loading || (loading = Promise.all([add('codes.js'), add('license-table.js')]).then(() => { table = atob(window.LICENSE.table); }).catch(e => { loading = null; throw e; }));
function read() { opened = 0; try { const k = JSON.parse(localStorage.getItem(BOX)), now = window.PackCodes.hour(Date.now()); if (k && k.hour <= now + 1 && now - k.hour < KEEP && window.PackCodes.match(k.code, table, window.LICENSE.first, k.hour)) opened = k.hour; } catch (e) { /* nothing kept */ } return opened; }
const kept = () => { try { return !!localStorage.getItem(BOX); } catch (e) { return false; } }, ready = asks && kept() ? load().then(read, () => 0) : Promise.resolve(0);
const until = () => new Date((opened + KEEP) * 3600000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
const locked = list => asks && !opened && list.some(o => !isFree(o));

// The card. go: what to do once the code is in
function card({ el, icon, btn }, go, changed) {
  const box = el('dialog', { class: 'fx-lic g-card', 'aria-label': 'Commercial license' }), shut = () => box.close(), line = (ic, b, t) => el('p', { class: 'fx-lic-line' }, icon(ic), el('span', {}, el('b', {}, b), ' ' + t));
  const draw = wrong => {
    const top = el('div', { class: 'fx-lic-top' }, el('h2', { class: 'g-h3' }, 'Commercial license'), el('b', { class: 'g-num' }, opened ? 'Yours' : '$' + PRICE), btn('fx-ic', shut, { title: 'Close', 'aria-label': 'Close' }, icon('cross')));
    if (opened) return box.replaceChildren(top, btn('g-btn g-btn--ink g-btn--lg', () => { shut(); go(); }, { autofocus: true }, icon('arrow_down_to_bracket'), 'Download'), line('unlock', `Unlocked here until ${until()}.`, 'Your license never runs out. Paste a fresh code after that.'));
    const input = el('input', { class: 'g-input', 'aria-label': 'Your code', placeholder: 'GRUG-XXXX-XXXX-XXXX', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', ...(wrong ? { 'aria-invalid': 'true', value: wrong[0] } : {}) });
    const form = el('form', { class: 'fx-lic-key', novalidate: true, onsubmit: async e => { e.preventDefault(); const typed = input.value; try { await load(); } catch (x) { return draw([typed, "The code couldn't be checked. Look at your connection and try again."]); } opened = window.PackCodes.find(typed, table, window.LICENSE.first, Date.now()); if (!opened) return draw([typed, "That code doesn't work. Copy a fresh one from your key file."]); try { localStorage.setItem(BOX, JSON.stringify({ code: window.PackCodes.clean(typed), hour: opened })); } catch (x) { /* private window: open until the page closes */ } changed(); draw(); } }, input, el('button', { type: 'submit', class: 'g-btn g-btn--ink' }, 'Unlock'));
    box.replaceChildren(top, line('checkmark', 'Pay once.', 'Every effect here, and everything you make in the future too.'), line('checkmark', 'You made them, so you can sell them.', 'In your games, or on their own.'), line('person', 'Credit required.', "Name Grug Digital in your game's credits."),
      el('a', { class: 'g-btn g-btn--primary g-btn--lg', href: SHOP, target: '_blank', rel: 'noopener' }, icon('key'), 'Get it on itch.io'), el('p', { class: 'fx-lic-have' }, 'Have it already? Paste your code'), form, ...(wrong ? [el('p', { class: 'fx-lic-no', role: 'alert' }, wrong[1])] : []), el('p', { class: 'fx-lic-fine' }, `${FREE.length} effects are free without it. Under 18? Ask a grown-up first.`)); if (wrong) input.focus();
  };
  draw(); box.addEventListener('close', () => box.remove()); box.addEventListener('click', e => { if (e.target === box) shut(); }); document.body.append(box); box.showModal(); load().catch(() => {});
}
module.exports = { FREE, isFree, freeOnes, locked, card, ready };
