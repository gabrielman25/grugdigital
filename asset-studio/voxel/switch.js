import { MODE, SETTINGS, remember, resume } from './preferences.js';
import { createStudioSwitcher } from '/static/grug/studio-switcher.mjs';
// Standard mode keeps the original Studio and all its exports. Only the small
// switch and the existing Voxelize entry are installed on an ordinary visit.
export const loadMode = () => import('./mode.js');
const skin = `
/* This guard is synchronous. An item can be inserted a frame before sync(),
   and CSS modules, old thumbnail promises and the outgoing view can arrive
   even later. Native canvases retain their layout for pose capture. */
.gs:is(.mx-start,.mx-on) :is(.item,.scene)>.view>canvas,
.gs:is(.mx-start,.mx-on) .card .pic>canvas:not([data-voxel]),
.gs:is(.mx-start,.mx-on) .card .pic:not([data-mx=ready])>canvas,
.gs:is(.mx-start,.mx-on) .view>.ring,
.gs:is(.mx-start,.mx-on) .peek{
 visibility:hidden!important;opacity:0!important;pointer-events:none!important;transition:none!important
}
.gs:is(.mx-start,.mx-on) :is(.item,.scene)>.view,
.gs:is(.mx-start,.mx-on) .card .pic{background:#e9ebee!important}
.gs:is(.mx-start,.mx-on) .view>.mx-stage{position:absolute;inset:0;background:#e9ebee;overflow:hidden}
.gs:is(.mx-start,.mx-on) .mx-stage [hidden]{display:none!important}
.gs:is(.mx-start,.mx-on) .card .pic>canvas[data-voxel]{pointer-events:none}
.gs:is(.mx-start,.mx-on) .card .pic>canvas:not([data-voxel]){display:none!important}
.gs:is(.mx-start,.mx-on) .item>.view:not(.mx-view)::before{
 content:"Preparing voxels…";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
 font:600 14px/1.4 'Grug Studio Sans',sans-serif;color:#555b63;white-space:nowrap
}

/* The native crossfade keeps an inert copy after the market styles are released. */
.gs:not(.mx-on) .stage .old .gm-browse{display:none!important}
/* Same compact Studio selector as the other catalogs. Native mode buttons
   retain their original handlers but are represented by the single dropdown. */
.mx-switch .grug-studio-select{font:650 14px/1.2 'Grug Studio Sans',Arial,sans-serif;background:var(--bg);color:var(--text);border:0;border-radius:8px;min-height:36px;max-width:172px;padding:0 8px;cursor:pointer}
.mx-switch .grug-studio-select:focus-visible{outline:3px solid var(--deep);outline-offset:2px}.mx-switch button[hidden]{display:none!important}
@container(max-width:545px){.mx-switch .grug-studio-select{min-height:34px;max-width:126px;font-size:13px;padding:0 5px}}
@container(max-width:355px){.mx-switch .grug-studio-select{max-width:105px;font-size:12px;padding:0 3px}}

.mx-switch{display:flex;align-items:stretch;border-radius:999px;padding:3px;background:var(--bg);color:var(--text);flex:none;box-shadow:inset 0 0 0 1px var(--edge);gap:1px}
.mx-switch button,.mx-tools{font:700 15px/1.15 'Grug Studio Sans',sans-serif;border:0;border-radius:999px;cursor:pointer;min-height:38px;white-space:nowrap}
.mx-switch button{padding:0 14px;background:transparent;color:inherit}
.mx-switch button[aria-pressed=true]{color:var(--bg);background:var(--text)}
.mx-switch button[data-mode=roblox][aria-pressed=true]{color:var(--ink);background:var(--lime)}
.mx-switch button[aria-pressed=false]:hover{background:var(--soft)}
.mx-switch button:focus-visible,.mx-tools:focus-visible{outline:3px solid var(--deep);outline-offset:2px}
.mx-tools{display:flex;align-items:center;gap:7px;background:var(--card);color:var(--text);padding:0 14px;box-shadow:inset 0 0 0 1.5px var(--line);min-height:44px}
.mx-tools[hidden]{display:none}
.mx-tools:hover{background:var(--bg)}
.mx-tools b{font-weight:700}
.mx-tools svg{flex:none;width:18px;height:18px}
.mx-tools em{font-style:normal;font-size:13px;color:var(--mut);font-weight:500}
.gs:where(.mx-on) .bar>.wrap{gap:12px}
.gs .bar .find{min-width:0}
@container (min-height:440px) and (min-width:761px){
  .gs .fit .item .pan{overflow-y:auto;scrollbar-width:thin}
}
@container (min-height:440px) and (max-height:615px) and (min-width:761px){
  .gs .fit .item .near{display:none}
}
@container (min-width:761px) and (max-width:940px) and (max-height:690px){
  .gs .fit .item .near{display:none}
}
.gs.mx-on .acts > .get,.gs.mx-on .acts > .vx-open{display:none!important}
.gs .bar .find form .q{min-width:0}
@container(min-width:1221px) and (max-width:1335px){
  .gs.mx-on .bar .logo{width:30px;overflow:hidden}
  .gs.mx-on .bar .brand{gap:10px}
}
@container(min-width:1041px) and (max-width:1190px){
  .gs.mx-on .mx-tools em{display:none}
}
@container(max-width:1220px){
  .gs .bar .logo{width:30px;overflow:hidden}
  .gs .bar .brand{gap:10px}
  .gs .bar .ask i{display:none}
  .gs .bar .wrap{gap:10px}
}
@container(max-width:1040px){
  .gs .bar .wrap{gap:9px;padding-inline:14px}
  .gs .bar .ask span,.mx-tools em{display:none}
  .gs .bar .nav .ask{width:44px;padding:0;justify-content:center}
  .gs .bar .nav .meg{margin:0}
  .mx-switch button{font-size:14px;padding:0 11px}
  .mx-tools{font-size:14px;padding:0 11px}
}
@container(min-width:761px) and (max-width:941px){
  .gs.mx-on .bar .name{display:none}
  .gs .nav .btn.cart{padding-inline:12px}
  .gs .bar .find form{padding-left:10px}
  .gs .bar .find form button{padding-inline:12px}
}
@container(max-width:760px){
  .gs .bar>.wrap{gap:9px 7px;padding-inline:12px}
  .gs .bar .find{order:4;flex-basis:100%}
  .gs .bar .brand{margin:0 auto 0 0;gap:7px}
  .gs .bar .nav{margin-left:auto;gap:5px}
  .gs .bar .nav .btn{min-height:42px}
  .gs .bar .nav .ask{width:40px}
  .gs .bar .nav .btn.cart{padding-inline:10px}
  .gs .bar .logo{height:29px;width:29px}
  .mx-tools{min-height:40px;gap:4px;padding:0 9px}
  .mx-switch button{min-height:36px;padding:0 10px}
}
@container(max-width:545px){
  .gs.mx-on .bar .name{display:none}
  .gs .bar .brand .name{font-size:14px}
  .gs .bar>.wrap{gap:8px 6px;padding-inline:10px}
  .gs .bar .nav .btn.cart{padding:0 9px;gap:5px}
  .mx-switch button{padding:0 9px}
}
@container(max-width:452px){
  .gs .bar .brand .name{display:none}
  .gs .bar .brand{margin:0}
  .gs .bar .nav{gap:4px}
  .gs .bar>.wrap{justify-content:space-between;gap:8px 5px}
  .gs .bar .nav{margin:0}
  .gs .bar .nav .btn.cart{font-size:14px;padding-inline:8px}
  .gs .bar .nav .ask{width:36px}
  .gs .bar .nav .ask .meg{width:30px;height:30px}
  .gs .bar .nav .btn{min-height:38px}
  .mx-switch button,.mx-tools{font-size:13px}
  .mx-switch button{min-height:34px;padding:0 8px}
  .mx-tools{min-height:39px;padding:0 9px}
  .mx-tools svg{width:16px;height:16px}
}
@container(min-width:377px) and (max-width:452px){
  .gs:not(.mx-on) .bar .brand .name{display:inline-flex;font-size:13px}
}
@container(max-width:408px){
  .gs .bar>.wrap{padding-inline:8px;gap:8px 4px}
  .gs.mx-on .mx-tools{padding-inline:7px}
  .gs .bar .nav .btn.cart{min-width:38px;padding-inline:7px}
  .gs .bar .nav .btn.cart .ic{width:16px;height:16px}
  .gs.mx-on .mx-switch button{padding-inline:7px}
}
@container(max-width:395px){
  .gs.mx-on .mx-tools>svg{display:none}
}
@container(min-width:761px) and (max-width:810px){
  .gs.mx-on .mx-tools{padding-inline:6px}
}
@container(max-width:1120px){
  .gs.mx-on .mx-tools b{font-size:0}
  .gs.mx-on .mx-tools b::after{font-size:12px;content:attr(data-short)}
}
@container(max-width:356px){
  .gs.mx-on .bar .logo{width:24px;height:24px}
  .gs.mx-on .bar>.wrap{padding-inline:6px;column-gap:3px}
  .gs.mx-on .mx-switch button,.gs.mx-on .mx-tools{padding-inline:6px;font-size:12px}
  .gs.mx-on .bar .nav .ask{width:32px}
  .gs.mx-on .bar .nav .ask .meg{width:26px;height:26px}
  .gs.mx-on .bar .nav .btn.cart{padding-inline:5px}
}
`;
// The way in for visitors with an AI of their own (the owner's call, January 1, 2027). On narrow screens it is in the list beside the logo.
const ai = `
.gs .bar .nav .ai{gap:7px;text-decoration:none;white-space:nowrap}
.gs .bar .nav .ai svg{width:18px;height:18px;flex:none}
@container(max-width:1290px){.gs .bar .nav .ai span{display:none}.gs .bar .nav .ai{width:44px;padding:0;justify-content:center}}
@container(max-width:900px){.gs .bar .nav .ai{display:none}}
`;
const requested = () => new URL(location.href).searchParams.get('mode') === 'roblox';

