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
