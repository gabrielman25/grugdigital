// The player's own character as it is: every pixel of the skin where it belongs, both layers, with soft painted shadows
import { person } from '../person.js';
export const plain = { name: 'Your character', first: true, moves: 'all', set: { pose: ['stand', 'cheer', 'open', 'wave', 'proud', 'hero', 'run', 'sit', 'sitUp', 'wide'] }, make({ M, skin, set }) { person(M, skin, { pose: set.pose }); return { bake: { ao: .5 }, show: { turn: 22, tip: 10 } }; } };