export function install(app, eager) {
  if (!app?.root || !app.host || app.o.onPick || !app.o.hash) return;
  const incoming=new URL(location.href);
  // On phones Megan is a top-level app tab. Visiting her (including an
  // existing conversation) must neither reopen onboarding nor reset the
  // shopper's saved mode. Explicit Roblox links still take precedence.
  const phoneChat=!!window.GrugPhone && /^#ask(?:-|$)/.test(incoming.hash);
  if(!phoneChat && resume(incoming))history.replaceState(history.state,'',incoming);
  const bar = app.root.querySelector('.bar .wrap');
  if (!bar || bar.querySelector('.mx-switch')) return;
  const css = document.createElement('style');
  css.textContent = skin + ai;
  app.host.append(css);
  const holder = document.createElement('div');
  holder.className = 'mx-switch';
  holder.setAttribute('role', 'group');
  holder.setAttribute('aria-label', 'Asset Studio mode');
  holder.innerHTML =
    '<button type="button" data-mode="standard">Standard</button><button type="button" data-mode="roblox">Roblox</button>';
  const tools = document.createElement('button');
  tools.hidden = true;
  tools.className = 'mx-tools';
  tools.type = 'button';
  tools.setAttribute('aria-haspopup', 'dialog');
  tools.innerHTML =
    '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 6h3m4 0h9M2 14h9m4 0h3"/><circle cx="7" cy="6" r="2"/><circle cx="13" cy="14" r="2"/></svg><b>Grid</b><em>Grid & help</em>';
  bar.querySelector('.brand').after(holder, tools);
  const std = holder.firstElementChild,
    roblox = holder.lastElementChild;
  // Route only cross-studio selections. Standard/Roblox go through the exact
  // existing activation handlers; all state and URL logic stays native.
  const switcher = createStudioSwitcher(requested() ? 'roblox' : 'standard', {navigate(key, url){
    if (key === 'standard') std.click();
    else if (key === 'roblox') roblox.click();
    else location.assign(url);
  }});
  std.hidden = roblox.hidden = true;
  // The agent setup is a separate page. Keep this Studio mode for Back.
  switcher.add(new Option('Connect your AI', 'agents'));
  switcher.addEventListener('change', () => {
    if (switcher.value !== 'agents') return;
    switcher.value = app.root.classList.contains('mx-on') ? 'roblox' : 'standard';
    location.assign('/agents/asset-studio/');
  });
  holder.append(switcher);
  const nav = bar.querySelector('.nav');
  if (nav) {
    const link = document.createElement('a');
    link.className = 'btn ai';
    link.href = '/agents/asset-studio/';
    link.setAttribute('aria-label', 'Connect your AI');
    link.innerHTML =
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0a1 1 0 0 1 .5 1.864V4H11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2.5V1.864A.998.998 0 0 1 8 0M5 10v2h6v-2zm.5-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M1.5 7a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5M14.5 7a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5"></path></svg><span>Connect your AI</span>';
    nav.prepend(link);
  }
  const brand = bar.querySelector('.brand .logo'),
    brandURL = brand?.getAttribute('href');
  const title = document.title;
  let active = null,
    settings,
    generation = 0;
  function reflect(enabled) {
    app.root.classList.toggle('mx-on', enabled);
    document.title = enabled ? 'Roblox Mode · Grug Asset Studio' : title;
    std.setAttribute('aria-pressed', String(!enabled));
    roblox.setAttribute('aria-pressed', String(enabled));
    switcher.value = enabled ? 'roblox' : 'standard';
    tools.hidden = !enabled;
    if (brand) {
      // On narrow screens the logo doubles as the way back to the asset list.
      if (
        location.hash &&
        location.hash !== '#store' &&
        getComputedStyle(bar.querySelector('.name')).display === 'none'
      ) {
        brand.href = '#store';
        brand.dataset.go = 'store';
        brand.setAttribute('aria-label', 'Asset Studio home');
      } else {
        brand.setAttribute('href', brandURL);
        delete brand.dataset.go;
        brand.setAttribute('aria-label', 'Grug Digital homepage');
      }
    }
  }
  const update = () => reflect(!!active || app.root.classList.contains('mx-start'));
  window.addEventListener('hashchange', update);
  window.addEventListener('resize', update);
  function normalURL() {
    const url = new URL(location.href);
    for (const name of [
      'mode',
      'cells',
      'colors',
      'studs',
      'shell',
      'collision',
      'density',
      'scale',
      'compare',
      'r6',
    ])
      url.searchParams.delete(name);
    return url;
  }
  function goStandard(focus = true) {
    ++generation;
    app.root.classList.remove('mx-start');
    holder.removeAttribute('aria-busy');
    if (requested()) history.pushState(history.state, '', normalURL());
    const prior = active;
    active = null;
    reflect(false);
    if(!remember(MODE,'standard')&&focus)app.tell('Standard is on for this visit. Site storage is unavailable.');
    prior?.dispose();
    if (focus) switcher.focus({ preventScroll: true });
  }
  async function enable(push = false) {
    if (active) return;
    const id = ++generation;
    app.root.classList.add('mx-start');
    holder.setAttribute('aria-busy', 'true');
    try {
      const module = eager || (await loadMode());
      if (id !== generation || (!push && !requested())) return;
      if (push) {
        const url = normalURL();
        url.searchParams.set('mode', 'roblox');
        if (settings) module.writeSettings(url, settings);
        history.pushState(history.state, '', url);
      }
      reflect(true);
      active = module.activate(app, tools, goStandard, (value) => {
        settings = value;
        const publicFields=module.writeSettings(new URL(location.origin),value).search;
        remember(SETTINGS,publicFields);
      });
      if(!remember(MODE,'roblox')&&push)app.tell('Roblox Mode is on for this visit. Site storage is unavailable.');
    } catch (e) {
      if (id !== generation) return;
      console.error(e);
      reflect(false);
      app.tell?.('Roblox mode could not load. Choose Roblox to retry.');
    } finally {
      if (id === generation) {
        app.root.classList.remove('mx-start');
        holder.removeAttribute('aria-busy');
      }
    }
  }
  std.onclick = () => goStandard();
  roblox.onclick = () => active ? active.help(roblox) : enable(true);
  tools.onclick = () => active?.settings();
  window.addEventListener('popstate', () => {
    if (requested()) active ? active.readURL() : enable();
    else if (active || holder.hasAttribute('aria-busy')) goStandard(false);
  });
  reflect(false);
  if (requested()) enable();
  else if(!phoneChat && incoming.searchParams.get('mode')==='standard')remember(MODE,'standard');
}
