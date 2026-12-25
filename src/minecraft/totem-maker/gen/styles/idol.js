// A small idol of gold or gem: short legs, open arms, eyes of a glowing gem, and a crest of rays behind its head
import { person } from '../person.js'; import { carved, eyes, glint, shine } from '../bits.js'; import { paint, tones } from '../stuff.js';
const EYES = { gold: 'emerald', emerald: 'gold', diamond: 'ruby', amethyst: 'diamond', ruby: 'gold', obsidian: 'amethyst', jade: 'ruby', silver: 'lapis', copper: 'diamond', lapis: 'gold' };
export const idol = { name: 'Golden idol', first: true, moves: 'limbs', set: { made: ['gold', 'emerald', 'obsidian', 'diamond', 'ruby', 'silver', 'jade', 'amethyst', 'copper', 'lapis'], crest: ['rays', 'disc', 'feathers'], pose: ['open', 'cheer', 'wide', 'boo'] },
  make({ M, skin, set, d, seed }) {
    const T = set.made, E = EYES[T], metal = ['gold', 'silver', 'copper'].includes(T), grain = metal ? 'metal' : 'gem', trim = T === 'gold' ? 'bronze' : 'gold', g = tones(E)[5], body = paint(T, { grain, base: .52, seed }), edge = paint(trim, { grain: 'metal', base: .6, seed: seed + 1 }), gem = shine(E);
    M.box('foot', [0, 0, 0], [15, 2, 10], edge); M.box('step', [0, 2, 0], [12, 1.5, 8], body);
    M.group({ move: [0, 3.5, 0] }, () => person(M, skin, { pose: set.pose, cut: { legs: 5, body: 9, arms: 9 }, head: { scale: 1.25 }, paint: carved(T, skin, { grain, seed, lo: .22, hi: .8 }), extra: {
      head: (at, h) => { eyes(M, skin, glint(E), { emit: 13, lamp: [...g.map(v => v * .55), 3.4] })(at, h);
        if (set.crest === 'rays') for (const [a, l] of [[0, 9], [22.5, 7.5], [-22.5, 7.5], [45, 6], [-45, 6]]) { const rot = ['z', a, [0, at[1] + 4, 0]], z = -3.4 - Math.abs(a) / 90; M.box('ray', [0, at[1] + 7, z], [2.5, l, 1], body, { rot }); M.box('ray gem', [0, at[1] + 7 + l - .5, z], [1.5, 1.5, 1.6], gem, { rot, emit: 9 }); }
        if (set.crest === 'disc') { for (const a of [0, 45]) { M.box('disc', [0, at[1] - 1, -4.5 - a / 200], [13, 13, 1], body, { rot: ['z', a, [0, at[1] + 5.5, 0]] }); M.box('disc edge', [0, at[1] - 2, -4.9 - a / 200], [15, 15, .8], edge, { rot: ['z', a, [0, at[1] + 5.5, 0]] }); } M.box('disc gem', [0, at[1] + 9.6, -4], [2, 2, 1.2], gem, { emit: 9 }); }
        if (set.crest === 'feathers') for (const [x, l] of [[0, 9], [2.4, 7.5], [-2.4, 7.5], [4.6, 5.5], [-4.6, 5.5]]) { M.box('feather', [x, at[1] + 7, -2.5 - Math.abs(x) * .12], [2, l, 1], (f, u, v, w, h, q) => v < 2 * q ? gem(f, u, v, w, h, q) : v < 3 * q ? edge(f, u, v, w, h, q) : body(f, u, v, w, h, q)); } },
      body: ([, y], h) => { M.box('collar', [0, y + h - 2, 0], [8.8, 1.6, 4.8], edge); M.box('chest gem', [0, y + h - 5, 2.4], [2, 2.5, 1], gem, { emit: 10, lamp: [...g, 4] }); M.box('belt', [0, y, 0], [8.6, 1.5, 4.6], edge); },
      armR: ([x, y]) => M.box('band', [x, y + 1.5, 0], [(skin.slim ? 3 : 4) + .7, 1.5, 4.7], edge), armL: ([x, y]) => M.box('band', [x, y + 1.5, 0], [(skin.slim ? 3 : 4) + .7, 1.5, 4.7], edge) } }));
    return { show: { turn: 20, tip: 8 } }; } };
