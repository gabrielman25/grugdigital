/* ===== Grug Avatar Maker: the app's shell (one source: src/avatar-maker/shell.js) =====
   AMShell.fill(bar, page): turns a header into the app's band: the pattern, the kit's tile logo and the app's name, and
   the Avatar | Characters tabs. build.py puts this into app.html and copies it to avatar-maker/shell.js for
   characters.html. Needs the brand kit runtime (window.GRUG) for the logo and the icons. */
const amSocial = [["Discord", "https://discord.gg/3ENePvNGJy", "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"], ["YouTube", "https://www.youtube.com/@PolySwitchOfficial", "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"], ["Instagram", "https://www.instagram.com/grugdigital", "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"]];
const amPresets = 'characters.html?presets=1';
window.AMShell = {
  fill(bar, page) {
    if (!bar || bar.querySelector('.am-tabs')) return;
    bar.classList.add('am-band', 'g-has-pattern');
    const pat = document.createElement('div'); pat.className = 'g-pattern'; pat.setAttribute('data-g-pattern', 'diamond'); pat.setAttribute('aria-hidden', 'true');
    // the kit's tile with the creature drawn in ink (#1F1A17): 'light'. The 'lime' and 'ink' tiles cut the creature out.
    let tile = ''; try { tile = window.GRUG && GRUG.logo ? GRUG.logo('tile', 'light') : ''; } catch (e) {}
    const id = document.createElement('a'); id.className = 'am-id'; id.href = amPresets; id.setAttribute('aria-label', 'Grug Avatar Maker presets');
    id.innerHTML = `<span class="am-tile" aria-hidden="true">${tile}</span><b>Avatar Maker</b>`;
    const tabs = document.createElement('nav'); tabs.className = 'am-tabs'; tabs.setAttribute('aria-label', 'App');
    tabs.innerHTML = page === 'app'
      ? '<a class="am-presets" href="' + amPresets + '"><i data-g-icon="arrow_left"></i><span>Back to <strong>Presets</strong></span></a>'
      : '<a href="' + amPresets + '" aria-current="page" class="on"><i data-g-icon="people"></i>Presets</a><a href="app.html"><i data-g-icon="pencil"></i>Create</a>';
    const follow = document.createElement('div'); follow.className = 'am-follow';
    const toggle = document.createElement('button'); toggle.type = 'button'; toggle.textContent = 'Follow us';
    toggle.setAttribute('aria-controls', 'amSocial'); toggle.setAttribute('aria-expanded', 'false');
    const social = document.createElement('nav'); social.id = 'amSocial'; social.setAttribute('aria-label', 'Follow us');
    const close = () => toggle.setAttribute('aria-expanded', 'false');
    for (const [name, url, d] of amSocial) {
      const link = document.createElement('a');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', name + ' (opens in a new tab)'); link.title = name;
      link.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg><span>' + name + '</span>';
      link.addEventListener('click', close); social.append(link);
    }
    toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true')));
    follow.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); toggle.focus(); } });
    follow.addEventListener('focusout', e => { if (!follow.contains(e.relatedTarget)) close(); });
    document.addEventListener('pointerdown', e => { if (!follow.contains(e.target)) close(); });
    const title = document.createElement('span'); title.textContent = 'Follow us';
    follow.append(title, toggle, social);
    bar.prepend(pat, id, tabs, follow);
    window.AMAccess.mount(bar, follow, page);
    try { if (window.GRUG && GRUG.hydrate) GRUG.hydrate(bar); } catch (e) {}
  }
};

/* ---------- offline: the app saves itself for use with no connection (sw.js), and says so ----------
   A bar along the bottom of the band while files come down, and a pill under the band: "Saving for offline 42%",
   then "Ready offline". Tapping the pill says what that means and can check for an update. Only in the installed app:
   a demo in a browser tab doesn't download the lot. */
