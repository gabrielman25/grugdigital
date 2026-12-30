(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const api = '/api/asset-studio/v1/';
  const mcp = 'https://grugdigital.com' + api + 'mcp';
  const configs = {
    codex: ['Terminal', 'Run the command once. Restart Codex and check the list with codex mcp list.'],
    claude: [
      '.mcp.json',
      'Merge grug into mcpServers in the project root. Restart Claude Code, approve Grug, then check /mcp.',
    ],
    cursor: [
      '.cursor/mcp.json',
      'Merge grug into mcpServers in this project. Reopen Cursor and check the MCP settings.',
    ],
    gemini: [
      '~/.gemini/settings.json',
      'Merge grug into mcpServers in your user settings. Restart Gemini CLI and check /mcp.',
    ],
    vscode: [
      '.mcp.json',
      'Use VS Code with Copilot. Merge grug into mcpServers in the workspace root, enable workspace MCP servers, then trust Grug. The REST guide includes the older editor format.',
    ],
  };
  function configuration() {
    const key = $('client').value,
      paid = $('paid').checked;
    const [where, hint] = configs[key];
    $('where').textContent = where;
    $('hint').textContent = hint;
    $('env').hidden = !paid;
    $('copy-config').textContent = key === 'codex' ? 'Copy command' : 'Copy config';
    if (key === 'codex') {
      $('config').textContent =
        'codex mcp add grug --url ' + mcp + (paid ? ' --bearer-token-env-var GRUG_AGENT_TOKEN' : '');
    } else {
      const grug =
        key === 'gemini' ? { httpUrl: mcp } : key === 'cursor' ? { url: mcp } : { type: 'http', url: mcp };
      if (paid)
        grug.headers = {
          Authorization: 'Bearer $' + (key === 'cursor' ? '{env:GRUG_AGENT_TOKEN}' : '{GRUG_AGENT_TOKEN}'),
        };
      $('config').textContent = JSON.stringify({ mcpServers: { grug } }, null, 2);
    }
    $('example').textContent = paid
      ? 'Check grug_status first. If I have commercial access, generate a flat treasure chest with seed kit42 as a GLB. Keep the README and add the required visible credit.'
      : 'Check grug_status first. For my non-commercial prototype, get the free chest-r5 as editable Roblox Parts. Save the .rbxmx and tell me how to insert it.';
    $('feedback').textContent = '';
  }
  $('client').addEventListener('change', configuration);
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
            id === 'copy-url' ? mcp : 'Clipboard unavailable. Select the text above and copy it.',
            true
          );
      }
    });
  }
  copy('copy-config', () => $('config').textContent);
  copy('copy-prompt', () => $('example').textContent);
  copy('copy-url', () => mcp);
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
  function openLicense() {
    if (location.hash === '#license' && $('issued').hidden) {
      $('unlock').open = true;
      $('paid').checked = true;
      configuration();
    }
  }
  addEventListener('hashchange', openLicense);
  document.querySelector('a[href="#license"]').addEventListener('click', () => {
    $('unlock').open = true;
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
      note('state', 'Free access is ready. Your agent checks its own token with grug_status.');
      $('get-token').disabled = !status.redemptionAvailable;
      $('code').disabled = !status.redemptionAvailable;
      $('check').disabled = $('revoke').disabled = $('existing').disabled = !status.redemptionAvailable;
      if (!status.redemptionAvailable) {
        note(
          'availability',
          'Commercial access is not configured on this site. Try the free samples or use Asset Studio.'
        );
        note('claim-feedback', 'Code redemption is unavailable here.');
      } else {
        note(
          'availability',
          status.renderingConfigured
            ? 'New exports share a limit of six render jobs per day. Cached files and samples use no jobs.'
            : 'New renders are unavailable. Samples and previously cached files still work.'
        );
      }
    } catch {
      note('state', 'Could not check the service. Reload to try again.', true);
      note('availability', 'You can still browse Asset Studio and download the client instructions.');
      $('get-token').disabled = true;
    }
  }
  async function samples() {
    const box = $('examples');
    try {
      const reply = await request('search', { access: 'sample', limit: 3 });
      if (!reply.results?.length) throw new Error();
      for (const item of reply.results) {
        if (!/^[a-z0-9]+-[a-z0-9]+$/.test(item.id)) continue;
        const card = document.createElement('article'),
          title = document.createElement('a');
        card.dataset.kind = item.kind;
        title.href = '/asset-studio/?mode=standard#item-' + item.id;
        title.textContent = item.name;
        card.append(title);
        for (const format of item.formats) {
          const a = document.createElement('a');
          a.href = api + 'files/' + item.id + '.' + format;
          a.download = '';
          a.textContent = format === 'glb' ? 'GLB' : 'Roblox';
          a.setAttribute('aria-label', 'Download ' + item.name + ' as ' + format.toUpperCase());
          card.append(a);
        }
        box.append(card);
      }
    } catch {
      box.textContent = 'Samples are unavailable here. Open Asset Studio to browse the catalog.';
    }
  }
  configuration();
  openLicense();
  ready();
  samples();
  addEventListener('pageshow', (e) => {
    if (e.persisted) {
      configuration();
      ready();
    }
  });
})();
