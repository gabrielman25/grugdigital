// Connecting a license to an AI app with no token to copy: the apps' own sign-in standard (OAuth 2.1 as MCP uses it,
// modelcontextprotocol.io, "Authorization", 2025-11-25 and 2026-07-28). The app opens Grug's page, the buyer enters the
// current code from their key file there, and the app gets a pass. There is no account: no name, email or password.
//   Address for license owners   /api/asset-studio/v1/licensed   (the free address, /mcp, never asks anyone to sign in)
//   The page                     /agents/asset-studio/connect/
// A connection lasts 30 days, can be seen and ended in the browser that made it, and stops within the hour when the
// license table it was made with is replaced. Only scrambled copies of passes are kept.
import { BASE, SITE, SETUP, body, bounded, fields, invalid, stop, now, iso, id, sha, json, object, encoder, privateHeaders, Problem } from './common.js';
import { provisioned, requireSetup, mac, equal, code as license, stillLicensed, LIFE } from './access.js';

export const LICENSED = SITE + BASE + '/licensed';
const ISSUER = SITE + BASE + '/oauth';
const PAGE = SETUP + 'connect/';
const SCOPE = 'asset-studio:export';
const wellKnown = { resource: '/.well-known/oauth-protected-resource' + BASE + '/licensed', issuer: '/.well-known/oauth-authorization-server' + BASE + '/oauth' };
export const challenge = (bad) =>
  'Bearer ' + (bad ? 'error="invalid_token", ' : '') + 'resource_metadata="' + SITE + wellKnown.resource + '", scope="' + SCOPE + '"';

// What an app reads to find the sign-in page. Nothing is there until licenses are switched on for AIs.
export function discovery(ctx, path) {
  if (!provisioned(ctx)) return null;
  const doc =
    path === wellKnown.resource
      ? { resource: LICENSED, authorization_servers: [ISSUER], scopes_supported: [SCOPE], bearer_methods_supported: ['header'], resource_name: 'Grug Digital', resource_documentation: SETUP }
      : path === wellKnown.issuer
        ? {
            issuer: ISSUER,
            authorization_endpoint: PAGE,
            token_endpoint: ISSUER + '/token',
            registration_endpoint: ISSUER + '/register',
            revocation_endpoint: ISSUER + '/revoke',
            scopes_supported: [SCOPE],
            response_types_supported: ['code'],
            response_modes_supported: ['query'],
            grant_types_supported: ['authorization_code', 'refresh_token'],
            token_endpoint_auth_methods_supported: ['none'],
            revocation_endpoint_auth_methods_supported: ['none'],
            code_challenge_methods_supported: ['S256'],
            client_id_metadata_document_supported: true,
            authorization_response_iss_parameter_supported: true,
            service_documentation: SETUP,
          }
        : null;
  return doc && json(doc, 200, { 'Cache-Control': 'public, max-age=300', 'Cross-Origin-Resource-Policy': 'cross-origin' });
}

