// Which tab each setting is on. Which of them do something right now, the generator knows itself (useful in gen/spec.js).
import { HEADS_OF } from '../gen/index.js';
const own = [...new Set(Object.values(HEADS_OF).flatMap(h => h.uses))].filter(id => id !== 'hornColor');
export const TABS = { Head: ['head', ...own], Fire: ['fire', 'size', 'wild', 'sparks'], Handle: ['length', 'thick', 'shaft', 'grip', 'wrap', 'pommel', 'neck', 'fabric'], Colors: ['metal', 'wood', 'leather', 'cloth', 'blade', 'stone', 'paint', 'skin', 'skin2', 'hornColor', 'gem'] };
