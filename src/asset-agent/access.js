import {
  SETUP,
  CREDIT,
  SITE,
  stop,
  invalid,
  fields,
  encoder,
  now,
  iso,
  id,
  sha,
  hex,
  trusted,
} from './common.js';

const hour = 3600;
export const provisioned = ({ env: e }) =>
  Boolean(
    e.GRUG_AGENT_DB && typeof e.GRUG_AGENT_SECRET === 'string' && e.GRUG_AGENT_SECRET.trim().length >= 32
  );
export const rendering = (ctx) =>
  provisioned(ctx) &&
  /^[0-9a-f]{32}$/i.test(ctx.env.GRUG_ACCOUNT_ID || '') &&
  !!ctx.env.GRUG_BROWSER_TOKEN?.trim();
export function requireSetup(ctx) {
  if (!provisioned(ctx))
    stop(503, 'license_setup', 'Commercial agent access is not configured. Free samples still work.');
}
export function requireGrant(grant, ctx) {
  // Where licenses are not switched on, a token can't be had. Send the user to the Studio, which checks their license.
  if (!grant && ctx && !provisioned(ctx))
    stop(
      403,
      'studio_download',
      'Agents can save only the free samples here (search with access "sample"). Give the user this model\'s preview link from search or inspect, or a newDesign link from inspect. They open it, change it and download it in the Studio.'
    );
  if (!grant)
    stop(401, 'license_required', 'Connect a commercial license in your browser. Never send a code in chat.');
  return grant;
}
function expired() {
  stop(401, 'invalid_token', 'Agent token missing, expired or revoked. Reconnect in your browser.');
}
export async function mac(ctx, purpose, value) {
  requireSetup(ctx);
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(ctx.env.GRUG_AGENT_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return hex(await crypto.subtle.sign('HMAC', key, encoder.encode(purpose + '\n' + value)));
}
export function equal(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
// Only digests are stored. An already minted link cannot keep a revoked grant alive.
export async function active(ctx, grant) {
  if (!grant) return null;
  requireSetup(ctx);
  const row = await ctx.env.GRUG_AGENT_DB.prepare(
    'SELECT expires FROM agent_grants WHERE digest=? AND expires>?'
  )
    .bind(grant.digest, now())
    .first();
  if (!row || !Number.isSafeInteger(row.expires)) expired();
  return { digest: grant.digest, expires: row.expires };
}
export async function authenticate(ctx) {
  const header = ctx.request.headers.get('authorization');
  if (header === null) return null;
  const m = /^Bearer (gruga_[a-f0-9]{64})$/i.exec(header);
  if (!m) expired();
  return active(ctx, { digest: await mac(ctx, 'session', m[1]) });
}
export function status(ctx, grant) {
  return {
    tier: grant ? 'commercial' : 'free',
    connected: !!grant,
    ...(grant ? { expiresAt: iso(grant.expires), credit: CREDIT } : {}),
    redemptionAvailable: provisioned(ctx),
    renderingConfigured: rendering(ctx),
    setup: SETUP + '#license',
    store: SITE + '/asset-studio/#cart',
    terms: SITE + '/asset-studio/' + (grant ? 'zip-readme.md' : 'free-readme.md'),
    next: grant
      ? 'Search, inspect and download. Include the required credit.'
      : provisioned(ctx)
        ? 'Use free samples for non-commercial projects. Connect a license in your browser for commercial use and full exports. Never share your code with an agent.'
        : 'Save the free samples for non-commercial projects. For any other model, give the user its preview link. They download it in the Studio, where a license works. Licenses are not available to agents yet.',
  };
}

// Limit each isolate's traffic without keeping visitor information in a database.
// The expensive render budget and code attempts also have atomic global ceilings in D1.
const counts = new Map();
let prefix;
export async function throttle(ctx) {
  const lane = ctx.request.url.split('?')[0].endsWith('/redeem') ? 'unlock' : 'api';
  const source = ctx.request.headers.get('CF-Connecting-IP') || 'no-ip';
  prefix ||= id();
  const key = lane + ':' + (await sha(prefix + source)).slice(0, 24),
    stamp = now(),
    old = counts.get(key);
  if (!old || old.end <= stamp) {
    if (counts.size >= 1024) {
      for (const [k, v] of counts) if (v.end <= stamp) counts.delete(k);
      if (counts.size >= 1024) stop(429, 'rate_limit', 'Please try again shortly.', 60);
    }
    counts.set(key, { n: 1, end: stamp + 60 });
  } else if (++old.n > (lane === 'unlock' ? 6 : 120))
    stop(429, 'rate_limit', 'Please try again shortly.', old.end - stamp);
}
async function reserve(ctx, key, span, limit, message) {
  const stamp = now(),
    index = Math.floor(stamp / span),
    end = (index + 1) * span;
  const row = await ctx.env.GRUG_AGENT_DB.prepare(
    'INSERT INTO agent_limits (bucket, uses, expires) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET uses=uses+1 WHERE uses < ? RETURNING uses'
  )
    .bind(key + ':' + index, end, limit)
    .first();
  if (!row) stop(429, 'rate_limit', message, end - stamp);
}
export async function budget(ctx, grant) {
  await active(ctx, requireGrant(grant));
  if (!rendering(ctx))
    stop(
      503,
      'render_setup',
      'Live generation needs the Cloudflare browser configuration. Try a sample or open Asset Studio.'
    );
  await reserve(ctx, 'burst', 12, 1, 'Rendering is busy. Wait before requesting another uncached model.');
  // Six isolated jobs of at most 88 seconds. No background loops or retries.
  await reserve(
    ctx,
    'render',
    86400,
    6,
    'The daily experimental render budget has been used. Cached files and samples still work.'
  );
}
async function freshHour(ctx, typed) {
  // The same published verifier as static/pack-shack/codes.js. Server time only.
  // Read the current site's fingerprint table through ASSETS, never as executable code.
  let value = typed.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (value.length === 16 && value.startsWith('GRUG')) value = value.slice(4);
  if (!/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{12}$/.test(value)) return 0;
  const source = new TextDecoder().decode(await trusted(ctx, '/static/pack-shack/license-table.js', 400000));
  const m = /\bvar\s+LICENSE\s*=\s*\{\s*first:\s*(\d+),\s*table:\s*"([A-Za-z0-9+/=]+)"\s*\}\s*;?\s*$/.exec(
    source
  );
  if (!m) stop(503, 'verifier_unavailable', 'Unable to verify a new code right now.');
  const table = atob(m[2]),
    first = Number(m[1]),
    current = Math.floor(now() / hour);
  if (
    table.length % 8 ||
    !Number.isSafeInteger(first) ||
    current < first - 1 ||
    current > first + table.length / 8
  )
    stop(503, 'verifier_unavailable', 'The license table needs an update.');
  const digest = (await sha('pack-shack-print:' + value)).slice(0, 16);
  let match = 0;
  for (const h of [current, current - 1, current + 1]) {
    const pos = (h - first) * 8;
    if (pos < 0 || pos + 8 > table.length) continue;
    const entry = Array.from(table.slice(pos, pos + 8), (v) =>
      v.charCodeAt(0).toString(16).padStart(2, '0')
    ).join('');
    if (equal(digest, entry) && !match) match = h;
  }
  return match;
}
export async function redeem(ctx, input) {
  requireSetup(ctx);
  fields(input, ['code']);
  if (typeof input.code !== 'string' || input.code.length > 64)
    invalid('Enter only the current hourly code.');
  await reserve(ctx, 'attempts', 60, 90, 'Too many code requests. Try again shortly.');
  const h = await freshHour(ctx, input.code);
  if (!h) stop(403, 'code_rejected', 'Use the current code from your commercial key file.');
  const token = 'gruga_' + id(),
    digest = await mac(ctx, 'session', token);
  const expires = Math.min((h + 720) * hour, now() + 720 * hour);
  const db = ctx.env.GRUG_AGENT_DB;
  await db.batch([
    db.prepare('DELETE FROM agent_grants WHERE expires<=?').bind(now()),
    db.prepare('DELETE FROM agent_limits WHERE expires<=?').bind(now()),
    db.prepare('DELETE FROM agent_models WHERE expires<=?').bind(now()),
    db.prepare('INSERT INTO agent_grants (digest,expires) VALUES (?,?)').bind(digest, expires),
  ]);
  return { token, expiresAt: iso(expires), scope: 'asset-studio:export' };
}
export async function revoke(ctx, grant) {
  requireGrant(grant);
  await ctx.env.GRUG_AGENT_DB.prepare('DELETE FROM agent_grants WHERE digest=?').bind(grant.digest).run();
  return { revoked: true };
}
