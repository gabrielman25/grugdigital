// The one word of gen/ that people read otherwise: this is flint and steel, not a wand (the owner's call, December 24, 2026). The ids stay. What shows a head's name takes HEADS_OF from here
import { HEADS_OF as H } from '../gen/index.js';
export const HEADS_OF = { ...H, lantern: { ...H.lantern, name: 'Lantern' } };
