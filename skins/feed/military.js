// Military tops: approved designs, colours come from the approved camouflage sets only.
import { FOLDS, applyLimb, applyBody } from './folds.js'; import { camo } from '../experimental/heads/patterns.js'; import { hash } from '../experimental/heads/core.js';
import * as K from './kit.js'; const { both, all, bareArms, sleeves, plainHem, ribHem, collar, belt, chestPockets, furCollar, zip } = K; const two = (S, a, b) => S === 1 ? a : b; const FOX = ['X..X', 'XXXX', '.XX.'];
const torso = (s, m) => K.torso(s, { pat: 'plain' }, m);
export function infantry(s, o = {}) {
  const S = s.S, b = torso(s, 'olive'); bareArms(s);
  both(side => { const a = s.limb('arm', side), n = S === 1 ? 9 : 18; camo(a.real, S, 3 + (side === 'L') * 4, 0, n); a.T.fill('camoA'); camo(a.T, S, 11, 0, 99);
    applyLimb(a, FOLDS[S].sleeveFlat, 0, n);
    for (const f of 'OFIB') { a[f].shade(0, n - 1, 4 * S, 1, -1); a[f].rect(0, n, 4 * S, 12 * S - n, 'glove'); a[f].rect(0, n, 4 * S, 1, 'glove', S === 1 ? 0 : 1); if (S === 2) { a[f].rect(0, n + 1, 4 * S, 1, 'glove', -1); a[f].shade(0, 23, 8, 1, -1); } }
    a.D.fill('glove', -1); a.I.shade(0, n, S, 3 * S, -1);
    s.lift('arm' + side, (f, x, y) => 'OFIB'.includes(f) && y === n);
    if (S === 1) side === 'L' ? a.O.art(1, 3, ['OO', 'KK'], { O: 'badge', K: 'dark' }) : a.O.art(1, 3, ['CC', 'TT'], { C: 'cream', T: 'tan2' });
    else if (side === 'L') a.O.rect(1, 5, 6, 7, 'tan2', 0).rect(2, 6, 4, 5, 'dark', -1).art(2, 7, FOX, { X: 'badge' });
    else a.O.rect(1, 5, 6, 7, 'tan2', 0).art(2, 6, ['.XX.', 'X..X', '....', '.XX.', 'X..X'], { X: ['cream', 1] });
  });
  if (S === 1) {
    b.F.art(0, 0, ['.TGGGGT.', '.TOGGOT.', '.TOOOOT.', 'TTTTTTTT', 'TTCTTTRT', 'TTTTTTRT', 'KKTKKTKK', 'TTtTTtTT', 'TTtTTtTT', 'bbbbbbbb', 'BBBYYBBB', 'cccccccc'], { T: 'tan', G: ['green', 0], O: ['olive', 0], C: ['cream', 0], R: ['dark', 0], K: ['dark', 1], t: ['tan', -3], b: ['tan', -2], B: 'glove', Y: ['dark', 0], c: 'camoA' });
    b.F.shade(1, 0, 1, 3, 1).shade(1, 3, 5, 1, 1).shade(0, 7, 2, 1, 1).shade(3, 7, 2, 1, 1).shade(6, 7, 2, 1, 1).shade(0, 8, 2, 1, -1).shade(3, 8, 2, 1, -1).shade(6, 8, 2, 1, -1);
    b.B.art(0, 0, ['.TOOOOT.', '.TOOOOT.', '.TTTTTT.', 'TTTTTTTT', 'TTKKKKTT', 'TTKCCKTT', 'TTTTTTTT', 'TttttttT', 'TTTTTTTT', 'TttttttT', 'BBBBBBBB', 'cccccccc'], { T: 'tan', O: ['olive', -1], K: ['glove', -1], C: 'cream', t: ['tan', -2], B: 'glove', c: 'camoA' }); b.B.shade(1, 3, 6, 1, 1);
    for (const p of [b.R, b.L]) p.art(0, 6, ['TTTT', 'TTTT', 'TTTT', 'bbbb', 'BBBB', 'cccc'], { T: 'tan', b: ['tan', -2], B: 'glove', c: 'camoA' }), p.shade(0, 6, 4, 1, 1).shade(0, 5, 4, 1, -1);
    camo(b.ring, S, 5, 11, 12);
    s.lift('body', (f, x, y) => 'FB'.includes(f) && (y >= 3 && y < 9 || y < 3 && (x === 1 || x === 6)) || 'RL'.includes(f) && y > 5 && y < 9);
  } else {
    const key = { T: 'tan', '+': ['tan', 1], t: ['tan', -2], d: ['tan', -1], O: ['olive', 0], o: ['olive', -2], G: ['green', 0], g: ['green', -2], K: ['dark', 0], k: ['dark', 2], C: 'cream', c: ['glove', -2], B: 'glove', b: ['glove', -2], '#': ['glove', 1], Y: ['dark', 1] };
    b.F.art(0, 0, [
      '..+TtGGGGGGt+T..',
      '..+TtgGGGGgt+T..',
      '..+TtOggggOt+T..',
      '..+TtOOOOOOt+TK.',
      '..+TtOOOOOOt+TK.',
      '..+TtttttttttTK.',
      '.++++++++++++KKK',
      '+TTTTccccccTTKkK',
      'TTTTTcCCCCcTTKkK',
      'TTTTTccccccTTKKK',
      'T+++TTTTTTTTTKKK',
      'TTTTtTTTTTTTTtttt'.slice(0, 16),
      '.KK..KK..KK..KK.'.replace(/\./g, 't'),
      'tKkttKkttKkttKkt',
      '+TTt+TTt+TTt+TTt',
      '+TTt+TTt+TTt+TTt',
      '+Tdt+Tdt+Tdt+Tdt',
      'Tddtddt'.length === 7 ? 'TddtTddtTddtTddt' : '',
      'tttttttttttttttt',
      'tdtdtdtdtdtdtdtd',
      '######YYYY######',
      'BBBBBBYkkYBBBBBB',
      'bbbbbbYYYYbbbbbb',
      '................'], key);
    b.B.art(0, 0, [
      '..+TtOOOOOOt+T..',
      '..+TtOOOOOOt+T..',
      '..+TtOOOOOOt+T..',
      '..+TttttttttTT..',
      '.++++++ttt+++++.'.replace('ttt', '+++'),
      '+TTTTTTTTTTTTTTT',
      'TTTccccccccccTTT',
      'TTTcCcCcCCCCcTTT'.replace('cCcCcCCCCc', 'cCcCcCCCcc'),
      'TTTcCCCcCcCccTTT',
      'TTTcccCcCCCccTTT',
      'TTTccccccccccTTT',
      'TTTTTTTTTTTTTTTd',
      'T++t++t++t++t++T'.slice(0, 16),
      'Tdttdttdttdttdtd',
      'TTTTTTTTTTTTTTTd',
      'T++t++t++t++t++T',
      'Tdttdttdttdttdtd',
      'TTTTTTTTTTTTTTTd',
      'tttttttttttttttt',
      'dddddddddddddddd',
      '################',
      'BBBBBBBBBBBBBBBB',
      'bbbbbbbbbbbbbbbb',
      '................'], key);
    for (const p of [b.R, b.L]) p.art(0, 12, ['++++++++', 'TTTTTTTT', 'tttttttt', '++++++++', 'TTTTTTTT', 'dddddddd', 'tttttttt', 'dddddddd', '########', 'BBBBBBBB', 'bbbbbbbb', '........'], key), p.shade(0, 11, 8, 1, -1);
    camo(b.ring, S, 5, 23, 24);
    s.lift('body', (f, x, y) => 'FB'.includes(f) && (y >= 6 && y < 18 || y < 6 && (x > 1 && x < 4 || x > 11 && x < 14) || y > 19 && y < 23) || f === 'F' && y > 2 && y < 6 && x === 14 || 'RL'.includes(f) && (y > 11 && y < 18 || y > 19 && y < 23));
  }
}
function camoShirt(s, seed = 3) { const S = s.S, b = s.box('body'); for (const f of 'RFLBTD') b[f].fill('camoA'); camo(b.ring, S, 5 + seed, 0, 12 * S); applyBody(b, FOLDS[S].torsoSoft, 0, 12 * S); b.D.fill('camoD', -1); bareArms(s); both(q => { const a = s.limb('arm', q), n = 10 * S; all(a, p => p.rect(0, 0, 4 * S, n, 'camoA')); a.T.fill('camoA', 1); camo(a.real, S, 3 + seed + (q === 'L') * 4, 0, n); camo(a.T, S, 11, 0, 99); applyLimb(a, FOLDS[S].sleevePuffy, 0, n); all(a, p => p.shade(0, n, 4 * S, 1, -1)); }); return b; }
const armPatch = s => { const S = s.S, a = s.limb('arm', 'L'); s.with('stick', () => { if (S === 1) a.O.art(1, 3, ['OO', 'KK'], { O: 'badge', K: 'dark' }); else a.O.rect(1, 5, 6, 7, 'tan2', 0).rect(2, 6, 4, 5, 'dark', -1).art(2, 7, FOX, { X: 'badge' }); }); };
export const MILITARY = {
  infantry: { name: 'Infantry vest', set: 'military', camo: 1, gloves: 1, draw: infantry },
  field: { name: 'Field jacket', set: 'military', camo: 1, draw(s, o) { const S = s.S, b = camoShirt(s, o.seed % 5); for (let y = 0; y < 12 * S; y++) b.F.set(4 * S - (S - 1), y, 'camoD', y % 2 ? 0 : -1); for (const q of [0, 1]) if (S === 1) { const x = q ? 5 : 1; b.F.rect(x, 3, 2, 1, 'camoB', 1).rect(x, 4, 2, 1, 'camoD', 0); } else { const x = q ? 10 : 2; b.F.rect(x, 7, 4, 5, 'camoB', (X, y) => y < 9 ? 1 : 0).rect(x, 9, 4, 1, 'camoD', -1).set(x + 1, 8, 'dark', 1).rect(x, 12, 4, 1, 'camoD', -1); } collar(s, b, 'camoC', 'olive'); belt(s, 'tan', { buckle: 'dark' }); armPatch(s); } },
  parka: { name: 'Fur parka', set: 'military', camo: 1, gloves: 1, draw(s, o) { const S = s.S, b = camoShirt(s, o.seed % 5); both(q => { const a = s.limb('arm', q); for (let x = 0; x < a.ring.w; x++) for (let y = two(S, 8, 17); y < two(S, 9, 20); y++) a.ring.set(x, y, 'fur', hash(x, y, 5) > .6 ? 1 : -1); s.lift('arm' + q, (f, x, y) => 'OFIB'.includes(f) && y >= two(S, 8, 17) && y < two(S, 9, 20)); }); for (let y = 0; y < 12 * S; y++) b.F.set(4 * S - (S - 1), y, 'dark', y % 2 ? 1 : 0); for (const q of [0, 1]) if (S === 1) b.F.rect(q ? 5 : 1, 6, 2, 1, 'camoB', 1).rect(q ? 5 : 1, 7, 2, 1, 'camoD', 0); else b.F.rect(q ? 10 : 2, 13, 4, 5, 'camoB', (X, y) => y < 15 ? 1 : 0).rect(q ? 10 : 2, 15, 4, 1, 'camoD', -1); furCollar(s, b, 'fur'); belt(s, 'strapm', { y: two(S, 9, 19), h: two(S, 1, 2), buckle: 'dark' }); K.glove2(s, 'glove'); armPatch(s); } },
  officer: { name: 'Officer coat', set: 'military', uniform: 1, draw(s, o) { const S = s.S; bareArms(s); const b = torso(s, 'body'), to = sleeves(s, { ...o, pat: 'plain', sleeve: 0 }, { len: 10, fold: 'sleeveFlat', cuff: null }); both(q => { const a = s.limb('arm', q); a.ring.rect(0, two(S, 8, 16), a.ring.w, 1, 'gold', 0); if (S === 2) a.ring.rect(0, 18, a.ring.w, 1, 'gold', 0); else a.ring.shade(0, 9, a.ring.w, 1, -1); all(a, p => p.shade(0, to, 4 * S, 1, 0)); });
    if (S === 1) { b.F.art(0, 0, ['.LWttWL.', '.LLttLL.', '..LttL..', '...Ll...'], { L: ['body', 1], l: ['body', -1], W: 'tee', t: 'tie' }); for (let y = 4; y < 12; y++) b.F.set(4, y, 'body', -2); b.F.set(3, 5, 'gold', 0).set(3, 7, 'gold', 0).set(5, 3, 'kO', 0).set(6, 3, 'kY', 0).set(1, 4, 'body', -2).set(2, 4, 'body', -2); } else { b.F.art(2, 0, ['LLWWttttWWLL', 'LLLWWttWWLLL', 'LLLWWttWWLLL', '-LLLWttWLLL-', '.LLLWttWLLL.', '.-LLLttLLL-.', '..-LLttLL-..', '....-LL-....'], { L: ['body', 1], '-': ['body', -2], W: 'tee', t: 'tie' }); for (let y = 8; y < 24; y++) b.F.set(8, y, 'body', -2).set(7, y, 'body', 1); for (const y of [9, 12, 15]) b.F.set(6, y, 'gold', 1).set(6, y + 1, 'gold', -2); b.F.art(10, 8, ['OYBO', 'RBYR'], { O: 'kO', Y: 'kY', B: 'kB', R: 'kR' }).set(10, 10, 'gold', 1).set(12, 10, 'gold', 1); b.F.rect(2, 9, 3, 1, 'body', 1).rect(2, 10, 3, 1, 'body', -2); }
    b.T.rect(0, S, S, 2 * S, 'gold', 0).rect(7 * S, S, S, 2 * S, 'gold', 0); s.with('stick', () => { for (let i = 0; i < 8 * S; i++) for (let k = 0; k < S; k++) { const y = i + k; if (y < two(S, 8, 17)) { b.F.set(i, y, 'leather', k ? -1 : 0); b.B.set(8 * S - 1 - i, y, 'leather', k ? -1 : 0); } } }); belt(s, 'leather', { y: two(S, 8, 17) }); plainHem(s, b); } },
  flight: { name: 'Flight suit', set: 'military', suit: 1, uniform: 1, draw(s, o) { const S = s.S; bareArms(s); const b = torso(s, 'body'), to = sleeves(s, { ...o, pat: 'plain', sleeve: 0 }, { len: 10, cuff: 'body', cuffH: two(S, 1, 2) }); zip(s, b, two(S, 1, 2)); K.stand(s, b, 'body'); s.with('over', () => { if (S === 1) { b.F.art(0, 0, ['.X....X.', '.X....X.', '.XXMMXX.', '.X....X.', '.X....X.', '.XXMMXX.', '.X....X.', '.X....X.'], { X: 'strapm', M: ['metal', 1] }); b.B.art(0, 0, ['.X....X.', '..X..X..', '...XX...', '...XX...', '..X..X..', '.X....X.'], { X: 'strapm' }); } else { for (const x of [2, 12]) b.F.rect(x, 0, 2, 17, 'strapm', X => X === x ? 0 : -2); for (const y of [5, 12]) b.F.rect(4, y, 8, 2, 'strapm', (x, Y) => Y === y ? 0 : -2).rect(6, y - 1, 4, 4, 'metal', (x, Y) => Y === y - 1 ? 1 : Y === y + 2 ? -2 : 0); for (const x of [2, 12]) b.F.rect(x, 3, 2, 2, 'metal', (X, y) => y === 3 ? 1 : -1); for (let i = 0; i < 12; i++) { b.B.rect(2 + i, i * 1.2 | 0, 2, 2, 'strapm', 0).rect(12 - i, i * 1.2 | 0, 2, 2, 'strapm', -1); } } }); belt(s, 'strapm', { y: two(S, 9, 18), h: two(S, 1, 2), buckle: 'metal' }); armPatch(s); } },
};
