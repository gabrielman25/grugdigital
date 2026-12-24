// How the figure holds its shield: stage() in shield-pose.js explains the numbers. The front always looks at us, more or less: people choose by what is on it
const brace = [-24, 24], walk = [22, -22], easy = [-8, 10], back = [-.35, -.8, -.6], down = [-.3, -1, .1], out = [-.9, -.5, .1], up = [-.35, .9, -.3];
// the character is a little see-through (the owner's call, December 24, 2026), so whatever is behind it on the card shows
export const SOLID = .82;
export const HOLDS = [
  { lean: 4, turn: -8, legs: brace, arm: [-.5, -.05, 1], face: [.12, .05, 1], roll: -10, free: back, cam: [-24, 8] },           // blocking
  { lean: 0, turn: 0, legs: easy, arm: [1, .12, .3], face: [.45, .1, 1], roll: 30, free: down, cam: [2, 4] },                    // held out to the side
  { lean: -4, turn: 8, legs: walk, arm: [-.2, .8, .7], face: [.2, .5, 1], roll: -26, free: down, cam: [-14, 6] },               // up against an arrow
  { lean: 16, turn: 34, legs: brace, arm: [-.35, -.05, 1], face: [.1, .02, 1], roll: 18, free: back, cam: [40, 10] },           // running into something with it
  { lean: 2, turn: 0, legs: walk, arm: [.4, -1, .25], face: [1, .1, .1], roll: -20, free: [-.1, -.8, .7], cam: [54, 10] },      // carried at its side
  { lean: 10, turn: -14, legs: [-34, 30], arm: [-.45, -.45, 1], face: [.15, .22, 1], roll: 24, free: up, cam: [-26, 20] },     // down behind it, the other fist up
];
