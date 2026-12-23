// The head by itself: settings in, pixels on a Skin out. No page code here, so it can go into other pages.
import { face, beard, ears, pointedEars, earring, EYES, BROWS, NOSES, MOUTHS, MARKS, BEARDS, EARS, RINGS } from './face.js';
import { HAIR, HAIR_FX, drawHair, hairOnBody } from './hair.js'; import { HATS, GLASSES, glasses } from './hats.js'; import { NECKS, BACKS, neck } from './neck.js';
import { mix, shift, light, far, rng, chroma, hueGap } from '../color.js'; import { INKS } from '../prints.js';
export { EYES, BROWS, NOSES, MOUTHS, MARKS, BEARDS, EARS, RINGS, HAIR, HAIR_FX, HATS, GLASSES, NECKS, BACKS };
export const SITS = ['cap', 'capback', 'beanie', 'pompom', 'bucket', 'bandana', 'cowboy', 'straw', 'wizard', 'tophat', 'fedora', 'beret', 'hardhat', 'helmet', 'viking', 'officer', 'santa', 'jester', 'pirate', 'crown']; for (const k of SITS) HATS[k].sits = 1;
export const MAKEUP = { none: 'None', liner: 'Eyeliner', shadow: 'Eye shadow', both: 'Both' };
export const SKINS = ['#fbe0cc', '#f4cfb2', '#f0c3a0', '#e6b48c', '#e2ab7c', '#d79a6b', '#c68a56', '#b57a45', '#a8703f', '#8f5a35', '#7b4b2c', '#5f3822', '#472a1b'], ODD_SKINS = ['#8fbf5a', '#7fc4d6', '#b79be0', '#9aa3ad', '#d9634a', '#f0e9dc', '#f2d13c'];
export const HAIRS = { natural: ['#1d1715', '#2a1d18', '#38241c', '#4e3222', '#6b4327', '#8a5a30', '#a86f35', '#c8913f', '#e8b94a', '#f0d488', '#b5522a', '#8c3520', '#c9c6c4', '#8d8a8c'], bold: ['#6a35c9', '#ee3f86', '#f27fb4', '#2f6fe0', '#35b9d8', '#2fae6a', '#97e02c', '#e0342f', '#f4622b', '#f3f1ee', '#20b2a0', '#a98be8'] };
export const IRISES = ['#4a2a18', '#6b4022', '#8a5c2a', '#2e1a10', '#3f8a5a', '#5f9a3a', '#2f6fb0', '#3b8fd0', '#7a8a96', '#6a4bb0', '#c2412f', '#e0a020', '#e0509a'];
export const CLOTHS = ['#26262c', '#4b4e59', '#8d9199', '#f2f0ea', '#e8d9b8', '#c39a68', '#7a4e2e', '#c22f35', '#ee3f86', '#f49ac0', '#f4622b', '#f5a623', '#f8d12f', '#97e02c', '#2fa04c', '#1f6d48', '#20b2a0', '#52c4e6', '#2f6fe0', '#22335c', '#5a2be0', '#9a7be6', '#6e1f3c'];
export const JEWELS = ['#f0b23a', '#d5dbe4', '#e2a08c', '#4a4c55'], GEMS = ['#27b394', '#d42f45', '#2f6fe0', '#9a5be0', '#f2609c', '#f8d12f'];
export const HEAD = { skin: '#e2ab7c', eyes: 'tall', iris: '#2f6fb0', iris2: '', brows: 'flat', nose: 'soft', mouth: 'calm', lip: '#c2504f', mark: 'none', beard: 'none', makeup: 'none', shadowC: '#9a5be0', ears: 'round', ring: 'none', jewel: '#f0b23a', gem: '#27b394', hair: 'short', hairC: '#6b4327', hair2: '#f27fb4', fx: 'plain', length: 0, hat: 'none', hatC: '#c22f35', hatC2: '#26262c', hatC3: '#f8f7f2', logo: '', glasses: 'none', frameC: '#26262c', lensC: '#2f3a4a', hseed: 3 };
export const NECK = { neck: 'none', neckC: '#f0b23a', neckG: '#27b394', clothC: '#c22f35', clothC2: '#f2f0ea', pack: 'none', bagC: '#7a4e2e', bagC2: '#c39a68' };
const LIGHT_IRIS = '#f7f8fa';
export function headMats(s, H) {
  const dark = light(H.skin) < .52, hair = H.hairC, bold = chroma(hair) > .07 && !HAIRS.natural.includes(hair), brow0 = bold ? mix(shift(hair, -.2), '#2a1d18', .45) : H.hair === 'bald' ? mix(H.skin, '#2a1d18', .6) : light(hair) > .8 ? shift(hair, -.18, 1.2) : shift(hair, light(hair) > .45 ? -.12 : -.04), brow = far(brow0, H.skin) < .13 ? (light(H.skin) < .45 ? '#120b09' : mix(brow0, '#1a100c', .55)) : brow0;
  s.mats({ skin: H.skin, hair: H.hairC, hair2: H.hair2, beard: H.beardC || bold && (light(H.skin) < .5 ? '#1d1715' : '#4e3222') || (light(hair) > .3 ? shift(hair, -.04) : hair), stub: mix(H.skin, hair, light(hair) > light(H.skin) - .1 ? .35 : .55), brow, eye: dark ? '#f0e9dd' : '#fbf9f4', iris: H.iris, iris2: H.iris2 || H.iris, pupil: '#1d1a20',
    blush: mix(H.skin, '#f0405a', dark ? .3 : .34), freckle: mix(H.skin, '#6a2c14', dark ? .4 : .38), mouth: mix('#5c1f24', H.skin, .08), tooth: light(H.skin) < .42 ? '#e2d9cb' : dark ? '#ebe4d8' : '#fbf8f0', tongue: '#e8707c', lip: mix(H.lip, H.skin, dark ? .5 : .3), shadow: H.shadowC, plaster: light(H.skin) > .74 ? '#d98a5e' : '#f6dcb8', paint: H.paintC || '#e0342f', tear: '#7cc8f0', dirt: '#6a4a2c', white: '#f8f7f2',
    jewel: H.jewel, gem: H.gem, tie: H.tieC || H.hatC, hat: H.hatC, hat2: H.hatC2, hat3: H.hatC3, frame: H.frameC, lens: H.lensC, leaf: '#4f9a3a', gold: '#f0b23a', fur: '#f2efe8', horn: '#efe3c6', strap: H.strapC || '#b6935a', dark: '#464b55', camoA: H.camo?.[0] || '#7aa04c', camoB: H.camo?.[1] || '#a98f57', camoC: H.camo?.[2] || '#4d7336', camoD: H.camo?.[3] || '#3d4a34' });
  for (const k in INKS) s.mat('k' + k, INKS[k]);
}
export function drawHead(s, H0) {
  const H = { ...HEAD, ...H0 }; headMats(s, H); const h = s.box('head'), o = s.box('head', 1), hat = HATS[H.hat] || HATS.none;
  face(s, h, H); ears(s, h, H.ears === 'pointed' ? 'none' : H.ears); beard(s, h, o, H.beard);
  drawHair(s, h, o, H, !!hat.sits);
  if (H.ears === 'pointed' && !hat.full) pointedEars(s, o);
  if (hat.draw) hat.draw(s, h, o, { logo: H.logo });
  if (!hat.full) earring(s, o, H.ring); glasses(s, o, h, H.glasses); return s;
}
// neck pieces and long hair, raised layer of the body only. Draw after the clothes.
export function drawNeck(s, H0, N0) {
  const H = { ...HEAD, ...H0 }, N = { ...NECK, ...N0 }; headMats(s, H); s.mats({ neck: N.neckC, gem: N.neckG, cloth: N.clothC, cloth2: N.clothC2, bag: N.bagC, bag2: N.bagC2 });
  neck(s, N); hairOnBody(s, H, HATS[H.hat]?.hides); if (H.beard === 'long') { const S = s.S, b = s.box('body', 1).F; if (S === 1) b.art(2, 0, ['hHhH', 'HhhH', '.Hh.'], { h: 'beard', H: ['beard', 1] }); else b.art(4, 0, ['hHhhHhhH', 'hhHhhHhh', 'HhhHhhHh', 'hHhhHhhd', '.hHhhHd.', '..hhHd..'], { h: 'beard', H: ['beard', 1], d: ['beard', -1] }); }
}
export { randomHead, GROUPS } from './random.js';
