/* Grug Skins · the toolbar button: makes the signed-in Roblox player's outfit into a Minecraft skin (or anyone's, by
   username), in the same panel the extension shows on roblox.com (grugdigital.com/skins/ext/). */
var SITE = 'https://grugdigital.com', PANEL = SITE + '/skins/ext/';
var $ = function (id) { return document.getElementById(id); };
var frame = $('frame');
function show(params, label) {
  $('ask').hidden = true; frame.hidden = false;
  frame.src = PANEL + '?' + new URLSearchParams(params).toString();
  $('who').hidden = !label; $('whoName').textContent = label || '';
}
function askName() {
  $('who').hidden = true; frame.hidden = true; frame.src = 'about:blank'; $('ask').hidden = false;
  chrome.storage.local.get('lastName', function (o) { if (o && o.lastName) $('ask').u.value = o.lastName; $('ask').u.focus(); });
}
$('ask').onsubmit = function (e) {
  e.preventDefault(); var u = this.u.value.trim(); if (!u) return;
  chrome.storage.local.set({ lastName: u }); show({ u: u }, '@' + u);
};
$('other').onclick = askName;
frame.addEventListener('load', function () { try { frame.contentWindow.postMessage({ type: 'grug-ext', v: 1 }, SITE); } catch (e) {} });
window.addEventListener('message', function (e) {   // Download, from the panel
  if (e.origin !== SITE || e.source !== frame.contentWindow || !e.data || e.data.type !== 'grug-dl') return;
  chrome.runtime.sendMessage({ t: 'save', name: e.data.name, url: e.data.url });
});
// who is signed in to Roblox: asked of Roblox, then of an open roblox.com tab; otherwise ask for a username
chrome.runtime.sendMessage({ t: 'me' }, function (me) {
  void chrome.runtime.lastError;
  if (me && me.id) return show({ user: me.id }, 'Your outfit · @' + me.name);
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    var tab = tabs && tabs[0];
    if (!tab || !/^https:\/\/www\.roblox\.com\//.test(tab.url || '')) return askName();
    chrome.tabs.sendMessage(tab.id, { t: 'me?' }, function (u) {
      void chrome.runtime.lastError;
      if (u && /^\d+$/.test(u.id || '')) show({ user: u.id }, 'Your outfit · @' + (u.name || ''));
      else askName();
    });
  });
});
