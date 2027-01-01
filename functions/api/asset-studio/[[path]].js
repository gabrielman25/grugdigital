import { BASE, body, fields, json, fail, stop, invalid } from '../../../src/asset-agent/common.js';
import { authenticate, redeem, requireSetup, revoke, throttle } from '../../../src/asset-agent/access.js';
import { file } from '../../../src/asset-agent/files.js';
import { browserDocument } from '../../../src/asset-agent/browser.js';
import { methods, protocol, execute } from '../../../src/asset-agent/protocol.js';
import { page, client, challenge, oauthFail } from '../../../src/asset-agent/connect.js';

// Chrome 158 sends no Origin with a page's own POST, only Sec-Fetch-Site, which a page can't set or change.
function ownPage(headers, origin, here) {
  const site = headers.get('Sec-Fetch-Site');
  if (
    headers.has('Authorization') ||
    (site !== null && site !== 'same-origin') ||
    (origin !== here && !(origin === null && site === 'same-origin'))
  )
    stop(403, 'browser_required', 'Enter your current code on the Grug website.');
}
export async function onRequest(ctx) {
  const lane = new URL(ctx.request.url).pathname.slice(BASE.length + 1);
  try {
    const { request } = ctx,
      url = new URL(request.url),
      headers = request.headers;
    const origin = headers.get('Origin');
    if (origin !== null && origin !== url.origin)
      stop(403, 'bad_origin', 'Use a same-origin page or your MCP client.');
    if (!url.pathname.startsWith(BASE + '/')) stop(404, 'not_found', 'Unknown Asset Studio API version.');
    const path = url.pathname.slice(BASE.length + 1);
    // An app that is not signed in hears where to sign in, whatever it asks first.
    if (path === 'licensed' && request.method !== 'POST' && !headers.has('Authorization')) {
      requireSetup(ctx);
      stop(401, 'sign_in', 'Connect your license in your browser.');
    }
    const isFile = path.startsWith('files/');
    if (!isFile && url.search) invalid('Provide parameters in a JSON object, never in the URL.');
    const expected = isFile || path === 'status' || path === 'bake' ? 'GET' : 'POST';
    if (request.method !== expected)
      return json({ error: { code: 'method_not_allowed', message: 'Use ' + expected + '.' } }, 405, {
        Allow: expected,
      });
    await throttle(ctx);
    if (path === 'bake') return await browserDocument(ctx);
    if (path === 'redeem') {
      ownPage(headers, origin, url.origin);
      return json(await redeem(ctx, await body(request, 512)));
    }
    const own = /^connect\/(check|approve|connections|end)$/.exec(path);
    if (own) {
      ownPage(headers, origin, url.origin);
      return await page(ctx, own[1]);
    }
    const oauth = /^oauth\/(register|token|revoke)$/.exec(path);
    if (oauth) return await client(ctx, oauth[1]);
    if (path === 'licensed') {
      requireSetup(ctx);
      const grant = await authenticate(ctx, true);
      if (!grant) stop(401, 'sign_in', 'Connect your license in your browser.');
      return await protocol(ctx, grant);
    }
    const grant = await authenticate(ctx);
    if (path === 'mcp') return await protocol(ctx, grant);
    if (isFile) return await file(ctx, grant, path, url);
    if (path === 'revoke') {
      fields(await body(request, 512), []);
      return json(await revoke(ctx, grant));
    }
    if (!methods.includes(path)) stop(404, 'not_found', 'Unknown operation.');
    const args = expected === 'GET' ? {} : await body(request);
    return json(await execute(ctx, grant, path, args));
  } catch (e) {
    if (e.oauth) return oauthFail(e);
    const out = fail(e);
    if (lane === 'licensed' && out.status === 401) out.headers.set('WWW-Authenticate', challenge(e.code !== 'sign_in'));
    return out;
  }
}