AMShell.offline = function (bar, slot) {   // slot: put the pill there instead of floating it under the band
  const ENV = window.PWA_ENV || {}, sw = navigator.serviceWorker;
  if (!bar || !sw || !ENV.inApp) return;
  const icon = n => `<i data-g-icon="${n}"></i>`, hyd = el => { try { GRUG.hydrate(el); } catch (e) {} };
  const prog = document.createElement('div'); prog.className = 'am-prog'; prog.hidden = true; prog.innerHTML = '<i></i>';
  prog.setAttribute('role', 'progressbar'); prog.setAttribute('aria-label', 'Saving for offline'); prog.setAttribute('aria-valuemin', '0'); prog.setAttribute('aria-valuemax', '100');
  bar.appendChild(prog);
  const pill = document.createElement('button'); pill.type = 'button'; pill.className = 'am-off' + (slot ? ' in' : ''); pill.hidden = true; (slot || document.body).appendChild(pill);
  const pop = document.createElement('div'); pop.className = 'am-offpop'; pop.hidden = true; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Offline'); document.body.appendChild(pop);
  const place = () => { const b = bar.getBoundingClientRect().bottom; if (!slot) pill.style.top = (b + 10) + 'px'; const r = pill.getBoundingClientRect(); pop.style.top = ((slot ? r.bottom : b + 46) + 10) + 'px'; pop.style.left = (slot ? Math.max(12, r.left) : 12) + 'px'; };
  place(); addEventListener('resize', place); if (window.ResizeObserver) new ResizeObserver(place).observe(bar);
  const mb = n => n ? (n / 1048576).toFixed(n > 104857600 ? 0 : 1) + ' MB' : '';
  const ago = t => { if (!t) return ''; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago'; };
  let st = { type: 'none' };
  function draw() {
    const online = navigator.onLine, pc = st.total ? Math.floor(100 * st.done / st.total) : 0;
    prog.hidden = st.type !== 'progress'; prog.firstChild.style.width = pc + '%'; prog.setAttribute('aria-valuenow', pc);
    let ic, word;
    if (st.type === 'progress') { ic = 'cloud_arrow_down'; word = (st.updating ? 'Updating ' : 'Saving for offline ') + pc + '%'; }
    else if (st.incomplete && online) { ic = 'cloud_arrow_down'; word = 'Retry update'; }
    else if (st.type === 'ready') { ic = 'checkmark'; word = online ? 'Ready offline' : 'Offline, all saved'; }
    else if (!online) { ic = 'signal'; word = 'No connection'; }
    else { ic = 'cloud_arrow_down'; word = 'Getting ready'; }
    pill.innerHTML = icon(ic) + '<span>' + word + '</span>'; pill.dataset.state = st.type; pill.hidden = false; hyd(pill);
    if (!pop.hidden) fillPop();
  }
  function fillPop() {
    const pc = st.total ? Math.floor(100 * st.done / st.total) : 0;
    let h, p;
    if (st.type === 'progress') { h = st.updating ? 'Downloading an update' : 'Saving the app for offline'; p = `${mb(st.done)} of ${mb(st.total)} (${pc}%). Keep the app open until it's done. You can keep using it meanwhile.`; }
    else if (st.type === 'ready') { h = 'Ready offline'; p = `Everything is saved on this device${st.bytes ? ' (' + mb(st.bytes) + ')' : ''}. The editor, Sketch and all 47 characters work with no internet.`; }
    else { h = 'Not saved yet'; p = navigator.onLine ? 'The app is getting ready to work offline.' : 'Connect to the internet once so the app can save itself for offline use.'; }
    if (st.incomplete) { h = 'Download interrupted'; p = (st.version ? 'Your last complete version is still available. ' : '') + 'Check your connection and available storage, then try again.'; }
    const when = st.type !== 'progress' && st.checked ? `<small>Checked for updates ${ago(st.checked)}</small>` : '';
    const upd = st.updated ? '<p class="am-upd">An update is installed. It starts the next time you open the app.</p><button class="am-act" type="button" data-a="restart">' + icon('rotate') + '<span>Restart now</span></button>' : '';
    pop.innerHTML = `<b>${h}</b><p>${p}</p>${when}${upd}` + (st.type !== 'progress' && navigator.onLine ? `<button class="am-act" type="button" data-a="check">${icon('cloud_arrow_down')}<span>Check for updates</span></button>` : '');
    hyd(pop);
  }
  pill.addEventListener('click', () => { place(); pop.hidden = !pop.hidden; if (!pop.hidden) fillPop(); });
  document.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target) && !pill.contains(e.target)) pop.hidden = true; });
  pop.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'restart') location.reload();
    if (a.dataset.a === 'check') { ask('check',true); } });
  sw.addEventListener('message', e => { const m = e.data || {}; if (m.kind !== 'am-offline') return;
    st = m; draw(); });
  const ask = (what,force=false) => sw.ready.then(r => r.active && r.active.postMessage({ kind: 'am-offline', ask: what, force })).catch(() => {});
  // Give the first visible look priority over the full offline download.
  let opened = !document.body.hasAttribute('data-am-starting');
  const check = () => { if (opened) ask('check'); };
  const start = () => { if (!opened) { opened=true; check(); } };
  const recheck = () => { sw.getRegistration().then(r => r?.update()).catch(() => {}); check(); };
  addEventListener('online', () => { draw(); recheck(); }); addEventListener('offline', draw);
  sw.addEventListener('controllerchange', () => { ask('status'); check(); });
  draw(); ask('status'); check(); setInterval(recheck, 30 * 60 * 1000);
  if (!opened) { addEventListener('am-drawn',start,{once:true});setTimeout(start,12000); }
};

