/* Grug Skins · the toolbar button: one tap makes the signed-in Roblox player's outfit into a Minecraft skin, or anyone's
   by username, in the same page the extension shows on roblox.com (grugdigital.com/skins/ext/). Nothing is made, or
   sent, until a button is pressed. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, frame = $('frame');
  function show(params) {
    document.body.className = 'skin'; $('home').hidden = true; $('other').hidden = false; frame.hidden = false;
    frame.src = GRUG_SITE + '/skins/ext/?' + new URLSearchParams(params).toString();
  }
  $('other').onclick = function () {
    frame.hidden = true; frame.src = 'about:blank'; this.hidden = true;
    document.body.className = ''; $('home').hidden = false; $('ask').u.focus(); $('ask').u.select();
  };
  $('ask').onsubmit = function (e) {
    e.preventDefault(); var u = this.u.value.trim(); if (!u) return;
    chrome.storage.local.set({ lastName: u }); show({ u: u });
  };
  function mine(me) {
    $('name').textContent = me.name ? '@' + me.name : ''; $('mine').hidden = false;
    $('mine').onclick = function () { show({ user: me.id }); };
  }
  frame.addEventListener('load', function () { try { frame.contentWindow.postMessage({ type: 'grug-ext', v: 1 }, GRUG_SITE); } catch (e) {} });
  window.addEventListener('message', function (e) {   // Download, from the page
    if (e.origin !== GRUG_SITE || e.source !== frame.contentWindow || !e.data || e.data.type !== 'grug-dl') return;
    chrome.runtime.sendMessage({ t: 'save', name: e.data.name, url: e.data.url });
  });

  chrome.storage.local.get(['lastName', 'hideQuick'], function (o) { if (o.lastName) $('ask').u.value = o.lastName; $('quick').checked = !o.hideQuick; });
  $('quick').onchange = function () { chrome.storage.local.set({ hideQuick: !this.checked }); };
  chrome.runtime.sendMessage({ t: 'config' }, function (c) {   // a newer version is out (a zip from itch.io never updates itself)
    void chrome.runtime.lastError;
    if (c && GrugConfig.newer(c.extension.latest, chrome.runtime.getManifest().version)) { $('update').href = c.extension.url; $('update').hidden = false; }
  });
  // who is signed in to Roblox: asked of Roblox, then of an open roblox.com tab
  chrome.runtime.sendMessage({ t: 'me' }, function (me) {
    void chrome.runtime.lastError;
    if (me && me.id) return mine(me);
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (tabs && tabs[0]) chrome.tabs.sendMessage(tabs[0].id, { t: 'me?' }, function (u) { void chrome.runtime.lastError; if (u && u.id) mine(u); });
    });
  });
})();
