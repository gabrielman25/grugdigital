(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const api = '/api/asset-studio/v1/';
  const mcp = 'https://grugdigital.com' + api + 'mcp';
  const json = (key, paid) => {
    const grug = key === 'gemini' ? { httpUrl: mcp } : key === 'cursor' ? { url: mcp } : { type: 'http', url: mcp };
    if (paid)
      grug.headers = {
        Authorization: 'Bearer $' + (key === 'cursor' ? '{env:GRUG_AGENT_TOKEN}' : '{GRUG_AGENT_TOKEN}'),
      };
    return paid
      ? JSON.stringify({ mcpServers: { grug } }, null, 2)
      : '{\n  "mcpServers": {\n    "grug": { "url": "' + mcp + '" }\n  }\n}';
  };
  // What to paste into an app that can change its own settings. Plain on purpose: it says who we are, the address and
  // nothing else to do, and the AI asks first. Careful agents turn down pasted text that reads like a trick.
  // Given to two fresh agents on January 1, 2027, as Codex and as Cursor: both showed the change, asked, and wrote the right setting.
  const prompt = (where) =>
    'Please add Grug Digital’s 3D models to ' + where + '. It’s a remote MCP server that finds models and gets me files or links (Streamable HTTP, no sign-in): ' + mcp +
    '\nCall it grug, for all my projects, and keep any servers I have. Show me the change and ask before you make it. Then tell me if I need to restart.';
  const terminal = 'Paste this in your terminal',
    chat = 'Paste this in a new chat',
    where = 'Terminal on a Mac, PowerShell on Windows. ';
  // For each AI, in its app and in a terminal: the heading, what to paste (null: the three clicks) and what comes after.
  // The commands were tried with Claude Code 2.1, Codex 0.180 and Gemini CLI on January 1, 2027. Claude's three clicks
  // (claude.com/docs/connectors/custom/add-unlisted) and Cursor's file are from their docs of that week.
  const clients = {
    claude: {
      app: ['Add Grug in Claude', null, 'In the Claude app it’s under Customize, then Connectors. Free plans can add one.'],
      terminal: [terminal, 'claude mcp add --scope user --transport http grug ' + mcp, 'For Claude Code. ' + where + 'Then restart it.'],
      paid: ['Put this in .mcp.json', () => json('claude', true), 'The file goes in your project. Then restart Claude Code and say yes to grug.'],
    },
    codex: {
      app: [chat, prompt('Codex'), 'Say yes when it asks, then restart the app.'],
      terminal: [terminal, 'codex mcp add grug --url ' + mcp, where + 'Then restart Codex.'],
      paid: [terminal, 'codex mcp add grug --url ' + mcp + ' --bearer-token-env-var GRUG_AGENT_TOKEN', where + 'Then restart Codex.'],
    },
    gemini: {
      terminal: [terminal, 'gemini mcp add --scope user --transport http grug ' + mcp, where + 'Then restart Gemini CLI.'],
      paid: ['Put this in ~/.gemini/settings.json', () => json('gemini', true), 'Then restart Gemini CLI.'],
    },
    cursor: {
      app: [chat, prompt('Cursor'), 'Say yes when it asks, then restart Cursor.'],
      terminal: ['Put this in ~/.cursor/mcp.json', () => json('cursor'), 'Then restart Cursor.'],
      paid: ['Put this in ~/.cursor/mcp.json', () => json('cursor', true), 'Then restart Cursor.'],
      by: 'Settings file',
    },
    other: {
      app: [chat, prompt('this app'), 'Works if your AI can change its own settings. If not, use the address.'],
      terminal: ['Add this address', mcp, 'As a remote MCP server (Streamable HTTP), with no sign-in.'],
      paid: ['Add this address', mcp, 'As a remote MCP server (Streamable HTTP), with your token as the bearer token.'],
      by: 'Address',
    },
  };
  // What to ask for, and what comes back. The first three are the free samples; anything else comes as a link to the Studio.
  const asks = {
    chest: {
      say: 'Use Grug to get the free treasure chest for my game.',
      alt: 'A teal treasure chest full of gold',
      id: 'chest-r5',
    },
    toad: {
      say: 'Use Grug to get the free toast toad for my game.',
      alt: 'A purple and orange toad with a toaster on its back',
      id: 'monstertoad-rk',
    },
    potion: {
      say: 'Use Grug to get the free potion for my game.',
      alt: 'An orange potion in a glass flask',
      id: 'potion-r1',
    },
    new: {
      say: 'Use Grug to make three new magic swords for my game.',
      alt: 'Three magic swords, each a new design',
      link: '/asset-studio/?mode=standard#item-magicsword-gm2b',
    },
  };
  let client = 'claude',
    way = 'app',
    ask = 'chest',
    licensed = false;
  const press = (group, name, value) =>
    $(group)
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[name] === value)));
  function configuration() {
    const paid = licensed && $('paid').checked;
    const c = clients[client];
    const [title, text, hint] = paid ? c.paid : c[way] || c.terminal;
    $('where').textContent = title;
    $('config').textContent = typeof text === 'function' ? text() : text || '';
    $('paste').classList.toggle('chat', !paid && way === 'app' && !!c.app);
    $('clicks').hidden = text !== null;
    $('paste').hidden = text === null;
    $('ways').hidden = paid || !c.app;
    $('ways').lastElementChild.textContent = c.by || 'Terminal';
    press('ways', 'way', way);
    $('hint').textContent = hint;
    $('env').hidden = !paid;
    press('clients', 'client', client);
    $('feedback').textContent = '';
  }
  function button(text, href, download) {
    const a = document.createElement('a');
    a.className = 'g-btn g-btn--sm';
    a.href = href;
    if (download) a.download = '';
    a.textContent = text;
    return a;
  }
  function show() {
    const a = asks[ask];
    $('stage').dataset.show = ask;
    $('example').textContent = a.say;
    $('art').src = './pics/' + ask + '.webp';
    $('art').alt = a.alt;
    $('got').textContent = a.id ? 'Your AI gets you the file.' : 'Your AI sends you links. Change them and download them there.';
    $('files').replaceChildren(
      ...(a.id
        ? [button('GLB', api + 'files/' + a.id + '.glb', true), button('Roblox', api + 'files/' + a.id + '.rbxmx', true)]
        : [button('See one', a.link)])
    );
    press('asks', 'ask', ask);
  }
  $('clients').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      client = b.dataset.client;
      configuration();
    }
  });
  $('ways').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      way = b.dataset.way;
      configuration();
    }
  });
  $('asks').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      ask = b.dataset.ask;
      show();
    }
  });
  document.querySelectorAll('[name=tier]').forEach((e) => e.addEventListener('change', configuration));
  const note = (id, text, bad = false) => {
    const out = $(id);
    out.textContent = text;
    out.classList.toggle('bad', bad);
  };
  function copy(id, get, feedback = 'feedback') {
    const button = $(id);
    button.addEventListener('click', async () => {
      note(feedback, '');
      try {
        const text = get();
        if (!text) throw new Error();
        await navigator.clipboard.writeText(text);
        if (window.GRUG?.said) GRUG.said('Copied', { at: button, bad: false });
        else note(feedback, 'Copied.');
      } catch {
        if (id === 'copy-token')
          note(feedback, 'Clipboard unavailable. Show your token and copy it privately.', true);
        else
          note(
            feedback,
            'Copying is off in this browser. Select the text and copy it.',
            true
          );
      }
    });
  }
  copy('copy-config', () => $('config').textContent);
  copy('copy-address', () => mcp);
  copy('copy-prompt', () => $('example').textContent);
  copy('copy-token', () => $('new-token').value, 'token-feedback');

  async function request(path, body, token) {
    const r = await fetch(api + path, {
      method: body === undefined ? 'GET' : 'POST',
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(16000),
      headers: {
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!r.ok) throw Object.assign(new Error(), { status: r.status });
    return r.json();
  }
  function error(e, code = false) {
    if (e.status === 429) return 'Too many requests. Wait a minute, then try again.';
    if (e.status === 403 && code)
      return 'That code was not accepted. Copy the current hourly code from your key file.';
    if (e.status === 401)
      return 'This token is invalid, revoked or expired. Get a new token with your hourly code.';
    return 'The service could not complete this request. Try again shortly.';
  }
  const expiry = (t) =>
    new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  function clearToken() {
    $('new-token').value = '';
    $('new-token').type = 'password';
    $('reveal').textContent = 'Show';
    $('reveal').setAttribute('aria-pressed', 'false');
    $('issued').hidden = true;
    $('unlock').hidden = false;
    note('token-feedback', '');
  }
  function closeConfirm() {
    $('confirm').hidden = true;
    $('revoke').hidden = false;
  }
  let cycle = 0;
  addEventListener('pagehide', () => {
    cycle++;
    clearToken();
    closeConfirm();
    $('code').value = '';
    $('existing').value = '';
    note('verification', '');
    note('claim-feedback', '');
    $('get-token').disabled = true;
  });
  const sheet = $('license');
  // Everything about licenses stays away until this site can check them for an AI (status: redemptionAvailable).
  function openLicense() {
    if (location.hash !== '#license') return;
    $('nolicense').hidden = licensed;
    if (!licensed) return;
    $('paid').checked = true;
    configuration();
    if (!sheet.open) sheet.showModal();
  }
  addEventListener('hashchange', openLicense);
  $('open-license').addEventListener('click', () => sheet.showModal());
  $('close-license').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => e.target === sheet && sheet.close());
  sheet.addEventListener('close', () => {
    $('code').value = '';
    $('existing').value = '';
    if (location.hash === '#license') history.replaceState(null, '', location.pathname + location.search);
  });
  $('claim').addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = $('get-token');
    if (button.disabled) return;
    const code = $('code').value.trim(),
      started = cycle;
    $('code').value = '';
    button.disabled = true;
    note('claim-feedback', 'Checking your code…');
    try {
      const value = await request('redeem', { code });
      if (started !== cycle) return;
      if (!/^gruga_[a-f0-9]{64}$/.test(value.token)) throw new Error();
      $('new-token').value = value.token;
      $('issued').hidden = false;
      $('unlock').open = false;
      $('unlock').hidden = true;
      $('paid').checked = true;
      configuration();
      note('state', 'Commercial token issued. Expires ' + expiry(value.expiresAt) + '.');
      note('claim-feedback', '');
      $('copy-token').focus();
    } catch (e) {
      if (started === cycle) note('claim-feedback', error(e, true), true);
    } finally {
      if (started === cycle) button.disabled = false;
    }
  });
  $('clear').addEventListener('click', () => {
    clearToken();
    note('state', 'Token cleared from this page. It remains valid until it expires or you revoke it.');
    $('unlock').querySelector('summary').focus();
  });
  $('reveal').addEventListener('click', () => {
    const showing = $('new-token').type === 'text';
    $('new-token').type = showing ? 'password' : 'text';
    $('reveal').setAttribute('aria-pressed', String(!showing));
    $('reveal').textContent = showing ? 'Show' : 'Hide';
    if (!showing) $('new-token').select();
  });
  const validToken = () => /^gruga_[a-f0-9]{64}$/.test($('existing').value.trim());
  function requireToken() {
    if (validToken()) return true;
    note('verification', 'Enter an agent token here. Enter a license code under Connect a license.', true);
    $('existing').focus();
    return false;
  }
  async function inspectToken(remove) {
    if (!requireToken()) return;
    const token = $('existing').value.trim(),
      started = cycle;
    $('existing').value = '';
    closeConfirm();
    $('check').disabled = $('revoke').disabled = $('existing').disabled = true;
    note('verification', remove ? 'Revoking token…' : 'Checking token…');
    try {
      const value = await request(remove ? 'revoke' : 'status', remove ? {} : undefined, token);
      if (started !== cycle) return;
      if (remove) {
        if (!value.revoked) throw new Error();
        if ($('new-token').value === token) {
          clearToken();
          note('state', 'Token revoked. Free samples are available.');
        }
        note('verification', 'Token revoked. Its download links are disabled.');
      } else {
        if (!value.connected) throw new Error();
        note('verification', 'Commercial token active until ' + expiry(value.expiresAt) + '.');
        $('paid').checked = true;
        configuration();
      }
    } catch (e) {
      if (started === cycle) note('verification', error(e), true);
    } finally {
      $('check').disabled = $('revoke').disabled = $('existing').disabled = false;
    }
  }
  $('verify').addEventListener('submit', (e) => {
    e.preventDefault();
    inspectToken(false);
  });
  $('revoke').addEventListener('click', () => {
    if (!requireToken()) return;
    $('revoke').hidden = true;
    $('confirm').hidden = false;
    $('no').focus();
  });
  $('existing').addEventListener('input', () => {
    closeConfirm();
    note('verification', '');
  });
  $('no').addEventListener('click', () => {
    closeConfirm();
    $('revoke').focus();
  });
  $('yes').addEventListener('click', () => inspectToken(true));
  $('manage').addEventListener('toggle', () => {
    if (!$('manage').open) {
      closeConfirm();
      $('existing').value = '';
      note('verification', '');
    }
  });
  $('unlock').addEventListener('toggle', () => {
    if (!$('unlock').open) $('code').value = '';
  });
  async function ready() {
    const started = cycle;
    try {
      const status = await request('status');
      if (started !== cycle) return;
      if (status.tier !== 'free') throw new Error();
      licensed = status.redemptionAvailable === true;
      $('access').hidden = !licensed;
      $('only').hidden = licensed;
      $('get-token').disabled = $('code').disabled = !licensed;
      $('check').disabled = $('revoke').disabled = $('existing').disabled = !licensed;
      note('state', licensed ? 'For every model, and for games you sell.' : '');
      note(
        'availability',
        status.renderingConfigured
          ? 'New models share a limit of six jobs a day. Models made today and the free ones don’t count.'
          : 'New models are off right now. The free ones still work.'
      );
      configuration();
      openLicense();
    } catch {
      note('feedback', 'The connection isn’t answering right now. Try again in a minute.', true);
    }
  }
  // The same address and the same call an AI makes: if this fails, connecting would too.
  async function probe() {
    try {
      const r = await fetch(api + 'mcp', {
        method: 'POST',
        credentials: 'omit',
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(16000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: { name: 'grug_search', arguments: { access: 'sample', limit: 3 } },
        }),
      });
      const found = JSON.parse((await r.json()).result.content[0].text).results.map((m) => m.id);
      if (!Object.values(asks).every((a) => !a.id || found.includes(a.id))) throw new Error();
      document.documentElement.dataset.mcp = 'ok';
    } catch {
      note('feedback', 'The connection isn’t answering right now. Try again in a minute.', true);
    }
  }
  configuration();
  show();
  ready();
  probe();
  addEventListener('pageshow', (e) => {
    if (e.persisted) {
      configuration();
      ready();
    }
  });
})();
