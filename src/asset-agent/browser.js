import { BASE, SITE, stop, privateHeaders, id, now, sha, bytes64, bounded, trusted } from './common.js';
import { active, budget, requireSetup } from './access.js';
import shelf from './shelf.json';
import { MODULE } from './renderer.js';

// Only Cloudflare receives the one-time nonce. It grants no API access and is
// consumed before Studio or any of its resources are loaded. No code, API key,
// session credential, custom script or client URL is passed into the browser.
export async function browserDocument(ctx) {
  const ticket = ctx.request.headers.get('X-Grug-Job');
  if (!/^[a-f0-9]{64}$/.test(ticket || ''))
    stop(403, 'private_job', 'A live render reservation is required.');
  requireSetup(ctx);
  const row = await ctx.env.GRUG_AGENT_DB.prepare(
    'DELETE FROM agent_jobs WHERE ticket=? AND expires>? RETURNING owner,recipes'
  )
    .bind(await sha(ticket), now())
    .first();
  if (!row) stop(403, 'private_job', 'Render reservation missing or expired.');
  await active(ctx, { digest: row.owner });
  const nonce = id();
  const input = row.recipes.replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  const hashes = JSON.stringify({
    'catalog.json': shelf.catalog,
    'stock.json': shelf.stock,
  });
  // The browser must run exactly this deployment's studio.js. Its fingerprint comes from the file itself, so an edit to
  // the Studio's page never switches exports off.
  const runtime = btoa(
    (await sha(await trusted(ctx, '/asset-studio/studio.js', 6000000)))
      .match(/../g)
      .map((h) => String.fromCharCode(parseInt(h, 16)))
      .join('')
  );
  const html =
    '<!doctype html><html><head><meta charset="utf-8"><title>Studio export</title><link rel="icon" href="data:,"></head>' +
    '<body><div id="studio" hidden></div><script type="application/json" id="grug-input">' +
    input +
    '</script>' +
    '<script type="application/json" id="grug-release">' +
    hashes +
    '</script>' +
    '<script src="/asset-studio/studio.js" integrity="sha256-' +
    runtime +
    '"></script><script type="module" nonce="' +
    nonce +
    '">' +
    MODULE +
    '</script></body></html>';
  return new Response(html, {
    headers: {
      ...privateHeaders,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy':
        "default-src 'none'; script-src 'self' 'nonce-" +
        nonce +
        "' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; connect-src 'self' blob:; img-src 'self' blob: data:; font-src 'self' data:; frame-ancestors 'none'; form-action 'none'; base-uri 'none'",
    },
  });
}
const failures = {
  stale_catalog: 'The site has changed. Regenerate the search index before making new files.',
  too_complex:
    'The file or grid is too large for the connector. Use a lower density, fewer files or open the model in Studio.',
  studio_only: 'This recipe requires the full Studio exporter.',
  unsupported_combination:
    'The generator could not honor all of those choices together. Try fewer constraints.',
  timeout: 'The native generator timed out. Open Studio or try a smaller batch.',
};
export async function render(ctx, grant, recipes) {
  await budget(ctx, grant);
  const db = ctx.env.GRUG_AGENT_DB,
    token = id(),
    ticket = await sha(token);
  await db.batch([
    db.prepare('DELETE FROM agent_jobs WHERE expires<=?').bind(now()),
    db.prepare('DELETE FROM agent_models WHERE expires<=?').bind(now()),
    db.prepare('DELETE FROM agent_limits WHERE expires<=?').bind(now()),
    db
      .prepare('INSERT INTO agent_jobs (ticket,owner,recipes,expires) VALUES (?,?,?,?)')
      .bind(ticket, grant.digest, JSON.stringify(recipes), now() + 60),
  ]);
  // Distinct models run sequentially to bound peak memory. A batch may
  // spend longer rendering, still under 90 seconds including navigation.
  const multiple =
    new Set(recipes.map((r) => JSON.stringify([r.kind, r.seed, r.constraints || null]))).size > 1;
  const actionTimeout = multiple ? 78000 : 60000;
  try {
    const response = await fetch(
      'https://api.cloudflare.com/client/v4/accounts/' +
        ctx.env.GRUG_ACCOUNT_ID +
        '/browser-run/content?cacheTTL=0',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + ctx.env.GRUG_BROWSER_TOKEN,
        },
        redirect: 'manual',
        signal: AbortSignal.timeout(actionTimeout + 10000),
        body: JSON.stringify({
          url: SITE + BASE + '/bake#cart',
          setExtraHTTPHeaders: { 'X-Grug-Job': token },
          allowRequestPattern: ['^https://grugdigital[.]com/', '^(blob:|data:)'],
          gotoOptions: { waitUntil: 'domcontentloaded', timeout: 9000 },
          actionTimeout,
          waitForSelector: { selector: '#grug-ready', timeout: actionTimeout - 1000 },
        }),
      }
    );
    if (response.status === 429) stop(429, 'browser_busy', 'Browser capacity reached. Try again later.', 60);
    if (!response.ok)
      stop(503, 'browser_unavailable', 'The render service is unavailable. Please use Studio.');
    const envelope = JSON.parse(new TextDecoder().decode(await bounded(response, 3350000)));
    const match =
      envelope?.success === true &&
      typeof envelope.result === 'string' &&
      /<pre id="grug-ready">([a-zA-Z0-9+/=]+)<\/pre>/.exec(envelope.result);
    if (!match) stop(503, 'renderer_response', 'The browser did not return a completed model.');
    const reply = JSON.parse(new TextDecoder().decode(bytes64(match[1])));
    if (reply.failure) {
      const code = Object.hasOwn(failures, reply.failure) ? reply.failure : 'generation_failed';
      stop(
        422,
        code,
        failures[code] || 'This native recipe did not finish. Try a different seed or open Studio.'
      );
    }
    if (!Array.isArray(reply.files) || reply.files.length !== recipes.length)
      stop(502, 'incomplete_batch', 'The renderer did not finish every requested file.');
    await active(ctx, grant);
    for (const [i, file] of reply.files.entries()) {
      const m = file.meta,
        fmt = recipes[i].format;
      if (
        !m ||
        m.format !== fmt ||
        typeof m.title !== 'string' ||
        m.title.length > 160 ||
        !/^[a-zA-Z0-9_-]{1,140}\.(glb|rbxmx)$/.test(m.name) ||
        !m.name.endsWith('.' + fmt) ||
        !Number.isSafeInteger(m.bytes) ||
        m.bytes > 6000000 ||
        m.bytes < 20 ||
        !/^[a-f0-9]{64}$/.test(m.sha256) ||
        (fmt === 'rbxmx' ? !(m.parts > 0 && m.parts <= 6500 && m.staticPose) : !(m.triangles > 0)) ||
        typeof file.packed !== 'string' ||
        file.packed.length > 1300000 ||
        !file.packed.startsWith('H4sI')
      )
        stop(502, 'invalid_artifact', 'The native export could not be validated.');
    }
    return reply.files;
  } finally {
    await db.prepare('DELETE FROM agent_jobs WHERE ticket=?').bind(ticket).run();
  }
}
