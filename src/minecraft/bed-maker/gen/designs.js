// The finished designs of the catalog, by theme. One line each, three groups of words in a fixed order; "-" leaves a setting at its default:
//   frame:   material headboard height footboard posts legs over trim(:gems) extra pet headColor headIcon
//   blanket: design colors(1-4) cloth edge drape fold:color second-blanket:design icon
//   pillows: how-many shape design colors(1-3) small:design front:design lie cloth
// To add one: a line here. tools/check.sh finds a word that doesn't exist.
const F = ['frame', 'head', 'height', 'foot', 'posts', 'base', 'over', 'trim', 'extra', 'pet', 'headColor', 'headIcon'];
export const GROUPS = {
  cozy: { name: 'Cozy', of: [
    ['fireside', 'Fireside', 'oak logs 17 logs stump blocks - iron lights', 'tartan red,forest,cream linen fringe - wide:cream cream tree_evergreen', '3 soft plain cream,red,forest boxy:button'],
    ['quilt', 'Garden Quilt', 'white slats 17 slats ball blocks - copper vines', 'patchwork mint,white,pink,lemon linen ruffle - narrow:white', '4 soft dots white,pink boxy'],
    ['attic', 'Attic Room', 'pale gable 18 board square drawers - iron lights cat', 'pinstripe sky,white,lemon linen plain - wide:white lemon', '3 soft plaid white,sky,lemon boxy:button'],
    ['reading', 'Reading Nook', 'walnut shelf 19 none - drawers - bronze - book', 'bars forest,sand,brown knitted fringe - wide:cream - ', '3 soft border sand,forest,caramel boxy:button'],
    ['cocoa', 'Hot Cocoa', 'walnut hearth 19 board - blocks - copper - tray', 'cross brown,cream,caramel woolly pompoms - wide:cream', '2 soft plain cream,brown - - - fluffy'],
    ['basket', 'Picnic Basket', 'wicker arch 16 board - blocks - copper', 'gingham red,white linen lace - narrow:white', '2 ruffled plain white,red'],
    ['sleepover', 'Sleepover', 'birch panel 15 puffs - blocks - white bunting teddy', 'zigzag coral,cream,teal fluffy plain long narrow:cream teal', '6 soft stripes cream,coral,mustard round:plain icon:plain tossed'],
    ['lodge', 'Ski Lodge', 'cherry planks 18 crates stump blocks - iron', 'knit navy,cream,red knitted fringe - wide:cream', '4 soft plain cream,red,navy boxy:border'] ] },
  royal: { name: 'Royal', of: [
    ['royal', 'Royal Suite', 'cherry arch 19 board - metal roof gold', 'icons wine,mustard,cream satin trim - wide:cream - chess_queen', '5 soft border cream,mustard,wine boxy:button round'],
    ['crown', 'Crown Jewels', 'gold crown 20 board ball claws - ruby - - mustard', 'crest purple,mustard,white satin fringe - wide:white - chess_queen', '3 tied plain white,purple,mustard round'],
    ['ballroom', 'Ballroom', 'marble panel 19 cushion turned metal curtains gold - - lilac', 'bow lilac,white,mustard satin ruffle long wide:white', '4 soft border white,lilac,plum round:button'],
    ['throne', 'Throne Room', 'cherry cushion 21 cushion gems plinth - gold - - mustard', 'argyle red,mustard,cream tufted trim long wide:cream', '3 tied border cream,red,mustard round:button'],
    ['swan', 'Swan Lake', 'white wings 20 puffs - clouds - white', 'scales sky,white,silver satin lace - wide:white', '3 soft plain white,sky,silver round:plain - - fluffy'],
    ['peacock', 'Peacock', 'emerald fan 20 none gems claws - gold:sapphire', 'scales teal,mustard,navy satin scallop - narrow:mustard', '2 roll bars mustard,teal'],
    ['opera', 'Opera Night', 'black arch 20 sleigh turned claws curtains gold - - wine', 'stripes wine,plum satin trim long wide:mustard', '4 soft corners cream,wine,mustard boxy:plain'],
    ['sapphire', 'Sapphire Hall', 'marble panel 18 board gems stone - sapphire banner', 'tiles navy,sky,white smooth trim - wide:white - shield', '3 soft border white,navy,sky boxy:button'] ] },
  sea: { name: 'Sea', of: [
    ['captain', 'Captain', 'driftwood planks 16 board lantern sled - copper', 'icon navy,white,red linen trim long narrow:red - anchor', '2 soft stripes white,navy'],
    ['helm', 'At the Helm', 'walnut wheel 20 crates lantern blocks - bronze', 'stripes white,red linen plain - narrow:navy', '3 boxy plain navy,white,red boxy:icon'],
    ['reef', 'Coral Reef', 'coral waves 18 none - stone - gold', 'icons teal,coral,lemon smooth leaves - narrow:sky - fish', '4 soft spots coral,lemon,teal round:plain'],
    ['surf', 'Big Wave', 'sky waves 20 none - blocks - white', 'waves blue,sky,white smooth pompoms - wide:white', '2 roll stripes white,blue'],
    ['pirate', 'Pirate', 'ebony cutout 20 chest skulls blocks - bone - - white skull', 'comb black,red smooth teeth - wide:red', '2 boxy icon black,white - - tossed'],
    ['lighthouse', 'Lighthouse', 'white panel 18 points lantern plinth - iron', 'bars red,white,navy linen trim - narrow:white', '1 long bars white,red'],
    ['pearl', 'Pearl Diver', 'verdigris fan 19 none ball stone - white', 'fade mint,teal,navy satin scallop - wide:white', '3 soft plain white,teal,lilac round'],
    ['jelly', 'Jellyfish', 'navy cutout 20 none - metal - amethyst - - lilac jellyfish', 'icons navy,lilac,pink smooth fringe long narrow:lilac - jellyfish', '2 round plain lilac,navy'] ] },
  sweet: { name: 'Sweets', of: [
    ['cloud', 'Candy Cloud', 'blush cloud 17 cushion - skirt - gold - - white', 'dots pink,white,rose smooth pompoms - wide:white', '3 soft plain white,rose,pink icon:plain - - -:heart'],
    ['birthday', 'Birthday Cake', 'blush cake 19 none candles skirt - gold - gift rose', 'rainbow pink,white,lemon,sky smooth scallop - wide:white', '2 soft spots white,rose'],
    ['ginger', 'Gingerbread House', 'gingerbread gable 19 board candy blocks - ruby bunting - red', 'icons cream,red,green woolly pompoms - wide:white - heart', '3 boxy border cream,red,green round'],
    ['peppermint', 'Peppermint', 'cane rails 18 rails - blocks - ruby', 'stripes white,red smooth ruffle - wide:mint', '2 tied stripes white,red'],
    ['chocolate', 'Chocolate Box', 'chocolate panel 16 board square plinth - gold', 'bow wine,pink,cream satin plain long wide:cream', '4 boxy button brown,cream,pink round:button'],
    ['waffle', 'Waffles', 'waffle cloud 16 none - blocks - gold - tray cream', 'meadow lemon,caramel,brown smooth icicles - wide:white', '1 long plain white,caramel'],
    ['sherbet', 'Sherbet', 'mintcane arch 17 none candy metal - white - - coral', 'zigzag mint,lemon,coral smooth scallop - narrow:white', '5 soft plain lemon,mint,coral round:plain icon:plain - -:star'],
    ['strawberry', 'Strawberry', 'white cutout 19 slats - skirt - ruby - - rose heart', 'stamps pink,red,green smooth ruffle - wide:white - heart', '3 soft dots white,rose,pink round'] ] },
  garden: { name: 'Garden', of: [
    ['rose', 'Rose Garden', 'hedge tree 20 planter - blocks - white - - rose', 'bouquet cream,rose,mustard smooth leaves - wide:white', '3 ruffled plain white,rose,pink round'],
    ['orchard', 'Apple Orchard', 'birch tree 20 crates - blocks - copper - - red', 'icons white,red,green linen fringe - wide:green - apple', '2 soft plaid white,red'],
    ['fairy', 'Fairy Ring', 'moonwood mushroom 19 none toadstools blocks - white lights - red', 'dots green,cream,red fluffy leaves - narrow:cream', '3 round plain cream,red,green round'],
    ['blossom', 'Cherry Blossom', 'blossom gable 18 planter ball blocks - white vines - pink', 'bouquet white,pink,rose smooth lace - wide:pink', '4 soft plain white,pink,rose tied'],
    ['bee', 'Beehive', 'butter panel 17 none ball metal - forged', 'honeycomb lemon,mustard,charcoal smooth scallop - wide:charcoal', '2 soft stripes lemon,charcoal'],
    ['treehouse', 'Treehouse', 'acacia planks 18 logs - sled pergola iron', 'stamps cream,green,brown linen fringe - none green - ', '2 soft plain green,cream'],
    ['meadow', 'Spring Meadow', 'mint spires 18 points - blocks - white - cat', 'meadow sky,lime,green smooth plain - narrow:white', '2 soft plain white,sky'],
    ['pumpkin', 'Harvest', 'acacia slats 17 planter stump blocks - bronze - pumpkin', 'patchwork orange,cream,brown,mustard quilted fringe - wide:cream', '3 soft plaid cream,orange,brown boxy'] ] },
  spooky: { name: 'Spooky', of: [
    ['crypt', 'Midnight Crypt', 'ebony spires 20 slats pointed stone - bone', 'icon charcoal,silver,wine smooth teeth - wide:wine - skull', '2 boxy border black,wine'],
    ['bones', 'Bone Yard', 'bone ribs 21 slats skulls claws - bone', 'tiger charcoal,silver,wine smooth teeth - narrow:silver', '1 roll bars silver,charcoal'],
    ['demon', 'Horned One', 'obsidian horns 20 shards - claws - forged - - red', 'lava black,wine,orange smooth teeth long wide:red', '2 tied plain black,red'],
    ['vampire', 'Vampire', 'black arch 21 cushion candles claws curtains ruby - - wine', 'plain wine,black,red tufted lace long wide:black', '2 boxy border black,wine'],
    ['witch', 'Witch Hut', 'plumwood gable 20 none candles blocks - emerald gearwork cat', 'stamps purple,lime,orange smooth teeth - narrow:lime - potion', '3 soft stripes lime,purple,orange round:plain - tossed'],
    ['haunted', 'Haunted House', 'ebony window 20 points lantern blocks - forged - pumpkin', 'icons plum,orange,lilac smooth teeth - narrow:orange - moon', '3 soft plain orange,plum,black boxy'],
    ['raven', 'Raven', 'black wings 21 rails - metal - amethyst', 'scales charcoal,plum,black satin teeth long wide:plum', '2 boxy button plum,silver'],
    ['toxic', 'Toxic', 'reactor cutout 19 none - metal - emerald - - lime skull', 'comb charcoal,lime smooth plain - wide:lime', '2 boxy chevron charcoal,lime'] ] },
  frost: { name: 'Frost', of: [
    ['frost', 'Ice Palace', 'ice crystals 20 shards - plinth - sapphire', 'knit blue,white,sky smooth pompoms - wide:white', '4 soft plain white,sky,blue round - - fluffy'],
    ['snowfall', 'First Snow', 'pale logs 18 logs stump blocks - iron snow', 'icons sky,white,blue fluffy pompoms - wide:white white snowflake', '3 soft plain white,blue,sky round - - fluffy'],
    ['aurora', 'Northern Lights', 'slate window 20 none - plinth - sapphire', 'fade navy,teal,mint smooth icicles long narrow:mint', '2 soft fade mint,navy'],
    ['igloo', 'Igloo', 'cloudy arch 18 puffs - clouds - white - - sky', 'bricks white,sky,silver fluffy plain - wide:blue', '1 long plain white,sky - - - fluffy'],
    ['peak', 'Snowy Peak', 'iron cutout 20 none - blocks - iron - - white peak', 'zigzag navy,white,sky knitted fringe - wide:white', '2 boxy plain white,navy'],
    ['fox', 'Winter Fox', 'white ears 17 none - blocks - white - - orange', 'plain orange,white,brown fluffy icicles - wide:white', '2 soft plain white,orange - - - fluffy'],
    ['skate', 'Ice Rink', 'iron low 13 none - metal - sapphire', 'cross sky,white,blue smooth plain long wide:white', '2 boxy middle white,blue'],
    ['glacier', 'Glacier', 'ice panel 16 shards gems gems - sapphire', 'steps teal,white,navy satin icicles - narrow:white', '3 tied plain white,teal,navy round'] ] },
  space: { name: 'Space', of: [
    ['moon', 'Moon Voyage', 'black cutout 20 none - metal - gold - - mustard moon', 'night plum,lemon,white smooth plain long narrow:lilac', '1 soft plain lilac,lemon'],
    ['rocket', 'Rocket Launch', 'machine cutout 21 none - metal - ruby - - red rocket', 'icon navy,white,red smooth trim long narrow:red - rocketship', '2 boxy corners white,navy'],
    ['station', 'Space Station', 'machine screen 19 board - plinth - iron - - sky rocket', 'circuit silver,sky,navy smooth plain - wide:navy', '2 boxy bars white,navy'],
    ['nebula', 'Nebula', 'amethyst crystals 21 none - metal - amethyst', 'fade plum,purple,rose smooth fringe long narrow:lilac', '3 soft fade lilac,plum,rose round'],
    ['planet', 'Ringed Planet', 'navy planet 21 rails ball plinth - gold - - mustard', 'icons navy,mustard,white smooth trim - wide:white - star', '3 soft plain white,navy,mustard round'],
    ['alien', 'Alien Visit', 'neon cutout 19 none - metal - emerald lights - lime alien', 'icons black,lime,lilac smooth trim - narrow:lime - alien', '2 boxy corners lime,black'],
    ['eclipse', 'Eclipse', 'obsidian sun 20 shards gems stone - gold:amethyst - - mustard', 'sunrise black,wine,mustard smooth teeth - narrow:mustard', '1 roll bars mustard,black'],
    ['starry', 'Stargazer', 'navy window 20 none stars drawers - gold - teddy lemon', 'night navy,lemon,white smooth scallop - wide:lemon', '2 soft icon white,lemon - - - -:star'] ] },
  keep: { name: 'Castles', of: [
    ['keep', 'Castle Keep', 'stone castle 18 castle - plinth - forged', 'crest red,mustard,wine smooth fringe - narrow:cream - chess_rook', '1 roll bars cream,red'],
    ['knight', 'The Knight', 'iron cutout 20 board flags metal - iron - - blue helmet', 'chess blue,white linen trim - wide:white', '2 boxy plain white,blue'],
    ['ruins', 'Mossy Ruins', 'mossy castle 17 none - plinth - iron vines', 'camo green,silver,forest linen leaves - narrow:sand', '2 soft plain sand,green'],
    ['dragon', 'Dragon Hoard', 'forged horns 20 chest gems claws - gold:emerald - - green', 'scales green,lime,mustard smooth teeth - narrow:mustard', '3 tied plain mustard,green,red round'],
    ['tavern', 'Tavern', 'oak hearth 19 crates lantern blocks - forged', 'stripes brown,sand,wine woolly fringe - wide:cream', '2 roll stripes cream,wine'],
    ['guard', 'Watchtower', 'brick castle 19 castle lantern plinth - forged banner', 'runner green,cream,brown linen fringe - narrow:cream', '2 roll plain cream,green'],
    ['wizard', 'Wizard Tower', 'slate shelf 21 board candles plinth - sapphire - book', 'icons blue,mustard,white satin trim long wide:mustard - star', '3 soft plain mustard,blue,purple icon:plain - - -:moon'],
    ['viking', 'Longhouse', 'mangrove planks 18 sleigh stump claws - iron studs', 'cow cream,brown,sand fluffy plain - none red', '2 roll plain red,cream'] ] },
  desert: { name: 'Desert', of: [
    ['oasis', 'Desert Oasis', 'sandstone fan 19 chest gems stone - gold:emerald', 'tiles teal,orange,cream smooth teeth - wide:cream', '5 soft zigzag orange,cream,teal roll round'],
    ['pharaoh', 'Pharaoh', 'gold sun 20 board pointed claws - sapphire - - mustard', 'meander teal,mustard,wine satin trim - narrow:mustard - eye', '1 roll stripes mustard,navy'],
    ['canyon', 'Red Canyon', 'mangrove gable 18 none cactus blocks - copper - - orange', 'steps red,mustard,teal linen fringe - wide:sand', '2 soft chevron sand,red'],
    ['caravan', 'Caravan', 'acacia sun 18 chest - sled tent copper - - orange', 'zigzag wine,mustard,teal,orange linen pompoms - wide:sand', '5 soft bars orange,wine,teal roll round tossed'],
    ['cactus', 'Cactus Flower', 'sandstone tree 18 planter cactus stone - copper - - pink', 'icons sand,green,pink linen scallop - narrow:pink - sprout', '3 soft border sand,pink,green round'],
    ['mosaic', 'Mosaic Court', 'jade arch 19 board ball plinth - gold - - white', 'tiles white,blue,mustard smooth trim - wide:blue', '4 soft diamond white,blue,mustard tied'],
    ['sunset', 'Dune Sunset', 'copper sun 19 none - sled - copper - - orange', 'rainbow wine,red,orange,mustard smooth fringe - narrow:mustard', '2 roll bars orange,wine'],
    ['saloon', 'Saloon', 'driftwood spires 18 crates square wheels - bronze', 'cow white,brown,red smooth fringe - wide:red', '2 soft corners white,red'] ] },
  jungle: { name: 'Jungle', of: [
    ['jungle', 'Jungle Hut', 'bamboo planks 18 logs - blocks beams bone vines', 'icons cream,green,orange linen fringe - none orange sprout', '2 roll bars orange,cream'],
    ['tiger', 'Tiger', 'bamboo spires 19 points - claws - bone', 'tiger orange,black,cream smooth plain - wide:cream', '2 soft plain cream,orange'],
    ['leopard', 'Leopard Lounge', 'black cushion 18 cushion - claws - gold - - wine', 'leopard sand,black,caramel fluffy plain - wide:wine', '4 soft plain wine,sand,black round'],
    ['totem', 'Temple Steps', 'mossy cutout 19 castle - plinth - emerald - - mustard sun', 'meander green,mustard,wine linen teeth - narrow:mustard - sun', '1 roll stripes mustard,green'],
    ['frog', 'Lily Pond', 'forest ears 17 puffs - clouds - white - - lime', 'dots teal,lime,pink smooth leaves - narrow:lime', '3 round plain lime,teal,pink round'],
    ['explorer', 'Explorer', 'leather panel 17 chest lantern sled - bronze - book', 'camo sand,brown,forest linen fringe - none forest', '2 roll plain sand,forest'],
    ['parrot', 'Parrot', 'hedge wings 20 none - blocks - emerald - - lemon', 'rainbow red,mustard,green,blue smooth leaves - narrow:lemon', '2 soft half red,blue'],
    ['fern', 'Fern Canopy', 'moonwood slats 18 slats - blocks pergola bronze', 'icons white,forest,lime smooth lace - wide:lime - leaf', '2 soft plain lime,white'] ] },
  city: { name: 'City', of: [
    ['loft', 'City Loft', 'walnut cushion 16 none - drawers - iron - - charcoal', 'bands silver,charcoal,mustard smooth plain - wide:white', '6 boxy plain white,charcoal,mustard soft boxy'],
    ['arcade', 'Arcade', 'neon screen 20 none - plinth - ruby - - lime joystick', 'circuit black,rose,sky smooth trim long narrow:rose', '3 boxy checks rose,sky,black icon:plain'],
    ['racer', 'Racer', 'scarlet panel 15 none - wheels - forged', 'comb red,white smooth plain - narrow:black', '1 boxy checks white,black'],
    ['piano', 'Piano Bar', 'black keys 18 board candles metal - gold', 'icons black,white,red satin trim long wide:red - note', '2 boxy plain white,black'],
    ['steam', 'Clockwork', 'copper gears 21 crates lantern claws - bronze - - wine', 'cross brown,mustard,wine corduroy fringe - narrow:mustard', '2 roll corners sand,brown'],
    ['boiler', 'Boiler Room', 'rust pipes 20 rails - stone - copper - - red', 'herringbone charcoal,orange,gray corduroy plain - narrow:orange', '2 boxy corners gray,orange'],
    ['minimal', 'Clean White', 'white low 13 none - blocks - white', 'plain white,silver quilted plain - wide:silver', '2 soft plain white,silver'],
    ['tweed', 'Tweed', 'blackleather cushion 17 none - metal - bronze - - caramel', 'houndstooth cream,brown smooth trim - wide:caramel', '4 boxy plain caramel,brown,cream boxy'] ] },
  east: { name: 'Around the world', of: [
    ['shrine', 'Red Gate', 'scarlet gate 19 board - plinth - gold - - charcoal', 'waves navy,white,red smooth plain long narrow:white', '1 roll plain white,red'],
    ['pagoda', 'Pagoda', 'mangrove pagoda 20 none lantern plinth - gold - - teal', 'scales teal,mustard,cream satin trim - narrow:mustard', '2 roll bars mustard,teal'],
    ['lotus', 'Lotus', 'jade fan 18 none - clouds - white - - pink', 'meadow teal,pink,white satin scallop - narrow:pink', '3 round plain white,pink,lemon round'],
    ['lantern', 'Lantern Night', 'cherry slats 18 slats - blocks lamps gold', 'icons wine,orange,mustard smooth fringe - narrow:mustard - sun', '2 soft border mustard,wine'],
    ['aegean', 'Island Blue', 'white arch 18 none ball blocks - sapphire - - blue', 'meander white,blue,sky linen fringe - narrow:blue', '3 soft border white,blue,sky boxy'],
    ['fjord', 'Fjord', 'sky gable 18 sleigh square sled - white', 'knit wine,white,sky knitted plain - wide:white', '2 soft icon white,wine - - - -:heart'],
    ['fiesta', 'Fiesta', 'butter sun 18 planter candles blocks - ruby bunting - coral', 'bars rose,teal,lemon,orange linen pompoms - narrow:orange', '5 soft stripes orange,rose,teal round round tossed'],
    ['camp', 'Camp Out', 'birch low 13 crates - sled tent iron - book', 'tartan orange,forest,cream woolly fringe - wide:cream', '2 soft plain cream,orange'] ] },
  magic: { name: 'Magic', of: [
    ['lava', 'Lava Forge', 'magma castle 18 shards - stone - forged', 'lava black,red,orange smooth teeth - narrow:orange', '2 boxy plain black,orange'],
    ['rune', 'Rune Stone', 'rune crystals 20 shards - plinth - sapphire', 'circuit navy,teal,mint smooth plain long wide:teal', '2 boxy button teal,navy'],
    ['unicorn', 'Unicorn', 'white wings 20 puffs - clouds - gold - - lemon', 'rainbow pink,lemon,mint,lilac smooth ruffle - wide:white', '3 soft plain white,pink,lilac icon:plain - - fluffy:star'],
    ['ruby', 'Ruby Cave', 'ruby crystals 19 shards - gems - ruby', 'argyle wine,rose,cream satin teeth - narrow:cream', '2 tied plain cream,wine'],
    ['heart', 'Sweetheart', 'rosegold cutout 20 cushion - skirt - gold - - rose heart', 'icon white,rose,pink quilted scallop - wide:pink - heart', '2 soft border white,rose'],
    ['phoenix', 'Phoenix', 'citrine wings 21 none - claws - gold - - orange', 'sunrise red,orange,mustard satin fringe long narrow:mustard', '2 tied fade mustard,red'],
    ['garnet', 'Treasure Room', 'gold cutout 20 chest gems gems - ruby studs - red diamond', 'tiles wine,mustard,cream satin fringe - wide:mustard', '4 tied diamond mustard,wine,cream round:button'],
    ['teddy', 'Teddy Bear', 'leather ears 18 cushion - blocks - gold - teddy caramel', 'plain caramel,cream,brown fluffy pompoms - wide:cream', '2 soft icon cream,brown - - - fluffy:heart'] ] }
};
const none = w => w === undefined || w === '' || w === '-', put = (P, k, w) => { if (!none(w)) P[k] = w; }, words = s => s.trim().split(/\s+/);
/* one line of the table above as settings. Unknown words stay in, so that a check can name them; clean() throws them out */
export function read([id, name, frame, blanket, pillows]) {
  const P = {}, w = words(frame), b = words(blanket), p = words(pillows), cut = s => none(s) ? [] : s.split(':'); F.forEach((k, i) => put(P, k, w[i])); P.height = +P.height || 16; if (P.trim?.includes(':')) [P.trim, P.gem] = P.trim.split(':'); if (P.headColor) P.cushion = P.headColor;
  const [design, cols, weave, edge, drape, fold, second, icon] = b; put(P, 'design', design); (cols || '').split(',').forEach((c, i) => put(P, i ? 'blanket' + (i + 1) : 'blanket', c)); put(P, 'weave', weave); put(P, 'edge', edge); put(P, 'drape', drape); const [f, fc] = cut(fold); put(P, 'fold', f); put(P, 'foldColor', fc); const [t, td] = cut(second); put(P, 'throw', t); put(P, 'throwDesign', td); put(P, 'icon', icon);
  P.pillows = +p[0]; put(P, 'pillow', p[1]); put(P, 'pillowDesign', p[2]); (p[3] || '').split(',').forEach((c, i) => put(P, 'pillow' + (i + 1), c)); const [sm, sd] = cut(p[4]), [fr, fd] = cut(p[5]), [pw, pi] = cut(p[7]); put(P, 'small', sm); put(P, 'smallDesign', sd); put(P, 'front', fr); put(P, 'frontDesign', fd); put(P, 'lie', p[6]); put(P, 'pillowWeave', pw); put(P, 'pillowIcon', pi);
  return { id, name, seed: id, density: 16, params: P };
}
export const STYLES = Object.entries(GROUPS).flatMap(([theme, G]) => G.of.map(l => ({ ...read(l), theme })));
