/* The storefront's menu (the owner's call, December 2026): the button at the right of the top bar opens a full-screen sheet
   with the site's sections stacked one under another: Asset studio, Characters, Minecraft, Roblox (coming soon, greyed out), Sketch, Games,
   Asset packs, More, then Legacy (pages that were replaced and stay up). The sections are MENU below: change them here and every page that loads this file changes with it.
   A page needs, in its top bar, <button class="gm-open" …> (see index.html), and in <head>:
     <link rel="stylesheet" href="/static/grug/menu.css">   <script src="/static/grug/menu.js" defer></script>
   It also puts the owner's Discord, YouTube and Instagram in the bar, before the rest of .g-nav-links: SOCIAL below,
   and the chatbot's button next to them: CHAT. A phone's bar has no room for the icons, so there they are at the top of the opened menu.
   Games is one link, to the itch.io profile (the owner's call); a tile can also carry a picture's address in place of an icon.
   The people maker's name comes from src/brand/creator_name.py. Asset packs open /packs/ on a category (#characters, #accessories…, read there). */
(function () {
  var MENU = [
    { name: 'Asset studio', icon: 'chest', accent: 'yellow', types: true, links: [
      ['Find a 3D model', '/asset-studio/', '/static/grug/menu-previews/find.webp'],
      ['Treasure', '/asset-studio/#search-treasure', '/static/grug/menu-previews/treasure.webp'],
      ['Gems', '/asset-studio/#search-gems-and-crystals', '/static/grug/menu-previews/gems.webp'],
      ['Game room', '/asset-studio/#search-everything&type=game-room', '/static/grug/menu-previews/game-room.webp']] },
    { name: 'Characters', icon: 'people', accent: 'green', links: [
      ['GrugSapiens™', '/asset-studio/characters/', '/static/grug/menu-previews/grugsapiens.webp'],
      ['Stylized creator', '/avatar/classic/', '/static/grug/menu-previews/stylized-classic.webp']] },
    // small: a picture with the name beside it. The lines come from src/brand/makers.txt
    { name: 'Pack Shack', icon: 'shop', accent: 'orange', small: '/pack-shack/', links: [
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
    { name: 'Minecraft skins', icon: 'cube', accent: 'lime', links: [
      ['Roblox to Minecraft', '/skins/', '/static/grug/menu-previews/roblox-minecraft.webp'],
      ['Skins', '/mcskins/', '/static/grug/menu-previews/skins.webp'],
      ['Skin editor', '/mcskins/#/editor', '/static/grug/menu-previews/skin-editor.webp'],
      ['Servers', '/mcskins/#/servers', '/static/grug/menu-previews/servers.webp'],
      ['Capes', '/mcskins/#/capes', '/static/grug/menu-previews/capes.webp'],
      ['Questions', '/mcskins/#/faq', '/static/grug/menu-previews/questions.webp']] },
    { name: 'Roblox', icon: 'brick_wall', soon: true },
    { name: 'Sketch', icon: 'pencil', accent: 'pink', links: [
      ['Make hair and accessories', '/ugc/', '/static/grug/menu-previews/make-hair.webp'],
      ['My pieces', '/ugc/#stuff', '/static/grug/menu-previews/my-pieces.webp'],
      ['Wear them', '/character/', '/static/grug/menu-previews/wear.webp']] },
    { name: 'Games', icon: 'controller', accent: 'blue', links: [
      ['Grug Digital on itch.io', 'https://polysw.itch.io/', '/static/grug/menu-previews/games.webp']] },
    { name: 'Asset packs', icon: 'box', accent: 'teal', links: [
      ['All packs', '/packs/', '/static/grug/menu-previews/packs.webp'],
      ['Characters', '/packs/#characters', '/static/grug/menu-previews/pack-characters.webp'],
      ['Hats', '/packs/#accessories', '/static/grug/menu-previews/hats.webp'],
      ['Pets', '/packs/#pets', '/static/grug/menu-previews/pets.webp'],
      ['Kits', '/packs/#kits', '/static/grug/menu-previews/kits.webp']] },
    { name: 'More', icon: 'star', accent: 'purple', links: [
      ['Grug Gold', '/gold/', '/static/grug/menu-previews/gold.webp'],
      ['Tools', '/toolbox/', '/static/grug/menu-previews/tools.webp'],
      ['Wallet', '/wallet/', '/static/grug/menu-previews/wallet.webp'],
      ['Discord', 'https://discord.gg/3ENePvNGJy', '/static/grug/menu-previews/discord.webp'],
      ['itch.io', 'https://polysw.itch.io/', '/static/grug/menu-previews/itch.webp']] },
    // pages that aren't finished yet; only the owner moves one out of here
    // small: true is the same small pictures as Pack Shack's, without an Open button. The lines come from src/brand/experimental.txt
    { name: 'Experimental', icon: 'beaker', accent: 'red', small: true, links: [
      // experimental: src/brand/makers.py
      ['Roblox skyboxes', '/roblox-skyboxes/', '/static/grug/experimental/roblox-skyboxes.webp'],
      ['Level editor', '/level-editor/', '/static/grug/experimental/level-editor.webp'],
      ['Roblox faces', '/roblox-faces/', '/static/grug/experimental/roblox-faces.webp']
      // /experimental
    ].concat([
      // Menu-only experiment: do not add to the public homepage or directory.
      ['Aquarium Studio', '/aquarium-studio/', '/aquarium-studio/menu-preview.svg'],
      ['Diecast Diorama Studio', '/diecast-diorama/', '/diecast-diorama/menu-preview.webp'],
      ['Miniature horse tack', '/miniature-horse-tack/', '/miniature-horse-tack/menu-preview.webp']
    ]) },
    { name: 'Legacy', icon: 'clock', accent: 'ink', links: [
      ['Character editor', '/roblox-to-minecraft/convert/', '/static/grug/menu-previews/legacy.webp']] }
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
  // Each group starts with its own filter. Treasure, Gems and Game room already have large links.
  // Name, Asset Studio type and zero-based cell in the 8 by 8 sheet of catalog previews.
  var STUDIO_TYPES = [
    [
      ['Scenes', 'scenes', 0],
      ['Rooms', 'rooms', 1],
      ['Landscapes', 'landscapes', 2]
    ],
    [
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
      ['Farm crops', 'farm-crops', 25]
    ],
    [
      ['Weapons and tools', 'weapons-and-tools', 26],
      ['Swords', 'swords', 27],
      ['Shields', 'shields', 28]
    ],
    [
      ['Fantasy', 'fantasy', 29],
      ['Monsters', 'monsters', 30],
      ['Potions', 'potions', 31],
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
  function studioTypes() {
    var here = location.pathname + location.hash;
    return '<div class="gm-types">' + STUDIO_TYPES.map(function (group) {
      return '<div class="gm-type-group" role="group" aria-label="' + esc(group[0][0]) + '">' + group.map(function (t) {
        var href = '/asset-studio/#search-everything&type=' + t[1];
        var pos = '--gm-x:' + (t[2] % 8) + ';--gm-y:' + Math.floor(t[2] / 8);
        return '<a class="gm-tile gm-type" href="' + esc(href) + '"' + (here === href ? ' aria-current="page"' : '') + '>' +
          '<span class="gm-type-pic" aria-hidden="true" style="' + pos + '"></span><b>' + esc(t[0]) + '</b></a>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function tile(l, small) {
    var here = location.pathname + location.hash;
    var out = /^https:/.test(l[1]), pic = /^(https:|\/)/.test(l[2]);
    var on = !out && here === l[1];
    var attrs = small ? 'width="315" height="250"' : 'width="400" height="150" loading="lazy" decoding="async"';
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
        return '<section class="gm-sec' + (s.small ? ' gm-small' : '') + '" data-g-accent="' + s.accent + '"><h2><span class="gm-ic"><i data-g-icon="' + s.icon + '"></i></span>' + esc(s.name) + (typeof s.small === 'string' ? '<a class="g-btn g-btn--sm gm-all" href="' + s.small + '" aria-label="Open ' + esc(s.name) + '">Open</a>' : '') + '</h2><div class="gm-grid">' + s.links.map(function (l) { return tile(l, s.small); }).join('') + '</div>' + (s.types ? studioTypes() : '') + '</section>';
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
  function wire() {
    [].forEach.call(document.querySelectorAll('.g-nav-links'), function (bar) {
      if (bar.querySelector('.gm-open') && !bar.querySelector('.gm-social')) {
        bar.insertAdjacentHTML('afterbegin', social() + chat());
        if (window.GRUG && GRUG.hydrate) GRUG.hydrate(bar);
      }
    });
    var btns = [].slice.call(document.querySelectorAll('.gm-open'));
    if (!btns.length) return;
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
        d.addEventListener('click', function (e) { if (e.target.closest('a')) setTimeout(close, 0); });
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
    document.addEventListener('keydown', function (e) {
      if (!d || d.hidden) return;
      if (e.key === 'Escape') return close();
      if (e.key === 'Tab') {   // keep the keyboard inside the sheet
        var f = d.querySelectorAll('a[href],button'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('hashchange', close);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
