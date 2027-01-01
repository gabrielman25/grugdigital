/* node src/grug-code/test.mjs: the formula against the game's, every edge of a code's life, the wheel, and the server's answers */
import assert from 'node:assert/strict';
import { TEST_KEY, WINDOW, check, codeFor, slice, windowOf } from './formula.js';
import S from '../../static/grug-code/settings.js';
import { onRequest } from '../../functions/api/grug-code.js';
// the same values the Roblox game is checked against (key: grug-test-key)
const SAME = { 249828: '8363', 249829: '3159', 249830: '8174', 249831: '2159', 249832: '9990', 249833: '7137', 249834: '8308', 249835: '1660', 249836: '2271', 249837: '6785', 249838: '0322', 249839: '8534' };
for (const [w, c] of Object.entries(SAME)) assert.equal(await codeFor(TEST_KEY, +w), c);
// a code's life: not before its window, all through it, all through the next one, not after
const w = 249829, t = w * WINDOW * 1000, H = 3600e3, code = SAME[w];
for (const [ms, ok] of [[-1, false], [0, true], [2 * H - 1, true], [2 * H, true], [4 * H - 1, true], [4 * H, false]]) assert.equal(await check(TEST_KEY, code, t + ms), ok, `${ms} ms after it starts`);
assert.equal(windowOf(t - 1), w - 1);
for (const bad of ['', '315', '31590', 'abcd', ' 3159', '0000']) assert.equal(await check(TEST_KEY, bad, t), false);
assert.equal(await check('another key', code, t), false);
// the wheel: every prize is more than a skin costs, twelve twelfths, and it stops as often as its sizes say
assert.ok(S.WHEEL.every(s => s.prize > S.COST)); assert.equal(S.WHEEL.reduce((a, s) => a + s.size, 0), 12);
const N = 120000, got = S.WHEEL.map(() => 0); for (let i = 0; i < N; i++) got[slice(S.WHEEL)]++;
S.WHEEL.forEach((s, i) => assert.ok(Math.abs(got[i] / N - s.size / 12) < .008, `${s.prize}: ${got[i] / N}`));
assert.equal(slice(S.WHEEL, () => 0), 0); assert.equal(slice(S.WHEEL, () => 1 - 1e-12), S.WHEEL.length - 1);
// the server
const ask = async (host, body, ip = '1.1.1.1', env = {}) => (await onRequest({ env, request: new Request(`https://${host}/api/grug-code`, body === undefined ? { headers: { 'cf-connecting-ip': ip } } : { method: 'POST', headers: { 'cf-connecting-ip': ip }, body: JSON.stringify(body) }) }));
const T = 'x.grugdigital.pages.dev', L = 'grugdigital.com', now = await codeFor(TEST_KEY, windowOf(Date.now())), wrong = '0123456789'.split('').map(d => d + now.slice(1)).find(c => c !== now);
const ok = await (await ask(T, { code: now })).json(); assert.ok(ok.ok && S.WHEEL[ok.slice] && /^\d{4}-\d\d-\d\d$/.test(ok.day));
assert.equal((await (await ask(T)).json()).code, now);
assert.equal((await ask(L)).status, 404); assert.equal((await (await ask(L, { code: now })).json()).why, 'off');   // the real site: no key, no codes, nothing told
const env = { GRUG_CODE_KEY: 'a real one' }; assert.equal((await ask(T, undefined, '1.1.1.1', env)).status, 404);   // with a real key even a test link tells nothing
assert.equal((await (await ask(L, { code: await codeFor(env.GRUG_CODE_KEY, windowOf(Date.now())) }, '1.1.1.1', env)).json()).ok, true);
for (let i = 0; i < S.TRIES; i++) assert.equal((await (await ask(T, { code: wrong }, '2.2.2.2')).json()).why, 'wrong');
assert.equal((await (await ask(T, { code: now }, '2.2.2.2')).json()).why, 'slow'); assert.equal((await (await ask(T, { code: now }, '3.3.3.3')).json()).ok, true);
console.log('all good:', got.map((n, i) => `${S.WHEEL[i].prize} ${(n / N * 100).toFixed(1)}%`).join(', '));
