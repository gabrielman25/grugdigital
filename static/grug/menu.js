/* The storefront's menu (the owner's call, December 2026): the button at the right of the top bar opens a full-screen sheet
   with sections stacked one under another. MENU sets their order. The Studio and Pack Shack lists are grouped below.
   A page needs, in its top bar, <button class="gm-open" …> (see index.html), and in <head>:
     <link rel="stylesheet" href="/static/grug/menu.css">   <script src="/static/grug/menu.js" defer></script>
   It also puts the owner's Discord, YouTube and Instagram in the bar, before the rest of .g-nav-links: SOCIAL below,
   and the chatbot's button next to them: CHAT. A phone's bar has no room for the icons, so there they are at the top of the opened menu.
   Games is one link, to the itch.io profile (the owner's call); a tile can also carry a picture's address in place of an icon.
   The people maker's name comes from src/brand/creator_name.py. Asset packs open /packs/ on a category (#characters, #accessories…, read there). */
(function () {
  var MENU = [
    // the start: what is it for? Each opens the Tools page already filtered (static/grug/finder.js). December 30, 2026
    { name: 'What do you want to make?', icon: 'magnifying_glass', accent: 'lime', small: true, doors: [   // doors, not links: the phone app's Make sheet lists links, and has its own start
      ['For Roblox', '/toolbox/?for=roblox', '/static/grug/menu-previews/avatar-maker.webp'],
      ['For Minecraft', '/toolbox/?for=minecraft', '/static/grug/menu-previews/roblox-minecraft.webp'],
      ['For Unity, Godot, Unreal', '/toolbox/?for=engine', '/static/grug/menu-previews/grugsapiens.webp'],
      ['To print and craft', '/toolbox/?for=print', '/static/pack-shack/pics/makers/papercraft.webp'],
      ['For your business', '/toolbox/?for=business', '/static/grug/menu-previews/wallet.webp']] },
    { name: 'Asset packs', icon: 'box', accent: 'teal', all: '/packs/', cover: '/static/grug/menu-previews/packs.webp', links: [
      ['Characters', '/packs/#characters', '/static/grug/menu-previews/pack-characters.webp'],
      ['Hats and hair', '/packs/#accessories', '/static/grug/menu-previews/hats.webp'],
      ['Pets', '/packs/#pets', '/static/grug/menu-previews/pets.webp'],
      ['Props', '/packs/#kits', '/static/grug/menu-previews/kits.webp'],
      ['Textures and UI', '/packs/#textures', '/static/grug/menu-previews/game-room.webp']] },
    { name: 'Asset studio', icon: 'chest', accent: 'yellow', types: true, links: [
      ['Find a 3D model', '/asset-studio/', '/static/grug/menu-previews/find.webp'],
      ['Characters', '/asset-studio/#search-everything&type=people', '/static/grug/menu-previews/featured-people.webp'],
      ['Monsters', '/asset-studio/#search-everything&type=monsters', '/static/grug/menu-previews/featured-monsters.webp'],
      ['Cats', '/asset-studio/#search-everything&type=cats', '/static/grug/menu-previews/featured-cats.webp'],
      ['Landscapes', '/asset-studio/#search-everything&type=landscapes', '/static/grug/menu-previews/featured-landscapes.webp'],
      ['Roblox Wearables', '/roblox-classic-clothing/', '/avatar-maker/engines/classic-shirt.webp'],
      ['Connect your AI', '/agents/asset-studio/', '/static/grug/menu-previews/connect-your-ai.webp']] },
    { name: 'Characters', icon: 'people', accent: 'pink', links: [
      ['GrugSapiens™', '/asset-studio/characters/', '/static/grug/menu-previews/grugsapiens.webp'],
      ['Stylized Character Creator', '/character/stylized/', '/static/grug/menu-previews/stylized-creator.webp'],
      ['Avatar Maker R6/R15', '/avatar-maker/', '/static/grug/menu-previews/avatar-maker.webp'],
      ['Minecraft Skins', '/minecraft-skins/', '/static/grug/menu-previews/skins.webp']] },
    { name: 'Pack Shack', icon: 'shop', accent: 'orange', small: true, all: '/pack-shack/', services: [
      ['Roblox to Minecraft', '/skins/', '/static/grug/menu-previews/roblox-minecraft.webp'],
      ['Servers', '/mcskins/#/servers', '/static/grug/menu-previews/servers.webp'],
      ['Capes', '/mcskins/#/capes', '/static/grug/menu-previews/capes.webp'],
      ['Questions', '/mcskins/#/faq', '/static/grug/menu-previews/questions.webp']
    ], links: [
      // makers: src/brand/makers.py
      ['Pets', '/pack-shack/animals/pets/', '/static/pack-shack/pics/makers/pets.webp'],
      ['Horses', '/pack-shack/animals/horses/', '/static/pack-shack/pics/makers/horses.webp'],
      ['Wolf armor', '/pack-shack/animals/wolf-armor/', '/static/pack-shack/pics/makers/wolf-armor.webp'],
      ['Horse armor', '/pack-shack/animals/horse-armor/', '/static/pack-shack/pics/makers/horse-armor.webp'],
      ['Swords and tools', '/pack-shack/held-items/swords-and-tools/', '/static/pack-shack/pics/makers/swords-and-tools.webp'],
      ['Guns and bows', '/pack-shack/guns-and-bows/weapon-maker/', '/static/pack-shack/pics/makers/guns-and-bows.webp'],
      ['Shields', '/pack-shack/shields/shield-maker/', '/static/pack-shack/pics/makers/shields.webp'],
      ['Flint and steel', '/pack-shack/fire-wands/wand-maker/', '/static/pack-shack/pics/makers/flint-and-steel.webp'],
      ['Compass and clock', '/pack-shack/clocks/compass-and-clock-maker/', '/static/pack-shack/pics/makers/compass-and-clock.webp'],
      ['Totems', '/pack-shack/clocks/totem-maker/', '/static/pack-shack/pics/makers/totems.webp'],
      ['Armor', '/pack-shack/worn/armor/', '/static/pack-shack/pics/makers/armor.webp'],
      ['Headpieces', '/pack-shack/headpieces/headpiece-maker/', '/static/pack-shack/pics/makers/headpieces.webp'],
      ['Paintings', '/pack-shack/home/paintings/', '/static/pack-shack/pics/makers/paintings.webp'],
      ['Shulker boxes', '/pack-shack/home/shulker-boxes/', '/static/pack-shack/pics/makers/shulker-boxes.webp'],
      ['Beds', '/pack-shack/home/beds/', '/static/pack-shack/pics/makers/beds.webp'],
      ['Papercraft', '/papercraft/', '/static/pack-shack/pics/makers/papercraft.webp']
      // /makers
    ] },
    { name: 'Games', icon: 'controller', accent: 'blue', links: [
      // games: src/brand/makers.py
      ['Book Restoration Simulator', '/book-restoration-simulator/', '/static/grug/games/book-restoration-simulator.webp']
      // /games
    ].concat([
      ['Games on itch.io', 'https://polysw.itch.io/', '/static/grug/menu-previews/games.webp']]) },
    { name: 'Grug Research', icon: 'book', accent: 'lime', all: '/research/', links: [
      ['Google Trends research', '/research/market-opportunities/', '/static/grug/menu-previews/research-trends.webp'],
      ['Roblox face IDs', '/research/roblox-image-and-decal-ids/', '/static/grug/menu-previews/research-faces.webp'],
      ['Lobby graphics', '/research/lobby-graphics-retry/', '/static/grug/menu-previews/research-lobby.webp'],
      ['HD skin conversion', '/research/minecraft-skin-hd-detail/', '/static/grug/menu-previews/research-skins.webp']] },
    { name: 'More', icon: 'star', accent: 'purple', links: [
      ['Grug Gold', '/gold/', '/static/grug/menu-previews/gold.webp'],
      ['All tools', '/toolbox/', '/static/grug/menu-previews/tools.webp'],
      ['My skins', '/my-skins/', '/static/grug/menu-previews/my-skins.webp'],
      ['Wallet', '/wallet/', '/static/grug/menu-previews/wallet.webp'],
      ['Discord', 'https://discord.gg/3ENePvNGJy', '/static/grug/menu-previews/discord.webp'],
      ['itch.io', 'https://polysw.itch.io/', '/static/grug/menu-previews/itch.webp']] },
    // pages that aren't finished yet; only the owner moves one out of here
    // Keep the generated rows between the markers. Menu-only entries follow them.
    { name: 'Experimental', icon: 'beaker', accent: 'red', small: true, links: [
      // experimental: src/brand/makers.py
      ['Roblox skyboxes', '/roblox-skyboxes/', '/static/grug/experimental/roblox-skyboxes.webp'],
      ['Minecraft Skin Renderer', '/minecraft-skin-renderer/', '/static/grug/experimental/minecraft-skin-renderer.webp'],
      ['Voxel Pet Maker', '/voxel-pet-maker/', '/static/grug/experimental/voxel-pet-maker.webp'],
      ['Level editor', '/level-editor/', '/static/grug/experimental/level-editor.webp'],
      ['Roblox faces', '/roblox-classic-clothing/?kind=faces&view=browse', '/static/grug/experimental/roblox-faces.webp'],
      ['Roblox 3D Shirt Maker', '/roblox-3d-shirt-maker/', '/static/grug/experimental/roblox-3d-shirt-maker.webp'],
      ['Roblox 3D Pants Maker', '/roblox-3d-pants-maker/', '/static/grug/experimental/roblox-3d-pants-maker.webp'],
      ['Living wallpaper', '/living-wallpaper/', '/static/grug/experimental/living-wallpaper.webp'],
      ['Roblox Custom Belt Maker · WIP', '/roblox-custom-belt-maker/', '/static/grug/experimental/roblox-custom-belt-maker.webp'],
      ['GRÜG FLATPACK · Experimental', '/grug-flatpack/', '/static/grug/experimental/grug-flatpack.webp'],
      ['Shardwild', '/shardwild/', '/static/grug/experimental/shardwild.webp'],
      ['Image to avatar', '/photo-to-minecraft/', '/static/grug/experimental/image-to-avatar.webp'],
      ['Gacha Club to avatar', '/gacha-to-minecraft/', '/static/grug/experimental/gacha-to-minecraft.webp']
      // /experimental
    ].concat([
      ['Roblox Pet Maker', '/roblox-pet-maker/', '/static/grug/experimental/roblox-pet-maker.webp'],
      ['Hair editor', '/ugc/#hair', '/static/grug/menu-previews/hair-editor.webp'],
      ['Accessory editor', '/ugc/#accessories', '/static/grug/menu-previews/accessory-editor.webp'],
      ['Aquarium Studio', '/aquarium-studio/', '/aquarium-studio/menu-preview.svg'],
      ['Diecast Diorama Studio', '/diecast-diorama/', '/diecast-diorama/menu-preview.webp'],
      ['Tabletop Map Studio · WIP', '/tabletop-map-studio/', '/tabletop-map-studio/menu-preview.webp'],
      ['Shoebox Habitat Studio · WIP', '/shoebox-habitat-studio/', '/shoebox-habitat-studio/menu-preview.webp'],
      ['Grug Décor Studio for The Sims 4 · WIP', '/sims-4-grug-decor-studio/', '/static/grug/experimental/sims-4-grug-decor-studio.webp'],
      ['Miniature horse tack', '/miniature-horse-tack/', '/miniature-horse-tack/menu-preview.webp'],
      ['Roblox Cursor Maker', '/roblox-custom-cursor-maker/', '/roblox-custom-cursor-maker/menu-preview.webp'],
      ['Roblox Chat UI Maker', '/roblox-custom-chat-ui-maker/', '/roblox-custom-chat-ui-maker/menu-preview.webp'],
      ['Roblox Proximity Prompt Maker', '/roblox-custom-proximity-prompt-maker/', '/roblox-custom-proximity-prompt-maker/menu-preview.webp'],
      ['Roblox Inventory & Hotbar Maker', '/roblox-custom-inventory-and-hotbar-maker/', '/roblox-custom-inventory-and-hotbar-maker/menu-preview.webp'],
      ['Roblox Dialogue Maker', '/roblox-studio-dialogue-maker/', '/roblox-studio-dialogue-maker/menu-preview.webp'],
      ['Roblox Health Bar & Nametag Maker', '/roblox-health-bar-and-nametag-maker/', '/roblox-health-bar-and-nametag-maker/menu-preview.webp'],
      ['Roblox Chain Maker', '/roblox-custom-chain-maker/', '/roblox-custom-chain-maker/menu-preview.webp'],
      ['Roblox Lanyard Maker', '/roblox-custom-lanyard-maker/', '/roblox-custom-lanyard-maker/menu-preview.webp'],
      ['Roblox Screen Transition & Teleporter Maker', '/roblox-screen-transition-maker/', '/roblox-screen-transition-maker/menu-preview.webp'],
      ['Roblox Car Maker', '/roblox-car-maker/', '/roblox-car-maker/menu-preview.webp'],
      ['Grug Glass Kit', '/grug-glass-kit/', '/grug-glass-kit/menu-preview.webp']
    ]) },
    { name: 'Legacy', icon: 'clock', accent: 'ink', links: [
      ['Older skin converter', '/roblox-to-minecraft/convert/', '/static/grug/menu-previews/legacy.webp'],
      ['Skin editor', '/mcskins/#/editor', '/static/grug/menu-previews/skin-editor.webp']] },
    { name: 'Archive', icon: 'folder_open', accent: 'ink', links: [
      ['Make hair and accessories', '/ugc/', '/static/grug/menu-previews/make-hair.webp'],
      ['My pieces', '/ugc/#stuff', '/static/grug/menu-previews/my-pieces.webp'],
      ['Wear them', '/character/', '/static/grug/menu-previews/wear.webp']] }
  ];
  // the chatbot's button, right after those icons in the top bar (the owner's call): her face alone where there is no room
  var CHAT = ['Talk to Megan', '/asset-studio/#ask', '/static/grug/tools/megan-head-'];
  // the owner's own pages, as icons in the top bar (one color, the marks from simple-icons, CC0)
  var SOCIAL = [
    ['Discord', 'https://discord.gg/3ENePvNGJy', 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'],
    ['YouTube', 'https://www.youtube.com/@PolySwitchOfficial', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
    ['Instagram', 'https://www.instagram.com/grugdigital', 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077']
  ];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // The first entry names the group. The People filter is featured as Characters.
  // Integers refer to cells in the eight-column sheet of Grug catalog renders.
  var STUDIO_TYPES = [
    [
      ['Scenes', 'scenes', 0],
      ['Rooms', 'rooms', 1],
      ['Doors', 'doors', 3]
    ],
    [
      ['People', 'people', 4],
      ['Humans', 'humans', 5],
      ['Fantasy people', 'fantasy-people', 6],
      ['Cartoony', 'cartoony', 7]
    ],
    [
      ['Home', 'home', 8],
      ['Furniture', 'furniture', 9],
      ['Lights', 'lights', 10],
      ['Kitchen and bathroom', 'kitchen-and-bathroom', 11],
      ['Posters and frames', 'posters-and-frames', 12],
      ['Desk globes', 'desk-globes', 13],
      ['Household', 'household', 14],
      ['Fixtures', 'fixtures', 15],
      ['Outdoors', 'outdoors', 16]
    ],
    [
      ['Nature', 'nature', 17],
      ['Trees', 'trees', 18],
      ['Terrain', 'terrain', 19],
      ['Flowers', 'flowers', 20],
      ['Rocks and ores', 'rocks-and-ores', 21],
      ['Fruit trees', 'fruit-trees', 22],
      ['Leafy plants', 'leafy-plants', 23],
      ['Vegetable garden', 'vegetable-garden', 24],
      ['Farm crops', 'farm-crops', 25],
      ['Cats', 'cats', 'cats']
    ],
    [
      ['Weapons and tools', 'weapons-and-tools', 26],
      ['Swords', 'swords', 27],
      ['Shields', 'shields', 28]
    ],
    [
      ['Fantasy', 'fantasy', 29],
      ['Roblox Pets', 'roblox-pets', 'roblox-pets'],
      ['Treasure', 'treasure', 'treasure'],
      ['Potions', 'potions', 31],
      ['Gems and crystals', 'gems-and-crystals', 'gems'],
      ['Dungeon and temple', 'dungeon-and-temple', 32],
      ['Keys and locks', 'keys-and-locks', 33]
    ],
    [
      ['Food and drink', 'food-and-drink', 34],
      ['Food', 'food', 35],
      ['Drinks', 'drinks', 36],
      ['Bakery', 'bakery', 37],
      ['Fruit and vegetables', 'fruit-and-vegetables', 38],
      ['Frozen food', 'frozen-food', 39],
      ['Dairy and eggs', 'dairy-and-eggs', 40],
      ['Meat and deli', 'meat-and-deli', 41],
      ['Groceries', 'groceries', 42]
    ],
    [
      ['Games and tech', 'games-and-tech', 43],
      ['Computers', 'computers', 44],
      ['Arcade', 'arcade', 45],
      ['Game room', 'game-room', 'game-room'],
      ['Toys', 'toys', 46],
      ['Electronics', 'electronics', 47]
    ],
    [
      ['Crafts', 'crafts', 48],
      ['Pottery', 'pottery', 49],
      ['Art supplies', 'art-supplies', 50],
      ['Sewing and knitting', 'sewing-and-knitting', 51],
      ['Stained glass', 'stained-glass', 52],
      ['Model kits', 'model-kits', 53],
      ['Aquariums', 'aquariums', 54]
    ],
    [
      ['Shops', 'shops', 55],
      ['Laundromat', 'laundromat', 56],
      ['Pawn shop', 'pawn-shop', 57],
      ['Post office', 'post-office', 58],
      ['Repair shop', 'repair-shop', 59],
      ['Cash registers', 'cash-registers', 60],
      ['Pharmacy', 'pharmacy', 61],
      ['Hardware', 'hardware', 62],
      ['Pets', 'pets', 63]
    ]
  ];
  function thumb(url) {
    return '<img class="gm-thumb" data-src="' + esc(url) + '" width="50" height="40" loading="lazy" decoding="async" alt="">';
  }
  function typePicture(t) {
    if (typeof t[2] === 'string') return thumb('/static/grug/menu-previews/' + t[2] + '.webp');
    var pos = '--gm-x:' + (t[2] % 8) + ';--gm-y:' + Math.floor(t[2] / 8);
    return '<span class="gm-type-pic" aria-hidden="true" style="' + pos + '"></span>';
  }
  function typeLink(t, all) {
    var href = '/asset-studio/#search-everything&type=' + t[1];
    var on = location.pathname + location.hash === href;
    return '<a class="gm-tile gm-type" href="' + esc(href) + '"' + (on ? ' aria-current="page"' : '') + '>' +
      typePicture(t) + '<b>' + esc(t[0]) + (all ? '<small>See all</small>' : '') + '</b></a>';
  }
  // Native disclosures start closed each time. Each column expands independently, in keyboard order.
  function fold(name, art, items) {
    return '<details class="gm-fold"><summary>' + art + '<b>' + esc(name) + '</b></summary>' +
      '<div class="gm-grid">' + items + '</div></details>';
  }
  function columns(groups) {
    var half = Math.ceil(groups.length / 2);
    return '<div class="gm-folds"><div>' + groups.slice(0, half).join('') +
      '</div><div>' + groups.slice(half).join('') + '</div></div>';
  }
  function studioTypes() {
    return columns(STUDIO_TYPES.map(function (group) {
      var main = group[0];
      var links = group.slice(1).map(function (t) { return typeLink(t, false); }).join('');
      if (main[1] !== 'people') links += typeLink(main, true);
      return fold(main[0], typePicture(main), links);
    }));
  }
  function tiles(links, small) {
    return links.map(function (l) { return tile(l, small); }).join('');
  }
  function makers(s) {
    // Match the actual maker addresses. A new one from makers.txt always has a place.
    var groups = [
      ['Animals', /^\/pack-shack\/animals\//, []],
      ['Weapons and tools', /^\/pack-shack\/(held-items|guns-and-bows|shields|fire-wands)\//, []],
      ['Armor and gear', /^\/pack-shack\/(clocks|worn|headpieces)\//, []],
      ['Home and crafts', /^\/(pack-shack\/home|papercraft)\//, []],
      ['More makers', /./, []]
    ];
    s.links.forEach(function (l) {
      groups.some(function (g) { if (g[1].test(l[1])) { g[2].push(l); return true; } });
    });
    return '<div data-g-accent="lime">' + fold('Minecraft Services', thumb(s.services[1][2]), tiles(s.services, true)) + '</div>' +
      columns(groups.filter(function (g) { return g[2].length; }).map(function (g) {
        return fold(g[0], thumb(g[2][0][2]), tiles(g[2], true));
      }));
  }
  function contents(s) {
    var body;
    if (s.services) body = makers(s);
    else if (s.cover) body = fold('Categories', thumb(s.cover), tiles(s.links, false));
    else body = '<div class="gm-grid">' + tiles(s.links || s.doors, s.small) + '</div>' + (s.types ? studioTypes() : '');
    if (s.all) body += '<a class="g-btn g-btn--primary gm-all" href="' + s.all + '" aria-label="See All ' +
      esc(s.name) + '">See All<i data-g-icon="arrow_right"></i></a>';
    return body;
  }
  function tile(l, small) {
    var here = location.pathname + (/for=/.test(location.search) ? location.search : '') + location.hash;
    var out = /^https:/.test(l[1]), pic = /^(https:|\/)/.test(l[2]);
    var on = !out && here === l[1];
    var attrs = (small ? 'width="315" height="250"' : 'width="400" height="150"') + ' loading="lazy" decoding="async"';
    return '<a class="gm-tile' + (pic ? ' gm-pic' : '') + '" href="' + esc(l[1]) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + (on ? ' aria-current="page"' : '') + '>' +
      (pic ? '<img data-src="' + esc(l[2]) + '" alt="" ' + attrs + ' referrerpolicy="no-referrer">' : '<i data-g-icon="' + l[2] + '"></i>') + '<b>' + esc(l[0]) + '</b></a>';
  }
  function sheet() {
    var d = document.createElement('div');
    d.className = 'gm'; d.id = 'gmenu'; d.hidden = true;
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Menu');
    d.innerHTML = '<div class="gm-top"><a href="/" aria-label="Grug Digital home"><span data-g-logo="lockup"></span></a>' + social() + '<button class="gm-close" type="button" aria-label="Close menu"><span></span><span></span></button></div>' +
      '<div class="gm-body">' + MENU.map(function (s) {
        if (s.soon) return '<section class="gm-sec gm-soon" aria-disabled="true"><h2><span class="gm-ic"><i data-g-icon="' + s.icon + '"></i></span>' + esc(s.name) + '<span class="g-pill g-pill--sm">Coming soon</span></h2></section>';
        return '<section class="gm-sec' + (s.small ? ' gm-small' : '') + '" data-g-accent="' + s.accent + '"><h2><span class="gm-ic"><i data-g-icon="' + s.icon + '"></i></span>' + esc(s.name) + '</h2>' + contents(s) + '</section>';
      }).join('') + '</div>';
    document.body.appendChild(d);
    if (window.GRUG && GRUG.hydrate) GRUG.hydrate(d);
    return d;
  }
  function social() {
    return '<div class="gm-social">' + SOCIAL.map(function (l) {
      return '<a href="' + l[1] + '" target="_blank" rel="noopener" aria-label="' + l[0] + '" title="' + l[0] + '"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + l[2] + '"/></svg></a>';
    }).join('') + '</div>';
  }
  function chat() {
    return '<a class="g-btn g-btn--ink g-btn--sm gm-chat" href="' + CHAT[1] + '" aria-label="' + CHAT[0] + '" title="' + CHAT[0] + '"><img src="' + CHAT[2] + '64.webp" srcset="' + CHAT[2] + '64.webp 2x, ' + CHAT[2] + '128.webp 4x" alt="" width="26" height="26"><b>' + CHAT[0] + '</b></a>';
  }
  // the visitor's Roblox picture, before the menu button, once there is one: the Grug Digital extension puts it in this browser, or they type their
  // name on /my-skins/ (static/grug/ext.js). It opens My skins
  function me() {
    var r = null; try { r = (JSON.parse(localStorage.getItem('grug.profile.v1') || 'null') || {}).roblox; } catch (e) {}
    var pic = r && /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(r.head || '') ? r.head : '';
    [].forEach.call(document.querySelectorAll('.g-nav-links'), function (bar) {
      var open = bar.querySelector('.gm-open'), a = bar.querySelector('.gm-me'); if (!open) return;
      if (!pic) { if (a) a.remove(); return; }
      if (!a) { a = document.createElement('a'); a.className = 'g-btn gm-me'; a.href = '/my-skins/'; a.title = 'My skins'; a.setAttribute('aria-label', 'My skins'); a.appendChild(new Image()).alt = ''; bar.insertBefore(a, open); }
      a.firstChild.src = pic;
    });
  }
  function wire() {
    [].forEach.call(document.querySelectorAll('.g-nav-links'), function (bar) {
      if (bar.querySelector('.gm-open') && !bar.querySelector('.gm-social')) {
        bar.insertAdjacentHTML('afterbegin', social() + chat());
        if (window.GRUG && GRUG.hydrate) GRUG.hydrate(bar);
      }
    });
    me(); window.addEventListener('grug:profile', me); window.addEventListener('storage', function (e) { if (e.key === 'grug.profile.v1') me(); });
    if (location.pathname === '/roblox-custom-chain-maker/' && document.body.dataset.build === 'site') {
      import('/roblox-custom-chain-maker/experimental.js');
    }
    var btns = [].slice.call(document.querySelectorAll('.gm-open'));
    if (!btns.length && !window.GrugPhone) return;
    var d = null, from = null, near = null;
    function loadPicture(im) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }
    var close = function () {
      if (!d || d.hidden) return;
      if (near) near.disconnect();
      d.hidden = true; document.documentElement.classList.remove('gm-lock');
      btns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (from) try { from.focus(); } catch (e) {}
    };
    var open = function (b) {
      if (d) d.remove();   // built fresh each time, so the page you are on is marked
      {
        d = sheet();
        d.querySelector('.gm-close').addEventListener('click', close);
        d.addEventListener('click', function (e) {
          var link = e.target.closest('a');
          if (!link) return;
          // A category chosen in the packs tray can remain active even when its URL has no hash.
          if (link.pathname === '/packs/' && location.pathname === '/packs/' && link.origin === location.origin &&
              !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && (!link.hash || link.hash === location.hash)) {
            var filter = document.querySelector('[data-cat="' + (link.hash.slice(1) || 'all') + '"]');
            if (filter) filter.click();
          }
          setTimeout(close, 0);
        });
      }
      // Load the large previews as their rows approach this scrollable sheet's viewport.
      near = window.IntersectionObserver && new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { observer.unobserve(entry.target); loadPicture(entry.target); }
        });
      }, { root: d, rootMargin: '320px 0px' });
      d.querySelectorAll('img[data-src]').forEach(function (im) {
        if (near && im.loading === 'lazy') near.observe(im);
        else loadPicture(im);
      });
      from = b; d.hidden = false; d.scrollTop = 0; document.documentElement.classList.add('gm-lock');
      btns.forEach(function (x) { x.setAttribute('aria-expanded', 'true'); });
      d.querySelector('.gm-close').focus();
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
    window.GRUG_MENU = { sections: MENU, open: open };   // the tabs on phones (phone-app.js) open the same sheet
    document.addEventListener('keydown', function (e) {
      if (!d || d.hidden) return;
      if (e.key === 'Escape') return close();
      if (e.key === 'Tab') {   // keep the keyboard inside the sheet
        var f = d.querySelectorAll('a[href],button,summary'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('hashchange', close);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
