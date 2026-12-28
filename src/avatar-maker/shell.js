/* ===== Grug Avatar Maker: the app's shell (one source: src/avatar-maker/shell.js) =====
   AMShell.fill(bar, page): turns a header into the app's band: the pattern, the kit's tile logo and the app's name, and
   the Avatar | Characters tabs. build.py puts this into app.html and copies it to avatar-maker/shell.js for
   characters.html. Needs the brand kit runtime (window.GRUG) for the logo and the icons. */
const amSocial = /* HOME_SOCIAL */[];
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
