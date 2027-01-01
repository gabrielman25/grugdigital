(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const pics = { Claude: 'claude', 'Claude Code': 'claude', ChatGPT: 'codex', Codex: 'codex', Cursor: 'cursor', 'Gemini CLI': 'gemini' };
  const all = [...new URLSearchParams(location.search)],
    request = Object.fromEntries(all);
  // what the app asked for is not left in the address bar or the history
  history.replaceState(null, '', location.pathname);
  async function call(action, body) {
    const r = await fetch('/api/asset-studio/v1/connect/' + action, {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(16000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const value = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(), { code: value.error?.code, status: r.status });
    return value;
  }
  const stopped = (text) => {
    $('say').textContent = text;
    $('form').hidden = true;
    $('home').hidden = false;
  };
  async function start() {
    if (!request.client_id || all.length !== Object.keys(request).length) return stopped('This page opens from your AI app. Start there.');
    // standard extras (a login hint, a prompt) mean nothing here
    for (const k of Object.keys(request))
      if (!['client_id', 'redirect_uri', 'response_type', 'code_challenge', 'code_challenge_method', 'state', 'scope', 'resource'].includes(k)) delete request[k];
    let who;
    try {
      who = await call('check', request);
    } catch (e) {
      return stopped(
        e.code === 'unknown_app' ? 'We don’t know this app yet. Start again in your AI app.'
          : e.code === 'license_setup' ? 'Licenses don’t work through an AI yet. They work in the Asset Studio.'
            : e.status === 429 ? 'Too many tries. Wait a minute, then start again in your app.'
              : 'This isn’t answering right now. Start again in your app in a minute.'
      );
    }
    if (who.error) return location.replace(who.to);
    const named = who.app === 'An app' ? 'your AI' : who.app;
    $('h').textContent = 'Connect ' + named;
    document.title = 'Connect ' + named + ' · Grug Digital';
    $('say').textContent = (named === 'your AI' ? 'It' : named) + ' can then get you any model your license covers, for 30 days.';
    $('from').textContent = named === 'your AI' ? 'your AI app' : named;
    $('where').textContent = who.local ? 'It goes back to an app on this computer (' + who.host + ').' : 'It goes back to ' + who.host + '.';
    $('no').href = who.no;
    if (pics[who.app]) $('pic').src = '../pics/ai-' + pics[who.app] + '.webp';
    $('form').hidden = false;
    $('code').focus();
  }
  $('code').addEventListener('input', () => ($('bad').textContent = ''));
  $('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const go = $('go');
    if (go.disabled) return;
    const code = $('code').value.trim();
    $('bad').textContent = '';
    go.disabled = true;
    go.textContent = 'Checking…';
    try {
      const { to } = await call('approve', { request, code });
      $('code').value = '';
      $('form').hidden = true;
      $('h').textContent = 'Connected';
      $('say').textContent = 'You can go back to your app. See or end it any time under Your connections.';
      $('home').firstElementChild.href = '/agents/asset-studio/#connections';
      $('home').firstElementChild.textContent = 'Your connections';
      $('home').hidden = false;
      location.assign(to);
    } catch (x) {
      $('bad').textContent =
        x.code === 'code_rejected' ? 'That code didn’t work. It changes every hour, so copy the newest one from your key file.'
          : x.status === 429 ? 'Too many tries. Wait a minute, then try again.'
            : 'This isn’t answering right now. Try again in a minute.';
      $('code').select();
    } finally {
      go.disabled = false;
      go.textContent = 'Connect';
    }
  });
  addEventListener('pagehide', () => ($('code').value = ''));
  start();
})();
