(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const api = '/api/asset-studio/v1/';
  const mcp = 'https://grugdigital.com' + api + 'mcp';
  const json = '{\n  "mcpServers": {\n    "grug": { "url": "' + mcp + '" }\n  }\n}';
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
    },
    codex: {
      app: [chat, prompt('Codex'), 'Say yes when it asks, then restart the app.'],
      terminal: [terminal, 'codex mcp add grug --url ' + mcp, where + 'Then restart Codex.'],
    },
    gemini: {
      terminal: [terminal, 'gemini mcp add --scope user --transport http grug ' + mcp, where + 'Then restart Gemini CLI.'],
    },
    cursor: {
      app: [chat, prompt('Cursor'), 'Say yes when it asks, then restart Cursor.'],
      terminal: ['Put this in ~/.cursor/mcp.json', json, 'Then restart Cursor.'],
      by: 'Settings file',
    },
    other: {
      app: [chat, prompt('this app'), 'Works if your AI can change its own settings. If not, use the address.'],
      terminal: ['Add this address', mcp, 'As a remote MCP server (Streamable HTTP), with no sign-in.'],
      by: 'Address',
    },
  };
  // What to ask for, and what comes back. The first three are free files; new designs come as links to the Studio.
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
    ask = 'chest';
  const press = (group, name, value) =>
    $(group)
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[name] === value)));
  function configuration() {
    const c = clients[client];
    const [title, text, hint] = c[way] || c.terminal;
    $('where').textContent = title;
    $('config').textContent = text || '';
    $('paste').classList.toggle('chat', way === 'app' && !!c.app);
    $('clicks').hidden = text !== null;
    $('paste').hidden = text === null;
    $('ways').hidden = !c.app;
    $('ways').lastElementChild.textContent = c.by || 'Terminal';
    press('ways', 'way', way);
    $('hint').textContent = hint;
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
        note(feedback, 'Copying is off in this browser. Select the text and copy it.', true);
      }
    });
  }
  copy('copy-config', () => $('config').textContent);
  copy('copy-address', () => mcp);
  copy('copy-prompt', () => $('example').textContent);

  // The license this browser already has, from the Asset Studio, Pack Shack or here: one saved code, checked on this
  // page against the site's own list (static/pack-shack/). Said in plain words, because an AI reads it too. It is a
  // courtesy check on purpose (the owner's call, January 1, 2027): no account, no server, nothing stricter.
  const KEY = 'grug.packshack.license.v1',
    HOUR = 3600000;
  let codes;
  const load = () =>
    (codes ||= ['codes.js', 'license-table.js', 'jam-codes.js']
      .reduce(
        (before, file) =>
          before.then(
            () =>
              new Promise((done, no) => {
                const el = document.createElement('script');
                el.src = '/static/pack-shack/' + file;
                el.onload = done;
                el.onerror = no;
                document.head.append(el);
              })
          ),
        Promise.resolve()
      )
      .then(() => ({ check: window.PackCodes, table: atob(window.LICENSE.table), first: window.LICENSE.first }))
      .catch((e) => {
        codes = null;
        throw e;
      }));
  async function license() {
    let saved, state, words;
    try {
      saved = JSON.parse(localStorage.getItem(KEY));
    } catch {}
    try {
      if (saved && typeof saved.code === 'string' && Number.isInteger(saved.hour)) {
        const { check, table, first } = await load(),
          ends = check.until ? check.until(saved) : (saved.hour + 720) * HOUR,
          day = new Date(ends - 60000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        if (Date.now() < ends && check.match(saved.code, table, first, saved.hour)) {
          const jam = check.jam?.on(saved);
          state = jam ? 'jam' : 'active';
          words = jam
            ? 'the jam kit, in this browser until ' + day + '. Every model, for your jam game only.'
            : 'active in this browser until ' + day + '. Every model, for games you sell too.';
        }
      }
      state ||= 'none';
      words ||= 'none in this browser. Free models only, for games you don’t sell.';
    } catch {
      state = 'unknown';
      words = 'can’t be checked right now. Try again in a minute.';
    }
    $('license').dataset.license = state;
    $('has').textContent = words;
    $('get').hidden = state !== 'none';
    return state;
  }
  const sheet = $('sheet');
  $('enter').addEventListener('click', () => sheet.showModal());
  $('close').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => e.target === sheet && sheet.close());
  sheet.addEventListener('close', () => {
    $('code').value = '';
    note('claim-feedback', '');
  });
  $('code').addEventListener('input', () => note('claim-feedback', ''));
  $('claim').addEventListener('submit', async (e) => {
    e.preventDefault();
    const typed = $('code').value;
    try {
      const { check, table, first } = await load(),
        hour = check.find(typed, table, first, Date.now());
      if (!hour) return note('claim-feedback', check.why?.(typed) || 'That code didn’t work. It changes every hour, so copy the newest one from your key file.', true);
      localStorage.setItem(KEY, JSON.stringify({ code: check.clean(typed), hour }));
      await license();
      sheet.close();
    } catch {
      note('claim-feedback', 'This isn’t working right now. Try again in a minute.', true);
    }
  });
  addEventListener('storage', (e) => (e.key === KEY || e.key === null) && license());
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
          params: { name: 'grug_search', arguments: { query: 'treasure chest', access: 'free', limit: 1 } },
        }),
      });
      if (!JSON.parse((await r.json()).result.content[0].text).results[0].id) throw new Error();
      document.documentElement.dataset.mcp = 'ok';
    } catch {
      note('feedback', 'The connection isn’t answering right now. Try again in a minute.', true);
    }
  }
  configuration();
  show();
  license();
  probe();
  addEventListener('pageshow', (e) => {
    if (e.persisted) {
      configuration();
      license();
    }
  });
})();
