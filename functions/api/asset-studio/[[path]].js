import { BASE, body, json, fail, stop, invalid, throttle } from '../../../src/asset-agent/common.js';
import { file } from '../../../src/asset-agent/files.js';
import { methods, protocol, execute } from '../../../src/asset-agent/protocol.js';

export async function onRequest(ctx) {
  try {
    const { request } = ctx,
      url = new URL(request.url),
      origin = request.headers.get('Origin');
    if (origin !== null && origin !== url.origin)
      stop(403, 'bad_origin', 'Use a same-origin page or your MCP client.');
    if (!url.pathname.startsWith(BASE + '/')) stop(404, 'not_found', 'Unknown Asset Studio API version.');
    const path = url.pathname.slice(BASE.length + 1);
    if (url.search) invalid('Provide parameters in a JSON object, never in the URL.');
    const isFile = path.startsWith('files/'),
      expected = isFile ? ['GET', 'HEAD'] : ['POST'];
    if (!expected.includes(request.method))
      return json({ error: { code: 'method_not_allowed', message: 'Use ' + expected[0] + '.' } }, 405, { Allow: expected.join(', ') });
    await throttle(ctx);
    if (isFile) return await file(ctx, path);
    if (path === 'mcp') return await protocol(ctx);
    if (!methods.includes(path)) stop(404, 'not_found', 'Unknown operation.');
    return json(execute(path, await body(request)));
  } catch (e) {
    return fail(e);
  }
}
