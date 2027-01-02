/* The store's one list (phones: /store/, the search on the home page and Megan's chat all read it). docs/MOBILE.md, "The store".
   A tool's name, address and picture come from the menu (MENU in menu.js), so nothing is written twice: this file only adds what a
   store needs. A new tool in the menu shows up in the store by itself; give it a line here so people find it:

   '/its-address/': [id, group, 'a few words', 'What it does, in a sentence or two.', 'tags, shown', 'search words, never shown', {extras}]

   id       its address in the store (/store/#id) and its pictures: static/grug/store/<id>-1.webp, -2, -3 (src/phone/slides.mjs takes them)
   group    a key of GROUPS
   words    what people type when they mean this tool: other names, parts, slang. Typing mistakes need no entry, find() forgives them
   extras   name: a shorter name; pic: another picture than the menu's; pos: which part of a wide picture shows in the square icon; shots: how many pictures it has (3)          */
export const GROUPS = {
  roblox: ['Roblox', 'red', 'roblox robux studio rbx ugc'],
  minecraft: ['Minecraft', 'lime', 'minecraft mc java bedrock resource pack texture pack craft'],
  games: ['Games', 'orange', 'game games play'],
  experimental: ['Experimental', 'purple', ''],   // filled by the menu's Experimental section: they stand in this row and nowhere else, and the search finds them
  people: ['Characters', 'pink', 'character person people avatar'],
  worlds: ['Worlds and scenes', 'blue', 'world scene landscape diorama environment'],
  models: ['3D models', 'yellow', '3d model asset prop glb'],
  crafts: ['Print and measure', 'teal', 'print paper pdf craft hobby real life'],
  legacy: ['Legacy', 'ink', 'legacy old classic']
};
export const FEATURED = ['find', 'skins', 'swords', 'people', 'wearables', 'horses', 'papercraft'];   // finished tools only: Experimental ones have their own row
const T = {
  '/asset-studio/': ['find', 'models', 'Props, rooms and monsters', 'Type what your game needs and get PS1 style 3D models, made on the spot. Change any of them and download it.', 'props, monsters, rooms, food', 'asset object thing item furniture sword chest treasure potion tree rock house building shop kitchen dungeon weapon crown lamp chair table plant ps1 psx low poly retro godot unity blender generator prop spooky halloween christmas horror scenes landscapes download free', { name: 'Asset studio', pos: '88% 50%' }],
  '/roblox-classic-clothing/': ['wearables', 'roblox', 'Swipe through clothes', 'Shirts, pants, glasses, bags and hair. Swipe right on what you like, change it and download it for Roblox.', 'shirts, pants, glasses, hair', 'clothes clothing outfit fit drip wear shirt tshirt tee hoodie sweater jacket jeans trousers skirt shorts accessory sunglasses goggles headphones earrings necklace bag backpack purse template classic kimiland fashion dress swipe store merch', { name: 'Wearables', pic: '/static/grug/app/swipe.webp' }],
  '/asset-studio/characters/': ['people', 'people', 'Make a person', 'Body, face, hair and clothes: a whole person for your game, in PS1 style or detailed.', 'people, face, hair, body', 'grugsapiens human man woman guy girl boy npc villager knight caveman character creator body head sliders ps1 realistic rig humanoid', {}],
  '/character/stylized/': ['stylized', 'people', 'A cartoony character', 'Build a stylized character: face, hair and outfit, ready for your game.', 'cartoony, face, outfit', 'cartoon stylised toon cute chibi character creator maker anime mii', { name: 'Stylized characters', pos: '14% 50%' }],
  '/avatar-maker/': ['avatar', 'people', 'A blocky avatar, R6 or R15', 'Make a blocky avatar with a face, hair, outfit and accessories, and save it as your own file.', 'avatar, R6, R15, outfit', 'roblox avatar r6 r15 character blocky skin face hair hat outfit rig noob bacon dress up profile picture pfp', { name: 'Avatar Maker', group2: 'roblox' }],
  '/minecraft-skins/': ['skins', 'minecraft', 'Swipe through skins', 'Swipe through Minecraft skins, change the one you like and download it, one by one or as a pack.', 'skins, packs, HD', 'skin minecraft player character steve alex slim 64x64 128x128 hd outfit skinpack knight soldier girl boy aesthetic', {}],
  '/skins/': ['roblox-to-minecraft', 'minecraft', 'Your avatar as a skin', 'Type your Roblox username and download your avatar as a Minecraft skin.', 'Roblox avatar, skin, converter', 'convert converter roblox to minecraft skin username import transfer avatar turn into change', { group2: 'roblox' }],
  '/mcskins/#/servers': ['servers', 'minecraft', 'Find a server to join', 'Look through Minecraft servers and find one to play on.', 'servers, multiplayer', 'server ip address join multiplayer online friends survival pvp smp skyblock list play', {}],
  '/mcskins/#/capes': ['capes', 'minecraft', 'Look at capes', 'Look through Minecraft capes and see them on a skin.', 'capes', 'cape cloak elytra wings back', {}],
  '/pack-shack/animals/pets/': ['pets', 'minecraft', 'Dress up your pets', 'Give the pets in Minecraft a new look and put it in your own resource pack.', 'pets, cats, animals', 'pet cat dog wolf fox parrot axolotl panda animal cute mob creature puppy kitty kitten', { name: 'Minecraft pets' }],
  '/pack-shack/animals/horses/': ['horses', 'minecraft', 'A new coat for your horse', 'Change the look of the horses in Minecraft and put them in your own resource pack.', 'horses, animals', 'horse pony unicorn donkey mule zebra ride animal mob stallion', {}],
  '/pack-shack/animals/wolf-armor/': ['wolf-armor', 'minecraft', 'Armor for your wolf', 'Design the armor your Minecraft wolf wears.', 'wolf, dog, armor', 'wolf dog armour puppy husky armadillo collar vest', {}],
  '/pack-shack/animals/horse-armor/': ['horse-armor', 'minecraft', 'Armor for your horse', 'Design the armor your Minecraft horse wears.', 'horse, armor', 'horse armour barding knight saddle ride', {}],
  '/pack-shack/held-items/swords-and-tools/': ['swords', 'minecraft', 'Swords, axes and pickaxes', 'Pick a sword, axe, pickaxe, shovel or hoe, change it and use it in Minecraft.', 'swords, axes, pickaxes', 'sword blade katana axe pickaxe pick shovel hoe mace tool weapon hammer scythe spear diamond netherite pvp texture', {}],
  '/pack-shack/guns-and-bows/weapon-maker/': ['guns', 'minecraft', 'Guns, bows and crossbows', 'Turn the bow and the crossbow in Minecraft into the weapon you want.', 'guns, bows, crossbows', 'gun rifle pistol sniper shotgun bow arrow crossbow blaster weapon shoot shooter ranged', {}],
  '/pack-shack/shields/shield-maker/': ['shields', 'minecraft', 'Your own shield', 'Design a shield and hold it in Minecraft.', 'shields', 'shield block defend knight banner crest guard protection', {}],
  '/pack-shack/fire-wands/wand-maker/': ['flint-and-steel', 'minecraft', 'A new fire starter', 'Turn flint and steel into a wand, a torch or something stranger.', 'fire, wands', 'flint steel fire wand lighter torch magic staff burn portal match flame', {}],
  '/pack-shack/clocks/compass-and-clock-maker/': ['compass', 'minecraft', 'A compass and a clock', 'Make a compass and a clock that turn in 3D in your hand.', 'compass, clock', 'compass clock watch time needle direction pocket watch navigation', {}],
  '/pack-shack/clocks/totem-maker/': ['totems', 'minecraft', 'You, as a totem', 'Turn your own character into your totem of undying.', 'totems', 'totem undying statue death save figure idol revive', {}],
  '/pack-shack/worn/armor/': ['armor', 'minecraft', 'Armor and trims', 'Design the armor you wear in Minecraft, trims and all.', 'armor, trims', 'armour helmet chestplate leggings boots diamond netherite trim knight wear protection set', { name: 'Minecraft armor' }],
  '/pack-shack/headpieces/headpiece-maker/': ['headpieces', 'minecraft', '3D hats for your head', 'Make a 3D headpiece and wear it in place of the carved pumpkin.', 'hats, crowns, helmets', 'hat crown helmet head headpiece cap horns halo mask pumpkin wear headwear', {}],
  '/pack-shack/home/paintings/': ['paintings', 'minecraft', 'Your pictures on the wall', 'Put your own pictures in the paintings of Minecraft.', 'paintings, pictures', 'painting picture art wall frame photo poster image canvas decoration', {}],
  '/pack-shack/home/shulker-boxes/': ['shulker', 'minecraft', 'Better looking boxes', 'Give your shulker boxes a new look.', 'boxes, storage', 'shulker box chest storage crate container inventory', {}],
  '/pack-shack/home/beds/': ['beds', 'minecraft', '3D beds', 'Make a 3D bed for your Minecraft house.', 'beds, home', 'bed sleep bedroom furniture blanket pillow home house decoration', {}],
  '/papercraft/': ['papercraft', 'crafts', 'A paper figure of your skin', 'Turn a Minecraft skin into a paper figure you print, cut out and fold.', 'print, paper, skin', 'papercraft paper craft print cut fold toy figure cubeecraft minecraft skin template pdf', { group2: 'minecraft' }],
  '/roblox-skyboxes/': ['skyboxes', 'roblox', 'A sky for your game', 'Pick a sky for your Roblox game, change it and save it.', 'sky, night, space', 'skybox sky clouds sunset stars space galaxy night day aurora moon sun background environment lighting', {}],
  '/level-editor/': ['level', 'worlds', 'Build a level, walk in it', 'Draw walls on a grid, drop in doors, enemies and loot, and walk through it in 3D while you build.', 'levels, dungeons, maps', 'level map editor dungeon maze fps game doom wolfenstein walls rooms design enemies build', { pos: '60% 50%' }],
  '/roblox-classic-clothing/?kind=faces&view=browse': ['faces', 'roblox', 'A face for your character', 'Make a face for your Roblox character and save it as a decal.', 'faces, decals', 'face decal eyes mouth smile expression freckles beard makeup head emotion', { pos: '20% 50%' }],
  '/roblox-custom-belt-maker/': ['belts', 'roblox', 'Belts with your own buckle', 'Design a belt with fabric patterns and a shaped buckle, see it on a character and save the 3D model.', 'belts, buckles', 'belt buckle strap waist studded western logo fabric accessory ugc fashion', { name: 'Belt Maker', shots: 0 }],
  '/photo-to-minecraft/': ['image-to-avatar', 'minecraft', 'A picture as an outfit', 'Turn a photo or a picture into a Minecraft skin or a Roblox outfit, in its colors.', 'photo, picture, outfit', 'image photo picture convert converter selfie screenshot drawing colors match skin shirt pants', { group2: 'roblox', shots: 0 }],
  '/grug-flatpack/': ['flatpack', 'models', 'Furniture for The Sims 4', 'Look through rooms and furniture, recolor them and save them for The Sims 4.', 'furniture, rooms, Sims 4', 'sims 4 furniture decor cc custom content package room sofa shelf clutter house interior', { name: 'Flatpack', shots: 0 }],
  '/sims-4-grug-decor-studio/': ['sims-decor', 'models', 'Your 3D model in The Sims 4', 'Turn your own 3D model into a decoration for The Sims 4.', 'Sims 4, decor', 'sims 4 decor decoration convert package cc custom content model import statue', { name: 'Sims 4 décor', shots: 0 }],
  '/agents/asset-studio/': ['agents', 'models', 'For Claude and Codex', 'Connect your own AI and ask it for 3D models for your game.', 'Claude, Codex, MCP', 'agent ai mcp rest api claude codex gemini cursor code developer connect', { shots: 0, pos: '78% 50%' }],
  '/book-restoration-simulator/': ['book-restoration', 'games', 'Fix up old books', 'Clean and repair worn books, then run your own little bookstore full of cats.', 'books, cats, cozy', 'book books repair restore restoration bookstore bookshop library shop store tycoon simulator cozy cosy relaxing cats kitten cafe coffee furniture decorate', { name: 'Book Restoration', pos: '50% 50%', shots: 0 }],
  '/living-wallpaper/': ['wallpaper', 'worlds', 'A landscape that lives', 'Grow mountains, lakes and blossom trees under a moving sky, and feed the creatures that live there.', 'landscape, creatures', 'wallpaper background living screensaver nature relax calm mountains lake trees creatures feed animals cozy', { pos: '35% 50%' }],
  '/minecraft-skin-renderer/': ['skin-renderer', 'minecraft', 'Pose and render your skin', 'Upload your Minecraft skin, pose it with handles, pick a block scene or a solid color, and render a picture to save as PNG.', 'skins, poses, pictures', 'minecraft skin renderer render pose poser posing editor wallpaper picture png thumbnail avatar profile transparent green screen chroma scene photo 3d viewer', { name: 'Skin Renderer', shots: 0 }],
  '/voxel-pet-maker/': ['voxel-pets', 'roblox', 'Blocky pets that move', 'Make a blocky 3D pet or a whole pack. Pick the animal, coat, hat and moves, then save it for Roblox Studio or as GLB, FBX or OBJ.', 'pets, voxel, animated', 'voxel pet blocky block animal dog cat fox dragon bunny penguin unicorn creature cute follow egg hatch simulator pack animation animated walk dance idle rig rbxmx glb fbx obj', { shots: 0 }],
  '/roblox-pet-maker/': ['pet-maker', 'roblox', 'Mix your own pet', 'Mix ears, eyes and patterns on a 3D pet, then save the model and its texture.', 'pets, 3D, simulator', 'pet simulator animal dog cat dragon bunny cube creature cute follow egg hatch mascot adopt', {}],
  '/ugc/#hair': ['hair', 'roblox', 'Cut hair in a barbershop', 'Make hair for your character in a barbershop, and save it as a 3D model.', 'hair, barber', 'hair hairstyle haircut braids ponytail afro curly long short bangs fringe wig barber salon ugc', { name: 'Hair Maker' }],
  '/ugc/#accessories': ['accessories', 'roblox', 'Glasses, bags and jewelry', 'Draw glasses, headphones, bags and jewelry in a fashion studio, and save them as 3D models.', 'glasses, bags, jewelry', 'accessory accessories glasses headphones bag purse jewelry jewellery earrings ring fashion ugc wear', { name: 'Accessory Maker' }],
  '/aquarium-studio/': ['aquarium', 'worlds', 'Plan your fish tank', 'Design your aquarium in 3D, put a landscape behind the glass and print the background in full size.', 'fish, tank, print', 'aquarium fish tank fishtank aquascape water plants underwater background terrarium coral reef decor', { name: 'Aquarium' }],
  '/diecast-diorama/': ['diecast', 'crafts', 'Scenery for your toy cars', 'Arrange a display for your diecast cars in 3D and print the scenery in its real size.', 'toy cars, print', 'diecast hot wheels matchbox car diorama display garage model miniature toy collection scenery', { name: 'Diecast diorama' }],
  '/tabletop-map-studio/': ['tabletop', 'crafts', 'Maps for game night', 'Lay out a map for your tabletop game and print it to scale.', 'maps, D&D, print', 'tabletop map dnd dungeons dragons rpg battle map grid miniatures board game wargame terrain dungeon master', { name: 'Tabletop maps' }],
  '/shoebox-habitat-studio/': ['shoebox', 'crafts', 'A habitat in a shoebox', 'Fit a habitat to your own shoebox, arrange the creatures in 3D and print it with fold tabs.', 'school, habitat, print', 'shoebox habitat diorama school project homework science animals ecosystem biome class kids', { name: 'Shoebox habitat' }],
  '/miniature-horse-tack/': ['horse-tack', 'crafts', 'Rugs for model horses', 'Measure your model horse, design a rug or a saddle pad and print the pattern in its real size.', 'model horses, print', 'horse tack breyer schleich model horse saddle pad rug blanket halter pattern sew miniature figurine', { name: 'Model horse tack' }],
  '/roblox-custom-cursor-maker/': ['cursors', 'roblox', 'A cursor for your game', 'Design a cursor and use it in your Roblox game.', 'cursors, mouse', 'cursor mouse pointer crosshair icon arrow aim hand', {}],
  '/roblox-custom-chat-ui-maker/': ['chat', 'roblox', 'Restyle the chat', 'Pick the colors, bubbles and shape of the chat in your Roblox game.', 'chat, bubbles, UI', 'chat bubble message text window ui interface gui talk style theme', { name: 'Chat Maker' }],
  '/roblox-custom-proximity-prompt-maker/': ['prompts', 'roblox', '"Press E" that looks good', 'Design the prompt players see when they walk up to something.', 'prompts, buttons, UI', 'proximity prompt press e interact button open door key hold ui gui popup', { name: 'Prompt Maker' }],
  '/roblox-custom-inventory-and-hotbar-maker/': ['inventory', 'roblox', 'Your own backpack and hotbar', 'Design the inventory and the hotbar of your Roblox game.', 'inventory, hotbar, UI', 'inventory hotbar backpack slots items toolbar bag ui gui bar storage', { name: 'Inventory Maker' }],
  '/roblox-studio-dialogue-maker/': ['dialogue', 'roblox', 'Characters that talk back', 'Write what a character says, add answers and see where each one leads.', 'dialogue, story, NPC', 'dialogue dialog talk conversation npc story quest text speech choices answers rpg', { name: 'Dialogue Maker' }],
  '/roblox-health-bar-and-nametag-maker/': ['health-bars', 'roblox', 'Health bars and nametags', 'Design the health bar and the name over a player’s head.', 'health bars, names, UI', 'health bar hp nametag name tag overhead rank level title ui gui life hearts boss', { name: 'Health bars' }],
  '/roblox-3d-shirt-maker/': ['shirts-3d', 'roblox', '3D hoodies, dresses and armor', 'Make 3D tops: pick a shape, swap the sleeves, collar and skirt, choose the cloth and colors, and save a UGC file for Roblox Studio.', '3D shirts, dresses, armor', '3d shirt clothing clothes hoodie jacket tshirt t-shirt tee sweater polo varsity bomber puffer blazer long sleeve short sleeve plaid ugc layered merch top drip dress gown sundress armor armour knight chainmail coat trench vest robe wizard cape tank crop corset hero dragon', { name: '3D Shirt Maker' }],
  '/roblox-3d-pants-maker/': ['pants-3d', 'roblox', '3D jeans, skirts and leg armor', 'Make 3D bottoms: pick a shape, change the length, cut and waist, choose the cloth and colors, and save a UGC file for Roblox Studio.', '3D pants, skirts, leg armor', '3d pants trousers clothing clothes jeans cargo joggers sweatpants chinos leather shorts skirt bottoms denim ugc layered merch drip flare flared bell bottoms wide leg leggings baggy kilt tutu pleated maxi armor armour greaves knight braces overalls', { name: '3D Pants Maker' }],
  '/roblox-custom-chain-maker/': ['chains', 'roblox', 'Your name in gold', 'Make a chain with your name, a photo or gems, and save it for Roblox.', 'chains, jewelry, bling', 'chain necklace pendant gold bling jewelry jewellery ice iced diamond gems name drip rapper medallion', { name: 'Chain Maker' }],
  '/roblox-custom-lanyard-maker/': ['lanyards', 'roblox', 'Staff passes and badges', 'Make a lanyard with a card for the staff of your Roblox group or game.', 'lanyards, badges, staff', 'lanyard badge id card staff pass employee name cafe group military police work', { name: 'Lanyard Maker' }],
  '/roblox-screen-transition-maker/': ['teleporters', 'roblox', 'Teleport pads and transitions', 'Place two teleport pads and design what the screen does in between.', 'teleporters, transitions', 'teleport teleporter pad portal transition fade screen wipe door warp loading move', { name: 'Teleport Maker' }],
  '/roblox-car-maker/': ['cars', 'roblox', 'Build a car and drive it', 'Pick a body, paint it, add parts and drive it. Then take it to your Roblox game.', 'cars, trucks, racing', 'car vehicle truck racing race drive sports coupe van suv jeep buggy automobile tuning paint wheels driving pickup', { name: 'Car Maker' }],
  '/grug-glass-kit/': ['glass', 'crafts', 'Measure windows from a photo', 'Count window panes on a photo, work out the area and make a PDF estimate.', 'windows, estimate, PDF', 'glass window pane estimate quote invoice cleaning tint film contractor measure job business area', { name: 'Glass Kit' }],
  '/roblox-to-minecraft/convert/': ['character-editor', 'legacy', 'The first skin converter', 'The earlier character editor and Roblox to Minecraft converter.', 'converter', 'roblox minecraft convert skin character editor', { shots: 0 }],
  '/mcskins/#/editor': ['skin-editor', 'legacy', 'Paint a skin by hand', 'Paint a Minecraft skin pixel by pixel.', 'skins, pixels', 'skin editor paint draw pixel minecraft edit custom', {}],
  '/ugc/': ['ugc', 'legacy', 'Hair and accessories, together', 'Make hair and accessories in one place.', 'hair, accessories', 'ugc hair accessories fashion', {}],
  '/ugc/#stuff': ['my-pieces', 'legacy', 'What you made before', 'The hair and accessories you saved on this phone.', 'saved', 'my stuff saved pieces mine library', { shots: 0 }],
  '/character/': ['wear', 'legacy', 'Try pieces on', 'Put your hair and accessories on a character.', 'try on, wear', 'wear try on character studio dress up avatar outfit', { name: 'Wear them' }]
};
const LEFT_OUT = /^(\/packs\/|\/research\/|\/gold\/|\/toolbox\/|\/wallet\/|\/my-skins\/|https?:|\/mcskins\/#\/faq|\/asset-studio\/#)/;   // not tools
const tidy = n => n.replace(/^Roblox (?=.*(Maker|faces|skyboxes))/i, '').replace(/ · WIP$/, '').replace(/^./, c => c.toUpperCase());

/* every tool in the menu, once, as the store shows it. menu: window.GRUG_MENU.sections */
let made;
export function tools(menu) {
  if (made) return made;
  const seen = new Set(), all = [];
  for (const s of menu) for (const [name, href, pic] of [...(s.services || []), ...(s.links || [])]) {
    if (LEFT_OUT.test(href) || seen.has(href)) continue; seen.add(href);
    const [id, group, line, about, tags, words, more = {}] = T[href] || [href.replace(/^\/|\/$/g, '').replace(/\W+/g, '-'), /roblox/i.test(name + href) ? 'roblox' : /pack-shack|minecraft/i.test(href) ? 'minecraft' : 'worlds', '', '', '', '', { shots: 0 }];
    const t = { id, href, pic: more.pic || pic, group, line, about, name: more.name || tidy(name), full: name, tags: tags.split(/,\s*/).filter(Boolean), pos: more.pos || '', shots: more.shots ?? 3, group2: more.group2, experimental: s.name === 'Experimental' };
    t.w = [[t.name + ' ' + name, 10], [tags, 7], [words, 5], [line, 3], [about, 1.5], [GROUPS[group][0] + ' ' + GROUPS[group][2], 2.5], [more.group2 ? GROUPS[more.group2][2] : '', 2.5]].map(([x, n]) => [split(x), n]);
    all.push(t);
  }
  return made = all;
}

/* ---------- a search that forgives ---------- */
const STOP = new Set('a an the for my me i im want wanna need to make made making maker create creating build building design get give some of in on with and or can you please something thing that it is new own custom show find how do like look looking app tool generator free online game games let us lets would could'.split(' '));
const SAME = { clothes: 'clothes shirt outfit', clothing: 'clothes shirt outfit', outfit: 'outfit clothes', drip: 'outfit chain', fit: 'outfit', dress: 'clothes outfit', merch: 'shirt', vehicle: 'car', automobile: 'car', truck: 'car', bike: 'car', dog: 'dog wolf pet', puppy: 'dog wolf pet', cat: 'cat pet', kitten: 'cat pet', animal: 'pet animal', pony: 'horse', people: 'person people', guy: 'person', human: 'person people', girl: 'person', boy: 'person', npc: 'npc person', jewellery: 'jewelry chain', jewelry: 'jewelry chain', ring: 'jewelry', bling: 'chain', necklace: 'necklace chain', gui: 'ui', interface: 'ui', hud: 'ui health hotbar', map: 'map level', world: 'world level', dungeon: 'dungeon level', weapon: 'weapon sword gun', knife: 'sword', katana: 'sword', background: 'sky wallpaper background', fish: 'aquarium', portal: 'teleport', emote: 'face', picture: 'painting', photo: 'painting photo', armour: 'armor', pfp: 'avatar', house: 'home room building', hat: 'hat crown headpiece', cap: 'hat', helmet: 'helmet armor hat', monster: 'monster prop', mc: 'minecraft', rbx: 'roblox', convert: 'converter', converter: 'converter', print: 'print paper', school: 'school shoebox', window: 'glass window' };
const root = w => w === 'glasses' || w === 'clothes' ? w : w.length > 6 && w.endsWith('ing') ? w.slice(0, -3).replace(/(.)\1$/, '$1') : w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 4 && /(ch|sh|x|ss)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w) ? w.slice(0, -1) : w;
for (const k of Object.keys(SAME)) { SAME[root(k)] = SAME[k].split(' ').map(root).join(' '); }
const raw = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’™]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
export const split = s => raw(s).map(root);
// how many letters are wrong, a swap of two counting as one ("shrit")
function off(a, b, most) {
  if (Math.abs(a.length - b.length) > most) return 9;
  let p2, p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const r = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) {
      r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], p2[j - 2] + 1);
      low = Math.min(low, r[j]);
    }
    if (low > most) return 9; p2 = p; p = r;
  }
  return p[b.length];
}
function near(w, x) {   // 1 the same word, less for a start of it or a typing mistake, 0 for another word
  if (w === x) return 1;
  if (w.length > 1 && x.startsWith(w)) return .55 + .35 * w.length / x.length;
  if (w.length > 5 && w.startsWith(x) && x.length > 4) return .6;
  if (w.length === 3 && x.length === 3) return w !== x && [...w].sort().join('') === [...x].sort().join('') ? .55 : 0;   // "cra"
  const most = w.length > 7 ? 2 : w.length > 3 ? 1 : 0; if (!most) return 0;
  const n = off(w, x, most); return n <= most && x.length > 3 ? .72 - n * .14 : 0;
}
export const wordsOf = q => { const a = raw(q), b = a.filter(w => !STOP.has(w)); return b.length ? b : a; };
/* the tools that fit what was typed, best first: [{ t, s }]. last word half typed is fine */
export function find(q, list) {
  const ask = wordsOf(q); if (!ask.length) return [];
  const out = [];
  for (const t of list) {
    let sum = 0, hit = 0, own = 0;
    for (const w of ask) {
      let best = 0, most = 0;
      const r = root(w), tries = [[r, 1], ...(r === w ? [] : [[w, .95]]), ...(SAME[r] || '').split(' ').filter(x => x && x !== r).map(x => [x, .8])];
      for (const [v, k] of tries) for (const [words, n] of t.w) for (const x of words) { const c = near(v, x); if (c && c * n * k > best) { best = c * n * k; most = n; } }
      if (best > 1) { hit++; if (most !== 2.5 && !/^(minecraft|roblox|mc|rbx)$/.test(w)) own = 1; } sum += best;
    }
    if (hit) out.push({ t, s: sum / ask.length * (.35 + .65 * hit / ask.length) * (t.group === 'legacy' ? .6 : 1), hit, own });
  }
  out.sort((a, b) => b.s - a.s);
  const top = out[0]?.s || 0, own = out.some(o => o.own);   // "pickaxe for minecraft": not everything for Minecraft
  return out.filter(o => o.s > 1.1 && o.s > top * .45 && (o.own || !own));
}