/* ---------- which app is asking ---------- */
// A pass only ever goes back to one of these, or to a program on the buyer's own computer. So a stranger can't make a
// look-alike link that sends somebody's pass to a site of their own. Add an app here once its own docs name its address.
const APPS = [
  ['Claude', /^https:\/\/claude\.(?:ai|com)\/api\/mcp\/auth_callback$/],
  ['ChatGPT', /^https:\/\/chatgpt\.com\/(?:connector\/oauth\/[A-Za-z0-9_-]{1,128}|connector_platform_oauth_redirect)$/],
  ['Cursor', /^(?:https:\/\/www\.cursor\.com\/agents\/mcp\/oauth\/callback|cursor:\/\/anysphere\.cursor-mcp\/oauth\/callback)$/],
  ['VS Code', /^https:\/\/(?:insiders\.)?vscode\.dev\/redirect$/],
];
const known = (uri) => APPS.find((a) => a[1].test(uri))?.[0];
const LOOP = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::(\d{1,5}))?(\/[\w\-./~%]{0,200})?$/;
const local = (uri) => {
  const m = typeof uri === 'string' && uri.length < 300 && LOOP.exec(uri);
  return m && !(Number(m[2]) > 65535) ? { host: m[1], path: m[3] || '/' } : null;
};
const usable = (uri) => typeof uri === 'string' && uri.length < 600 && !!(known(uri) || local(uri));
// The port of a program on the computer changes every time (RFC 8252); everything else has to be exactly the same.
function registered(list, uri) {
  const a = local(uri);
  return list.some((x) => {
    if (!a) return x === uri;
    const b = local(x);
    return !!b && a.host === b.host && a.path === b.path;
  });
}
const b64 = (s) => btoa(Array.from(encoder.encode(s), (c) => String.fromCharCode(c)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
const plain = (s) => (typeof s === 'string' ? s.replace(/[^\w .()-]/g, '').trim().slice(0, 40) : '');

// Older apps register first. Nothing is stored: the answer is their own registration, sealed with this site's secret.
async function register(ctx) {
  const q = await body(ctx.request, 8192);
  if (!object(q) || !Array.isArray(q.redirect_uris) || q.redirect_uris.length > 12) oauth('invalid_client_metadata', 'redirect_uris is required.');
  const uris = q.redirect_uris.filter(usable).slice(0, 5);
  if (!uris.length) oauth('invalid_redirect_uri', 'Use an address on this computer, or an app Grug Digital knows.');
  const name = plain(q.client_name),
    seal = b64(JSON.stringify({ r: uris, n: name }));
  return json(
    {
      client_id: 'grug1.' + seal + '.' + (await mac(ctx, 'client', seal)),
      client_id_issued_at: now(),
      ...(name ? { client_name: name } : {}),
      redirect_uris: uris,
      grant_types: ['authorization_code', 'refresh_token'],
      response_types: ['code'],
      token_endpoint_auth_method: 'none',
      scope: SCOPE,
    },
    201
  );
}
async function clientOf(ctx, cid) {
  const no = () => stop(400, 'unknown_app', 'This app could not be recognized. Start again in your app.');
  if (typeof cid !== 'string' || cid.length > 5000) no();
  const own = /^grug1\.([A-Za-z0-9_-]+)\.([a-f0-9]{64})$/.exec(cid);
  if (own) {
    if (!equal(await mac(ctx, 'client', own[1]), own[2])) no();
    const c = JSON.parse(un64(own[1]));
    return { name: c.n, uris: c.r, host: '' };
  }
  // Newer apps are an https address that holds their own description. It is read, never trusted for more than its list of return addresses.
  let u;
  try {
    u = new URL(cid);
  } catch {
    no();
  }
  const site = new URL(SITE).hostname;
  if (
    u.protocol !== 'https:' || u.href !== cid || cid.length > 400 || u.port || u.username || u.password || u.hash || u.search || u.pathname === '/' ||
    !/^(?=.{4,200}$)(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}$/.test(u.hostname) || /(?:^|\.)(?:local|internal|localhost|test|example|invalid|onion|arpa)$/.test(u.hostname) ||
    u.hostname === site || u.hostname.endsWith('.' + site)
  )
    no();
  let doc;
  try {
    const r = await fetch(cid, { headers: { Accept: 'application/json' }, redirect: 'manual', signal: AbortSignal.timeout(5000) });
    if (r.status !== 200 || !/^application\/(?:[\w.-]+\+)?json\b/i.test(r.headers.get('content-type') || '')) no();
    doc = JSON.parse(new TextDecoder().decode(await bounded(r, 10000)));
  } catch {
    no();
  }
  if (!object(doc) || doc.client_id !== cid || !Array.isArray(doc.redirect_uris)) no();
  return { name: plain(doc.client_name), uris: doc.redirect_uris.slice(0, 20), host: u.hostname };
}
const ASK = ['client_id', 'redirect_uri', 'response_type', 'code_challenge', 'code_challenge_method', 'state', 'scope', 'resource'];
const sameResource = (r) => r === undefined || r === '' || (typeof r === 'string' && r.replace(/\/$/, '').toLowerCase() === LICENSED.toLowerCase());
async function asked(ctx, q) {
  fields(q, ASK);
  if (ASK.some((k) => q[k] !== undefined && (typeof q[k] !== 'string' || q[k].length > 5000))) invalid();
  const c = await clientOf(ctx, q.client_id);
  if (!usable(q.redirect_uri) || !registered(c.uris, q.redirect_uri)) stop(400, 'unknown_app', 'This app could not be recognized. Start again in your app.');
  const here = local(q.redirect_uri);
  // A program on the computer can call itself anything, so its name is only repeated, never vouched for.
  const said = here && (/codex/i.test(c.name) ? 'Codex' : /claude code/i.test(c.name) ? 'Claude Code' : /cursor/i.test(c.name) ? 'Cursor' : /gemini/i.test(c.name) ? 'Gemini CLI' : c.name);
  const app = known(q.redirect_uri) || said || 'An app';
  const bad =
    q.response_type !== 'code' ? 'unsupported_response_type'
      : !/^[A-Za-z0-9_-]{43}$/.test(q.code_challenge || '') || q.code_challenge_method !== 'S256' ? 'invalid_request'
        : !sameResource(q.resource) ? 'invalid_target'
          : q.scope && !q.scope.split(' ').includes(SCOPE) ? 'invalid_scope'
            : null;
  return { app, local: !!here, host: here ? here.host : q.redirect_uri.startsWith('cursor:') ? 'Cursor' : new URL(q.redirect_uri).hostname, bad };
}
function back(q, values) {
  const u = new URL(q.redirect_uri);
  for (const [k, v] of Object.entries({ ...values, ...(q.state !== undefined ? { state: q.state } : {}), iss: ISSUER })) u.searchParams.set(k, v);
  return u.href;
}

/* ---------- the browser that made a connection ---------- */
// Its owner is whoever holds this cookie: a random number that page scripts can't read, sent only to this part of the API.
const COOKIE = '__Secure-grug-ai';
const held = (ctx) => new RegExp('(?:^|;\\s*)' + COOKIE + '=([a-f0-9]{64})(?:;|$)').exec(ctx.request.headers.get('Cookie') || '')?.[1];
export async function ownerOf(ctx) {
  const key = held(ctx);
  return key ? mac(ctx, 'owner', key) : null;
}
const end = (db, conn) => [
  db.prepare('DELETE FROM agent_connections WHERE id=?').bind(conn),
  db.prepare('DELETE FROM agent_access WHERE connection=?').bind(conn),
  db.prepare('DELETE FROM agent_links WHERE connection=?').bind(conn),
];
const tidy = (db) => ['agent_connections', 'agent_access', 'agent_links', 'agent_consents'].map((t) => db.prepare('DELETE FROM ' + t + ' WHERE expires<=?').bind(now()));

// The page's own calls. Same-origin is checked before they get here.
export async function page(ctx, action) {
  requireSetup(ctx);
  const db = ctx.env.GRUG_AGENT_DB,
    q = await body(ctx.request, 16384);
  if (action === 'connections') {
    fields(q, []);
    const owner = await ownerOf(ctx);
    if (!owner) return json({ connections: [] });
    const { results } = await db.prepare('SELECT id,app,made,expires FROM agent_connections WHERE owner=? AND expires>? ORDER BY made DESC LIMIT 50').bind(owner, now()).all();
    return json({ connections: results.map((r) => ({ id: r.id, app: r.app, made: iso(r.made), expiresAt: iso(r.expires) })) });
  }
  if (action === 'end') {
    fields(q, ['id']);
    const owner = await ownerOf(ctx);
    const row = owner && /^[a-f0-9]{64}$/.test(q.id) && (await db.prepare('SELECT id FROM agent_connections WHERE id=? AND owner=?').bind(q.id, owner).first());
    if (!row) stop(404, 'not_found', 'That connection has already ended.');
    await db.batch(end(db, row.id));
    return json({ ended: true });
  }
  if (action === 'check') {
    const { app, local, host, bad } = await asked(ctx, q);
    return json({ app, local, host, ...(bad ? { error: bad, to: back(q, { error: bad }) } : { no: back(q, { error: 'access_denied' }) }) });
  }
  fields(q, ['request', 'code']);
  const { app, bad } = await asked(ctx, q.request);
  if (bad) stop(400, 'unknown_app', 'Start again in your app.');
  const { hour, print } = await license(ctx, q.code);
  const key = held(ctx) || id(),
    code = id();
  await db.batch([
    ...tidy(db),
    db
      .prepare('INSERT INTO agent_consents (digest,client,redirect,challenge,owner,app,hour,print,connection,expires) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .bind(await mac(ctx, 'consent', code), await sha(q.request.client_id), q.request.redirect_uri, q.request.code_challenge, await mac(ctx, 'owner', key), app.slice(0, 40), hour, print, id(), now() + 120),
  ]);
  return json({ to: back(q.request, { code }) }, 200, {
    'Set-Cookie': COOKIE + '=' + key + '; Path=' + BASE + '/; Max-Age=' + (LIFE + 3600) + '; Secure; HttpOnly; SameSite=Lax',
  });
}

/* ---------- the app's own calls ---------- */
function oauth(error, note, status = 400) {
  throw Object.assign(new Problem(status, error, note), { oauth: true });
}
export const oauthFail = (e) =>
  json({ error: e.code, error_description: e.message }, e.status);
async function form(ctx) {
  if (ctx.request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/x-www-form-urlencoded') oauth('invalid_request', 'Send a form.');
  if (ctx.request.headers.has('Authorization')) oauth('invalid_client', 'This service uses public clients.', 401);
  const all = [...new URLSearchParams(new TextDecoder().decode(await bounded(ctx.request, 16384)))],
    q = Object.fromEntries(all);
  if (all.length !== Object.keys(q).length) oauth('invalid_request', 'Send each field once.');
  return q;
}
async function pass(ctx, conn, expires, before = [], db = ctx.env.GRUG_AGENT_DB) {
  // one hour in, and the app renews it by itself until the connection runs out
  const access = 'grugc_' + id(),
    until = Math.min(now() + 3600, expires);
  await db.batch([...before, db.prepare('INSERT INTO agent_access (digest,connection,expires) VALUES (?,?,?)').bind(await mac(ctx, 'access', access), conn, until)]);
  return { access_token: access, token_type: 'Bearer', expires_in: until - now(), scope: SCOPE };
}
const renewal = (conn) => 'grugr_' + conn + '_' + id();
async function token(ctx) {
  const q = await form(ctx),
    db = ctx.env.GRUG_AGENT_DB,
    no = (why = 'Connect again in your browser.') => oauth('invalid_grant', why);
  if (!sameResource(q.resource)) oauth('invalid_target', 'Use the address ' + LICENSED);
  if (!q.client_id) oauth('invalid_request', 'client_id is required.');
  const client = await sha(q.client_id);
  if (q.grant_type === 'authorization_code') {
    if (!/^[a-f0-9]{64}$/.test(q.code || '')) no();
    const digest = await mac(ctx, 'consent', q.code);
    const row = await db.prepare('UPDATE agent_consents SET used=1 WHERE digest=? AND used=0 AND expires>? RETURNING *').bind(digest, now()).first();
    if (!row) {
      // a code that comes back a second time was copied: what it made is ended too
      const again = await db.prepare('SELECT connection FROM agent_consents WHERE digest=? AND used=1').bind(digest).first();
      if (again) await db.batch(end(db, again.connection));
      no();
    }
    const verifier = q.code_verifier || '';
    if (row.client !== client || row.redirect !== q.redirect_uri || !/^[A-Za-z0-9\-._~]{43,128}$/.test(verifier)) no();
    const print = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(verifier)));
    if (!equal(btoa(String.fromCharCode(...print)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), row.challenge)) no();
    const expires = Math.min(row.hour * 3600, now()) + LIFE,
      refresh = renewal(row.connection);
    return json({
      ...(await pass(ctx, row.connection, expires, [
        db
          .prepare('INSERT INTO agent_connections (id,owner,app,client,hour,print,refresh,turned,made,expires) VALUES (?,?,?,?,?,?,?,?,?,?)')
          .bind(row.connection, row.owner, row.app, client, row.hour, row.print, await mac(ctx, 'refresh', refresh), now(), now(), expires),
      ])),
      refresh_token: refresh,
    });
  }
  if (q.grant_type !== 'refresh_token') oauth('unsupported_grant_type', 'Use authorization_code or refresh_token.');
  const conn = /^grugr_([a-f0-9]{64})_[a-f0-9]{64}$/.exec(q.refresh_token || '')?.[1];
  const row = conn && (await db.prepare('SELECT * FROM agent_connections WHERE id=? AND expires>?').bind(conn, now()).first());
  if (!row || row.client !== client) no();
  if (!(await stillLicensed(ctx, row))) {
    await db.batch(end(db, conn));
    no();
  }
  const old = await mac(ctx, 'refresh', q.refresh_token),
    next = renewal(conn),
    digest = await mac(ctx, 'refresh', next);
  // Each renewal works once. The one before it still works for a minute, for an app whose connection dropped on the way.
  const turned =
    (await db.prepare('UPDATE agent_connections SET refresh=?,before=refresh,turned=? WHERE id=? AND refresh=? RETURNING id').bind(digest, now(), conn, old).first()) ||
    (await db.prepare('UPDATE agent_connections SET refresh=?,before=refresh,turned=? WHERE id=? AND before=? AND turned>? RETURNING id').bind(digest, now(), conn, old, now() - 60).first());
  if (!turned) {
    // an old renewal coming back means somebody copied it: end the connection, whoever has it
    await db.batch(end(db, conn));
    no();
  }
  return json({ ...(await pass(ctx, conn, row.expires, tidy(db))), refresh_token: next });
}
async function revoke(ctx) {
  const q = await form(ctx),
    db = ctx.env.GRUG_AGENT_DB;
  const conn = /^grugr_/.test(q.token || '')
    ? (await db.prepare('SELECT id FROM agent_connections WHERE refresh=?1 OR before=?1').bind(await mac(ctx, 'refresh', q.token)).first())?.id
    : (await db.prepare('SELECT connection FROM agent_access WHERE digest=?').bind(await mac(ctx, 'access', q.token || '')).first())?.connection;
  if (conn) await db.batch(end(db, conn));
  return new Response(null, { status: 200, headers: privateHeaders });
}
export async function client(ctx, action) {
  requireSetup(ctx);
  if (action === 'register') return register(ctx);
  if (action === 'token') return token(ctx);
  return revoke(ctx);
}
