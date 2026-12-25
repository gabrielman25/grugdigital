// What a totem is called on the site: the generator's own names (../catalog/names.js), with better words where a pair of them is a game's or a film's name, or reads as something else. Use title(), not nameOf().
import { nameOf } from '../catalog/names.js'; import { POSES } from '../gen/index.js';
const NONE = { shirt: '' }, w = v => NONE[v] ?? v, fit = s => { s = s.replace(/\s+/g, ' ').replace(/ ,/g, ',').trim(); return s[0].toUpperCase() + s.slice(1); }, known = p => typeof p === 'string' && Object.hasOwn(POSES, p);
const SAY = {
  plain: P => known(P.set.pose) || P.hold !== 'hand' ? null : 'My own pose',
  astro: ({ set: s }) => `Astronaut ${{ moon: 'on the moon', mars: 'on Mars', ice: 'on the ice' }[s.land]}${s.suit === 'shirt' ? '' : `, ${s.suit} suit`}`,
  guardian: ({ set: s }) => `${{ snow: 'white', shirt: '', gold: 'golden', obsidian: 'dark', rose: 'rose', diamond: 'diamond' }[s.color]} ${{ feather: 'angel', butterfly: 'butterfly', dragon: 'dragon' }[s.wings]} wings${s.foot === 'cloud' ? ' on a cloud' : ''}`,
  nest: ({ set: s }) => `${{ one: 'Nesting doll', two: 'Two nesting dolls', three: 'Three nesting dolls' }[s.many]}${s.color === 'shirt' ? '' : ' in ' + s.color}, ${s.mark}`,
  boxed: ({ set: s }) => `Toy in ${s.box === 'orange' ? 'an' : 'a'} ${s.box} box, ${s.mark}`,
  bobble: P => known(P.set.pose) ? null : 'Bobblehead', windup: P => known(P.set.pose) ? null : `Wind-up toy, ${P.set.key} key`,
  throne: ({ set: s }) => s.cushion === 'shirt' ? fit(`${{ dark: 'wooden', rose: 'rose gold' }[s.made] || s.made} throne`) : null,
  balloons: ({ set: s }) => s.colors === 'shirt' ? `Balloons${s.cloud === 'yes' ? ' over a cloud' : ''}` : null, pharaoh: ({ set: s }) => s.stone === 'shirt' ? `Pharaoh with ${s.metal === 'rose' ? 'rose gold' : s.metal}` : null,
  jack: ({ set: s }) => s.colors === 'shirt' ? `Jack in the box, ${s.mark}` : null, cake: ({ set: s }) => s.cake === 'shirt' ? `Cake with ${s.top}` : null, rocket: ({ set: s }) => s.color === 'shirt' ? `Rocket, ${s.fire} fire` : null,
};
export const title = P => fit(SAY[P.style]?.(P) || nameOf(P));