/* Local Avatar Maker trial. Same first-party license, code input and cache format as
   Asset Studio. Never put codes into a URL, analytics, service worker or project file. */
window.AMAccess = (() => {
  const HOUR = 3600000, DAY = HOUR * 24, PERIOD = 30 * DAY;
  const TRIAL = 'grug.avatar-maker.trial.v1', LICENSE_KEY = 'grug.packshack.license.v1';
  const buy = 'https://polysw.itch.io/pack-shack-license';
  const support = amSocial.find(([name]) => name === 'Discord')[1];
  const external = 'target="_blank" rel="noopener noreferrer"';
  const env = window.PWA_ENV || {};
  const read = key => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { return null; } };
  const save = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (_) { return false; }
  };
  const date = time => new Date(time).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  const stamp = () => {
    const value = read(TRIAL);
    return value && Number.isSafeInteger(value.start) && value.start > 0 ? value : null;
  };
  let first = stamp(), temporary = false, unsavedCode = false;
  if (!first && env.inApp) {
    // No date from an earlier installation, file, cache or store visit is used.
    first = {start: Date.now()};
    temporary = !save(TRIAL, first);
  }
  let cutoff = first ? first.start + PERIOD : 0;
  let grant = 0, verifyError = false, checking = false, currentCode = null;
  let request, timer, badge, dialog, version = 0, previouslyAllowed, mounted = false;
  let high = Date.now(), point = performance.now();
  // A backwards device clock must not restart a completed trial. Never rewrite its start.
  function now() {
    const tick = performance.now();
    high = Math.max(high + Math.max(0, tick - point), Date.now());
    point = tick;
    return Math.floor(high);
  }
  const expired = () => !!first && (first.ended === true || now() >= cutoff);
  const authorized = () => grant > now();
  const canCreate = () => authorized() || !expired();
  function script(file) {
    return new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = '/static/pack-shack/' + file;
      const timeout = setTimeout(() => { tag.remove(); reject(Error('Code check unavailable')); }, 6500);
      tag.onload = () => { clearTimeout(timeout); resolve(); };
      tag.onerror = () => { clearTimeout(timeout); tag.remove(); reject(Error('Code check unavailable')); };
      document.head.append(tag);
    });
  }
  // The checkout already distributes these static assets. Do not embed or generate any keys here.
  function verifier() {
    if (!request) request = (async () => {
      if (typeof PackCodes === 'undefined') await script('codes.js');
      if (typeof LICENSE === 'undefined') await script('license-table.js');
      if (!PackCodes.jam) await script('jam-codes.js').catch(() => {});   // the jam kit's codes (src/jam-kit)
      return {codes: PackCodes, table: atob(LICENSE.table), firstHour: LICENSE.first};
    })().catch(e => { request = null; throw e; });
    return request;
  }
  async function refresh() {
    const ticket = ++version;
    const saved = read(LICENSE_KEY) || currentCode;
    const item = stamp();
    if (item) { first = item; cutoff = first.start + PERIOD; }
    verifyError = false;
    if (!saved?.code || typeof saved.code !== 'string' || !Number.isInteger(saved.hour)) {
      checking = false; grant = 0; draw(); return;
    }
    checking = true;
    let next = 0;
    try {
      const {codes, table, firstHour} = await verifier();
      const age = Math.floor(Date.now() / HOUR) - saved.hour;
      if (age >= -1 && (age < 720 || codes.jam?.is(saved.code)) && codes.match(saved.code, table, firstHour, saved.hour)) {
        next = codes.until?.(saved) ?? (saved.hour + 720) * HOUR;
      }
    } catch (_) {
      if (ticket === version) verifyError = true;
    }
    if (ticket !== version) return;
    grant = next; checking = false; draw();
  }
  async function paste(form) {
    const field = form.querySelector('input'), message = form.querySelector('[role=alert]');
    if (!field.value.trim()) { field.focus(); return; }
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true; message.hidden = true;
    try {
      const {codes, table, firstHour} = await verifier();
      const hour = codes.find(field.value, table, firstHour, Date.now());
      if (!hour) {
        message.textContent = PackCodes.why?.(field.value) || 'That code is invalid or too old. Open your Grug key file and paste its current code.';
        message.hidden = false; field.select(); return;
      }
      ++version;
      currentCode = {code: codes.clean(field.value), hour};
      field.value = '';
      unsavedCode = !save(LICENSE_KEY, currentCode);
      verifyError = checking = false;
      grant = codes.until?.({code: field.value, hour}) ?? (hour + 720) * HOUR;
      draw();
      if (dialog.open) renderDialog();
    } catch (_) {
      message.textContent = 'The license check is unavailable. Reconnect and try again. Saved projects and presets are still available.';
      message.hidden = false;
    } finally { submit.disabled = false; }
  }
  function renderDialog() {
    const ok = authorized(), ended = expired();
    const title = ok ? 'Commercial license' : ended ? 'Your free trial has ended' : '30 days to create';
    const lead = ok ? 'Creation is unlocked on this device until ' + date(grant) + (/^JAM/.test((read(LICENSE_KEY) || currentCode)?.code) ? ' with the jam kit. ' + (window.PackCodes?.jam?.terms || '') : '. Your license is permanent. Paste a fresh code from your key file after that date.')
      : ended ? 'You can still open and export saved characters and download the 47 free presets.'
      : 'Your trial ends ' + date(cutoff) + '. It starts when you first open the installed app. No code or payment is required during the trial.';
    const notice = verifyError ? 'Could not check your saved license. Reconnect to try again.'
      : (temporary || unsavedCode) ? 'Storage is unavailable. This browser may not remember your access after you close it.'
      : first && Date.now() + HOUR < first.start ? 'Check the date and time on this device.' : '';
    dialog.innerHTML = '<div class="am-dialog-head"><h2 id="amTerms">' + title + '</h2><button type="button" aria-label="Close" class="am-dismiss">×</button></div>' +
      '<p>' + lead + '</p>' +
      (notice ? '<p role="status" class="am-note">' + notice + '</p>' : '') +
      (ok ? '' : '<p>' + (ended ? 'To create or edit characters, use' : 'After the trial, new edits require') +
        ' the Pack Shack + Asset Studio commercial license. Regular price $40. No subscription or automatic charge.</p>' +
        '<a class="am-buy" href="' + buy + '" ' + external + '>See current price and terms on itch.io</a>' +
        '<form><label for="amCode">Have it already? Paste your code</label>' +
        '<div><input type="text" id="amCode" placeholder="GRUG-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="amCodeMessage" required>' +
        '<button type="submit">Unlock</button></div><p id="amCodeMessage" role="alert" hidden></p></form>') +
      '<p class="am-muted">' + (ended && !ok ? '' : 'Saved projects and all 47 free presets stay available. ') +
      'Codes are saved here and work offline after setup. Get a fresh code from your key file every 30 days.</p>' +
      '<a class="am-support" href="' + support + '" ' + external + '>Questions? Join our Discord</a>';
    dialog.querySelector('.am-dismiss').onclick = () => dialog.close();
    const form = dialog.querySelector('form');
    if (form) {
      form.onsubmit = e => { e.preventDefault(); paste(form); };
      form.oninput = () => { form.querySelector('[role=alert]').hidden = true; };
    }
    if (dialog.open && ok) dialog.querySelector('.am-dismiss').focus();
  }
  function show() {
    if (!dialog) return;
    renderDialog();
    if (!dialog.open) dialog.showModal();
  }
  function panel() {
    const root = document.getElementById('mkRoot');
    if (!root || document.getElementById('amRecovery')) return;
    const el = document.createElement('aside'); el.id = 'amRecovery'; el.hidden = true;
    el.setAttribute('aria-label', 'Saved characters and license');
    el.innerHTML = '<div><h2>Your trial has ended</h2>' +
      '<p>Unlock new edits with your Grug commercial license. ' +
      (env.demo ? 'Use the installed app to export saved characters.' : 'You can still open and export your saved characters.') + '</p>' +
      '<div><button type="button" class="am-unlock">Enter license code</button><button type="button" class="am-reopen">Open saved avatar</button></div>' +
      '<a href="' + amPresets + '">Browse 47 free presets</a><a href="' + support + '" ' + external + '>Discord support</a></div>';
    el.querySelector('.am-unlock').onclick = show;
    el.querySelector('.am-reopen').onclick = () => document.getElementById('amOpen').click();
    root.append(el);
  }
  function draw() {
    if (!mounted) return;
    const time = now();
    if (first && !first.ended && time >= cutoff) {
      first.ended = true; save(TRIAL, first);
    }
    const licensed = grant > time, allowed = licensed || !expired();
    const days = Math.max(1, Math.min(30, Math.ceil((cutoff - time) / DAY)));
    const word = licensed ? 'Licensed' : allowed ? 'Trial · ' + days + (days === 1 ? ' day' : ' days') : checking ? 'Checking…' : 'Unlock';
    badge.hidden = !first && !licensed;
    if (allowed && !licensed) {
      badge.innerHTML = '<span>Trial</span><span>' + days + (days === 1 ? ' day' : ' days') + '</span>';
    } else badge.textContent = word;
    badge.dataset.state = licensed ? 'licensed' : allowed ? 'trial' : 'expired';
    badge.title = licensed ? 'License code valid until ' + date(grant) : allowed ? 'Free trial ends ' + date(cutoff) : 'Trial ended. Enter your license code.';
    badge.setAttribute('aria-label', word + '. ' + badge.title);
    document.body.toggleAttribute('data-am-readonly', !allowed);
    panel();
    for (const el of document.querySelectorAll('#panel,#cats,#mkCloset,#mkRig,.mk-undo,#mkShuffle,#mkLocks,#mkRename,.am-sketch')) el.inert = !allowed;
    const recovery = document.getElementById('amRecovery');
    if (recovery) recovery.hidden = allowed;
    if (previouslyAllowed !== allowed) {
      previouslyAllowed = allowed;
      window.dispatchEvent(new CustomEvent('am-access', {detail:{allowed}}));
      if (dialog.open && !dialog.querySelector('#amCode')?.value) renderDialog();
    }
    clearTimeout(timer);
    const boundary = licensed ? grant : cutoff;
    if (allowed && boundary > time) timer = setTimeout(draw, Math.max(50, Math.min(60000, boundary - time + 10)));
  }
  function mount(bar, after) {
    if (mounted || !(env.inApp || env.demo)) return;
    mounted = true;
    badge = document.createElement('button'); badge.type = 'button'; badge.id = 'amTrial';
    badge.setAttribute('aria-haspopup', 'dialog'); badge.onclick = show; badge.hidden = true;
    after.after(badge);
    dialog = document.createElement('dialog'); dialog.id = 'amLicense'; dialog.setAttribute('aria-labelledby', 'amTerms');
    dialog.addEventListener('close', () => { dialog.replaceChildren(); });
    document.body.append(dialog);
    addEventListener('storage', e => { if (e.key === TRIAL || e.key === LICENSE_KEY || !e.key) refresh(); });
    addEventListener('online', refresh);
    addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    refresh();
  }
  function edit() {
    if (canCreate()) return true;
    draw(); show(); return false;
  }
  return {mount, draw, edit, canCreate, show};
})();
