// Roblox's shelf is a view over the original library. It never edits stock,
// prices, seeds, saved carts, world units or detail. These shortcuts are for
// discovery only. Direct opens and export keep their normal 12,000-Part rules.
import { DEFAULT_DENSITY, worldGrid } from './world.js';
import { WARN_PARTS } from './blocks.js';

// Hold back scenery, rooms, structures and full-size furniture before asking
// for any graphics work. Include the small pieces from mixed generator packs.
// New packs stay off this shelf until someone has checked their output.
const smallPacks = new Set([
  'treasure', 'arms', 'computers', 'consoles', 'handhelds', 'globes', 'keys',
  'kitchen', 'monsters', 'roblox-pets', 'pixels', 'shelf', 'shop', 'posters',
]);
const pieces = new Set((
  'dplinth armchair beanbag ottoman footstool chair stool barstool coffeetable sidetable nightstand ' +
  'sconce fdesklamp flightswitch fpushbutton fceilinglight fpendant fwalllight ftablelamp ' +
  'fexitsign fworklight flever fkeypad fbreakerbox fvalvewheel foutlet fvent ' +
  'fsmokealarm fcamera fextinguisher fclock fthermostat ftap fsink ftoilet ' +
  'fmirror fhanddryer ffirepull fwallphone fbin fporchlight fgardentap felectricmeter ' +
  'fmailbox fpayphone facunit wpawnguitar wpawnelectronics wpostletterbox wpostparcelscale ' +
  'wpostparcel wpoststampmachine wrepairdevice wrepairinstrument wrepairparts ' +
  'plrose pltulip pllavender plgrass plfern plaloe plstrawberry pllettuce plcabbage ' +
  'plpeanut plcarrot plbeet plradish plturnip plparsnip plkohlrabi plonion plgarlic plleek'
).split(' '));
const largeCrafts = new Set((
  'aquastand aquabench aquarack ' +
  'knittable knitlamp knitrug knitladder knitshelf knitblanket ' +
  'kitdesk kitbooth kitrack kitcabinet kitpeg ' +
  'arteasel arttable artshelf artrack artplinth artdropcloth ' +
  'potterywheel potterytable potteryrack ' +
  'sewingtable sewingbolt sewingdraped sewingrack sewingshelf sewingquilt sewinghalf ' +
  'glassbench glassrack glassshelf'
).split(' '));

export function compactKind(k) {
  return !!k && !k.scene && !!k.pack && (
    smallPacks.has(k.pack) || pieces.has(k.id) ||
    (k.pack.startsWith('hobby-') && !largeCrafts.has(k.id))
  );
}
export function compactRecipe(k, it) {
  if (!compactKind(k)) return false;
  const p = it?.p;
  if (!p) return true;
  // These generators use real meter values. Other packs use normalized
  // controls called "size" or "scale" and must not be compared as meters.
  if (k.id === 'chest' && p.size > 1.05) return false;
  if (k.pack === 'monsters' && p.size > 1.25) return false;
  if (k.pack === 'plants' && p.count > 1) return false;
  return true;
}

// No known oversized family reaches this check. Bound variable new rolls
// using captured world geometry before allocating a voxel grid. Slim tools
// are allowed a longer axis. The 288 measured pet recipes use simple surfaces.
export function compactBounds(k, source) {
  const { limited, dims } = worldGrid(source, DEFAULT_DENSITY);
  if (limited || Math.max(...dims)>80) return false;
  if (k.pack==='roblox-pets') return true;
  const [x,y,z]=dims;
  return x*y+y*z+z*x <= 4500;
}
export function compactResult(result, settings) {
  // An override is an explicit choice. Never reduce a user's density,
  // change their palette or silently drop an item just for using one.
  if (settings.density!==DEFAULT_DENSITY || settings.limit!==8 || !settings.solid) return true;
  return !result.limited && result.partCount + 1 <= WARN_PARTS;
}
