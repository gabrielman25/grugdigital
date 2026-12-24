// The poses. A tool's type (and, for hammers, spears and scythes, its tag) says which ones it can take: stage() in pose.js explains the numbers.
// The picture is framed on the tool, so every pose has it run from corner to corner
const soil = ([, y, z], b = y - 2.4) => [[[-8, b - 9, z - 22], [8, b, z - 6]], ...[-6, -2, 2, 6].map(k => [[-8, b - 9, z + k], [8, b + .9, z + k + 2.6]]), [[-8, b - 9, z - 6], [8, b - .6, z + 14]]];
const ground = k => ([, y, z]) => [[[-9, y + k - 9, z - 22], [9, y + k, z + 12]]], rock = (k, d) => ([, y, z]) => [[[-7, y - k - 12, z - d], [7, y - k, z - d + 14]]];
const walk = [26, -26], brace = [-24, 24], easy = [-8, 10], swing = [.3, -1, -.5], out = [.8, -.7, -.3], ahead = [.1, -.25, 1], down = [.35, -1, .1];
const up = { lean: 4, turn: -12, legs: brace, arm: [-.05, -.1, 1], dir: [-.05, .85, 1], free: swing, cam: [-68] };                                       // swinging, as in the game: the head at the top right
const back = { lean: 0, turn: 14, legs: brace, arm: [-.05, .3, 1], dir: [-.05, .9, -1], edge: [0, 1, .9], free: ahead, cam: [-68] };                   // drawn back over the shoulder: the head at the top left
const side = { lean: 2, legs: easy, arm: [-1, -.2, .35], dir: [-.95, 1, .1], edge: [-1, -.95, .3], free: down, cam: [-14] };                              // held out at its side: the head at the top left
const strike = { lean: 14, legs: brace, arm: [-.05, -.15, 1], dir: [0, -.85, 1], free: out, cam: [-68, 10] };                                              // coming down: the head at the bottom right
const low = { lean: 6, turn: -8, legs: walk, arm: [-.1, -1, .75], dir: [-.05, .8, 1], free: swing, cam: [-64] };                                           // from below
export const POSES = {
  sword: [up, side, back, strike, low, { ...up, arm: [-.1, .7, 1], cam: [-60, 2] }],
  pickaxe: [back, { ...strike, near: rock(4, 3) }, up, side],
  axe: [up, { ...strike, near: rock(6, 5) }, back, side],
  hammer: [back, { ...strike, near: ground(-5) }, side],
  shovel: [{ ...strike, arm: [-.05, -.35, 1], edge: [.6, .75, 1], near: ground(3) }, side, low, back],
  spear: [{ ...up, slide: 3, dir: [-.05, .7, 1] }, { ...side, slide: 3 }, { ...strike, slide: 3 }, { ...back, slide: 3 }],
  mace: [up, side, strike, back],
  hoe: [{ ...strike, arm: [-.05, -.25, 1], near: soil }, back, { ...strike, legs: walk, arm: [-.1, -.4, 1], dir: [.1, -.85, 1], near: soil, cam: [-56, 14] }, side],
  scythe: [{ ...side, slide: 3 }, { ...up, slide: 2 }, { ...back, slide: 2 }],
};
/* The animals'. A wolf never lies down in the game, so no pet here does; a cat does */
export const WOLVES = [
  { az: -36 }, { legs: 'dash', head: [.1, 0], tail: [.15, 0], az: -62, up: 12 }, { as: 'sit', head: [-.1, .35], az: -30 }, { legs: 'step', head: [0, -.5], tail: [0, .3], az: 40 }, { head: [.05, .1, .45], tail: [0, -.4], az: -24, up: 12 },
  { legs: 'leap', tail: [.2, 0], az: 58, up: 12 }, { head: [0, .95], tail: [.1, .3], az: -78, up: 14 }, { as: 'sit', head: [0, -.2, -.4], az: 34 }, { legs: 'stride', head: [.35, .2], az: -48, up: 18 }, { head: [-.25, -.8], tail: [.3, 0], az: 66, up: 10 } ];
export const CATS = [
  { az: -36 }, { as: 'sit', head: [0, .4], az: -28 }, { as: 'run', legs: 'pounce', az: -62, up: 12 }, { as: 'sit', head: [.1, .2], az: -52, up: 18 }, { as: 'sneak', head: [.1, 0], legs: 'pad', az: 48 }, { legs: 'pad', head: [0, -.6], az: 40 }, { as: 'sit', head: [-.2, -.5], az: 36 }, { as: 'run', legs: 'pounce', az: 58, up: 14 } ];
export const ARMORED = [
  { az: -36 }, { legs: 'dash', head: [.1, 0], tail: [.15, 0], az: -58, up: 12 }, { legs: 'step', head: [0, -.4], az: 42 }, { as: 'sit', head: [0, .3], az: -34 }, { legs: 'stride', head: [0, .8], az: -70 }, { head: [0, -.2, -.4], az: 32, up: 18 }, { legs: 'leap', az: 60, up: 12 } ];