/* What goes with it: the tools to make something with next, best first. src: { group, id, words } is what somebody just found or made (words: split() of what
   it is). It goes by the list above and nothing else, so a new tool joins by itself: the same platform counts most, then shared tags and search words, then
   WITH, what people usually want beside it. Finished tools come before Experimental ones, legacy never */
const WITH = { minecraft: 'sword armor pet shield totem horse', roblox: 'avatar hair face shirt pet sky', people: 'shirt hair room level avatar', models: 'room person level landscape monster', worlds: 'prop monster person level', crafts: 'skin sword map' };
const LOOSE = new Set(['people', 'models', 'worlds']);   // 3D for any engine
export function next(src, list, n = 3) {
  const words = new Set(src.words || []), g = src.group, pool = list.filter(t => t.id !== src.id && t.group !== 'legacy' && t.line);
  const names = t => new Set(t.w[0][0].filter(w => !/^(minecraft|roblox)$/.test(w))).size;
  const own = t => t.w[0][0].concat(t.w[1][0]), kin = t => t.group === g || t.group2 === g ? 3 : LOOSE.has(g) && LOOSE.has(t.group) ? 2.4 : 0, wished = new Map();
  split(WITH[g] || WITH.models).forEach((w, k) => {   // each wish has one tool: the one that is most about it ("armor" is armor, not horse armor)
    const best = pool.filter(t => kin(t) && !wished.has(t) && own(t).includes(w)).sort((a, b) => b.w[0][0].includes(w) - a.w[0][0].includes(w) || names(a) - names(b))[0];
    if (best) wished.set(best, 2.6 - k * .2);
  });
  return pool.map(t => {
    const all = new Set([...own(t), ...t.w[2][0]]); let both = 0;
    for (const w of words) if (all.has(w) && !/^(minecraft|roblox|3d|free|model|download|skin|avatar|armor)$/.test(w)) both++;
    return { t, s: kin(t) + Math.min(1.5, both * .4) + (wished.get(t) || 0) - (t.experimental ? 1.3 : 0) };
  }).filter(o => o.s >= 2.4).sort((a, b) => b.s - a.s).slice(0, n).map(o => o.t);
}
