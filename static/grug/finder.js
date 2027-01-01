/* The finder: "What do you want to make?" on the home page and on /toolbox/. THINGS is every tool in plain words: what you make, the address, a picture,
   what it is for, what you get, other words people type. x: 1 is a page from the menu's Experimental section: it stays marked on /toolbox/. x: 2 is a game, in a row of its own there. On the home page the two extra
   converters share a disclosure beside /skins/ and keep their Experimental label. Pack Shack's makers come from the menu's list (src/brand/makers.txt), so a new one is here by itself.
   <div data-finder="home"> shows the few best tiles for a platform; <div data-finder="all"> shows everything, with the search box, and packs to buy among the results.
   The address keeps the choice: /toolbox/?for=minecraft&q=horse. What people pick is remembered in this browser only (GrugOffers.choose), for the offers. */
(function () {
  'use strict';
  var M = '/static/grug/menu-previews/', X = '/static/grug/experimental/';
  var FOR = [['', 'All'], ['roblox', 'Roblox'], ['minecraft', 'Minecraft'], ['engine', 'Unity, Godot, Unreal'], ['print', 'Print and craft'], ['business', 'Business']];
  var T = [
    // name, address, picture, for, what you get, other words, experimental
    ['Minecraft skin from Roblox', '/skins/', M + 'roblox-minecraft.webp', 'minecraft roblox', 'Free PNG, Java and Bedrock', 'convert converter avatar username 64x64 128x128', 0, 1],
    ['Roblox avatar', '/avatar-maker/', M + 'avatar-maker.webp', 'roblox', 'R6 and R15 characters', 'dress up character outfit creator rig', 0, 1],
    ['Roblox clothes and faces', '/roblox-classic-clothing/', M + 'pack-characters.webp', 'roblox', 'Shirts, pants, faces, accessories', 'ugc wearables shirt pants template classic decal id catalog face', 0, 1],
    ['Hair and accessories', '/ugc/', M + 'make-hair.webp', 'roblox engine', '3D model for Roblox Studio, Blender, Unity', 'ugc glasses headphones bag jewellery barbershop hat', 0, 1],
    ['3D models', '/asset-studio/', M + 'find.webp', 'engine roblox', 'GLB props, and Roblox Parts', 'asset props furniture food weapon tree scene room low poly ps1 psx studio', 0, 1],
    ['A person', '/asset-studio/characters/', M + 'grugsapiens.webp', 'engine', 'Rigged, animated GLB', 'character human npc grugsapiens people creator', 0, 1],
    ['A cartoon character', '/character/stylized/', M + 'stylized-creator.webp', 'engine', 'Stylized 3D character', 'stylized toon creator', 0, 1],
    ['Asset packs', '/packs/', M + 'packs.webp', 'engine roblox', 'Ready-made characters, pets, hats, props', 'buy download bundle models textures', 0, 1],
    ['Minecraft texture pack', '/pack-shack/', '/static/pack-shack/pics/tools.webp', 'minecraft', 'Free resource pack for Java', 'resource pack shack swords pets armor builder', 0, 1],
    ['Minecraft skins', '/minecraft-skins/', M + 'skins.webp', 'minecraft', 'Original skins to pick from', 'browse catalog skin', 0, 1],
    ['Minecraft servers', '/mcskins/#/servers', M + 'servers.webp', 'minecraft', 'Find one to play on', 'server list', 0, 0],
    ['Minecraft capes', '/mcskins/#/capes', M + 'capes.webp', 'minecraft', 'See every cape', 'cape', 0, 0],
    ['3D game, with blocks', 'https://polysw.itch.io/grug-3d-4', '/static/grug/tools/grug-3d-4-block-coding-3d-game-engine.webp', 'engine', 'Grug 3D 4, in your browser', 'engine scratch code coding maker', 0, 1],
    ['Tiny handheld game', 'https://polysw.itch.io/grug-3d-chroma', '/static/grug/tools/grug-3d-chroma-retro-handheld-game-engine.webp', 'engine', 'CHROMA, for Game Boy Color, NES, Game Gear', 'retro engine chroma', 0, 1],
    ['Paper figure of your skin', '/papercraft/', '/static/pack-shack/pics/makers/papercraft.webp', 'print minecraft', 'Free PDF, Letter or A4', 'papercraft printable fold craft', 0, 1],
    ['Stamp card, website, dashboard', '/restaurants/', M + 'wallet.webp', 'business', 'For cafés, bars and restaurants', 'restaurant loyalty rewards shop owner', 0, 1],
    ['Connect your AI', '/agents/asset-studio/', '/static/grug/menu-previews/connect-your-ai.webp', 'engine roblox', 'Ask Claude or Codex for 3D models', 'mcp agent agents claude chatgpt codex gemini cursor api connect', 0, 0],
    // Games: on /toolbox/ only
    ['Book Restoration Simulator', '/book-restoration-simulator/', '/static/grug/games/book-restoration-simulator.webp', '', 'A cozy game, free in your browser', 'games play simulator books repair restoration bookstore bookshop library shop store tycoon cozy cosy relaxing cats kitten cafe coffee furniture decorate singleplayer', 2],
    // Experimental: on /toolbox/ only
    ['Chat window', '/roblox-custom-chat-ui-maker/', '/roblox-custom-chat-ui-maker/menu-preview.webp', 'roblox', 'Studio model or Luau', 'ui gui chat bubble interface textchatservice', 1],
    ['Inventory and hotbar', '/roblox-custom-inventory-and-hotbar-maker/', '/roblox-custom-inventory-and-hotbar-maker/menu-preview.webp', 'roblox', 'Studio model', 'ui gui backpack interface tools', 1],
    ['Interaction prompt', '/roblox-custom-proximity-prompt-maker/', '/roblox-custom-proximity-prompt-maker/menu-preview.webp', 'roblox', 'For Roblox Studio', 'ui gui proximityprompt press e interface', 1],
    ['NPC dialogue', '/roblox-studio-dialogue-maker/', '/roblox-studio-dialogue-maker/menu-preview.webp', 'roblox', 'For Roblox Studio', 'ui gui talk quest conversation interface', 1],
    ['Health bar and nametag', '/roblox-health-bar-and-nametag-maker/', '/roblox-health-bar-and-nametag-maker/menu-preview.webp', 'roblox', 'For Roblox Studio', 'ui gui hud interface', 1],
    ['Teleporter and transition', '/roblox-screen-transition-maker/', '/roblox-screen-transition-maker/menu-preview.webp', 'roblox', 'Studio model', 'ui gui loading screen fade interface', 1],
    ['Mouse cursor', '/roblox-custom-cursor-maker/', '/roblox-custom-cursor-maker/menu-preview.webp', 'roblox', 'Studio model (.rbxmx)', 'ui gui pointer interface', 1],
    ['Car', '/roblox-car-maker/', '/roblox-car-maker/menu-preview.webp', 'roblox', 'Studio model (.rbxmx)', 'truck vehicle drive', 1],
    ['Picture of your skin', '/minecraft-skin-renderer/', X + 'minecraft-skin-renderer.webp', 'minecraft', 'PNG, any background', 'minecraft skin renderer render pose poser wallpaper thumbnail avatar transparent green screen chroma scene', 1],
    ['Voxel pet', '/voxel-pet-maker/', X + 'voxel-pet-maker.webp', 'roblox engine', 'Animated 3D model', 'blocky voxel pets pack animal creature simulator rbxmx glb fbx obj', 1],
    ['Roblox pet', '/roblox-pet-maker/', X + 'roblox-pet-maker.webp', 'roblox engine', '3D model and texture', 'simulator animal creature', 1],
    ['Sky', '/roblox-skyboxes/', X + 'roblox-skyboxes.webp', 'roblox', 'Six pictures for Roblox Studio', 'skybox space sunset', 1],
    ['3D shirt', '/roblox-3d-shirt-maker/', X + 'roblox-3d-shirt-maker.webp', 'roblox engine', 'Roblox UGC file', 'hoodie jacket tshirt tee sweater clothing clothes ugc layered top dress gown armor armour knight coat vest robe cape', 1],
    ['3D pants', '/roblox-3d-pants-maker/', X + 'roblox-3d-pants-maker.webp', 'roblox engine', 'Roblox UGC file', 'jeans cargo joggers shorts skirt trousers clothing clothes ugc layered flare wide leggings kilt tutu armor armour', 1],
    ['Chain', '/roblox-custom-chain-maker/', '/roblox-custom-chain-maker/menu-preview.webp', 'roblox', 'GLB or OBJ', 'necklace ugc jewelry pendant', 1],
    ['Lanyard and ID card', '/roblox-custom-lanyard-maker/', '/roblox-custom-lanyard-maker/menu-preview.webp', 'roblox', 'GLB or OBJ', 'badge ugc keychain', 1],
    ['Belt', '/roblox-custom-belt-maker/', X + 'roblox-custom-belt-maker.webp', 'roblox', 'GLB or OBJ', 'buckle ugc', 1],
    ['Colors from a photo', '/photo-to-minecraft/', X + 'image-to-avatar.webp', 'minecraft roblox', 'Skin or outfit PNG', 'image to avatar selfie picture match skin outfit', 1],
    ['Gacha Club to avatar', '/gacha-to-minecraft/', X + 'gacha-to-minecraft.webp', 'minecraft roblox', 'Skin or Classic outfit PNG', 'offline code character export shirt pants', 1],
    ['Level', '/level-editor/', X + 'level-editor.webp', 'engine', 'Build it and walk through it', 'map dungeon editor world', 1],
    ['Living wallpaper', '/living-wallpaper/', X + 'living-wallpaper.webp', '', 'A landscape with creatures', 'background desktop', 1],
    ['Shoebox habitat', '/shoebox-habitat-studio/', '/shoebox-habitat-studio/menu-preview.webp', 'print', 'PDF that fits your box, Letter or A4', 'school teacher classroom diorama ecosystem project kids homeschool printable', 1],
    ['Tabletop map', '/tabletop-map-studio/', '/tabletop-map-studio/menu-preview.webp', 'print', 'A map for your table', 'dnd rpg battle grid printable board', 1],
    ['Miniature horse tack', '/miniature-horse-tack/', '/miniature-horse-tack/menu-preview.webp', 'print', 'Actual-size PDF pattern', 'model horse rug saddle pad sewing craft printable', 1],
    ['Aquarium background', '/aquarium-studio/', '/aquarium-studio/menu-preview.svg', 'print', 'Full-size print', 'fish tank printable', 1],
    ['Diecast car display', '/diecast-diorama/', '/diecast-diorama/menu-preview.webp', 'print', 'Actual-size scenery', 'toy car diorama garage printable', 1],
    ['The Sims 4 décor', '/sims-4-grug-decor-studio/', X + 'sims-4-grug-decor-studio.webp', '', 'A .package file, not tested in the game', 'sims cc custom content mod', 1],
    ['The Sims 4 furniture', '/grug-flatpack/', X + 'grug-flatpack.webp', '', 'A .package file', 'sims cc flatpack room mod', 1],
    ['Window glass estimate', '/grug-glass-kit/', '/grug-glass-kit/menu-preview.webp', 'business', 'PDF estimate from a photo', 'glazier quote pane contractor invoice', 1],
    ['Grug Gold', '/gold/', M + 'gold.webp', '', 'The monthly membership', 'pearls member club subscription', 0, 0]
  ].map(function (t) { return { name: t[0], url: t[1], pic: t[2], who: t[3].split(' '), out: t[4], words: t[5], x: t[6], home: t[7] }; });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); };
  function tile(t) {
    var out = /^https:/.test(t.url);
    return '<a class="fi" href="' + esc(t.url) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '><span class="fi-pic"><img src="' + esc(t.pic) + '" alt="" loading="lazy" decoding="async"></span><b>' + esc(t.name) + '</b><small>' + esc(t.out) + '</small></a>';
  }
  function packShack() {
    var s = window.GRUG_MENU && GRUG_MENU.sections.filter(function (x) { return x.name === 'Pack Shack'; })[0];
    return !s ? [] : s.links.filter(function (l) { return l[1] !== '/papercraft/'; }).map(function (l) { return { name: l[0], url: l[1], pic: l[2], who: ['minecraft'], out: 'Free resource pack for Java', words: 'minecraft texture pack resource maker custom', x: 0, home: 0 }; });
  }
  // every word typed has to start a word of the entry; a plural finds its singular
  function hits(list, q) {
    var ws = norm(q).split(' ').filter(function (w) { return w && !/^(a|an|the|for|my|make|maker|create|to|of|and|in|i|want|free|custom)$/.test(w); });
    if (!ws.length) return list;
    return list.map(function (t) {
      var name = ' ' + norm(t.name), all = name + ' ' + norm(t.out + ' ' + t.words + ' ' + t.who.join(' ')), score = 0;
      var ok = ws.every(function (w) { var s = w.length > 3 ? w.replace(/(es|s)$/, '') : w; if (name.indexOf(' ' + s) >= 0) { score += 2; return true; } return all.indexOf(' ' + s) >= 0; });
      return ok ? [score, t] : null;
    }).filter(Boolean).sort(function (a, b) { return b[0] - a[0]; }).map(function (h) { return h[1]; });
  }

  function start(box) {
    var home = box.dataset.finder === 'home', O = window.GrugOffers, all = T.concat(packShack());
    var u = new URLSearchParams(location.search), who = u.get('for') || (home && O ? O.making().replace('wear', 'roblox') : '') || '', q = (u.get('q') || '').slice(0, 60);
    if (!FOR.some(function (f) { return f[0] === who; })) who = '';
    var input = document.querySelector('[data-finder-q]'), pills = box.querySelector('.fi-for'), grid = box.querySelector('.fi-out');
    pills.innerHTML = FOR.map(function (f) { return '<button type="button" data-for="' + f[0] + '">' + esc(f[1]) + '</button>'; }).join('');
    if (input && q) input.value = q;
    // Reuse the generated Experimental links. Leave them in their original places
    // without JavaScript or when a different platform has filtered out /skins/.
    var related = home && ['/photo-to-minecraft/', '/gacha-to-minecraft/'].map(function (url) {
      var a = document.querySelector('.s-exp a[href="' + url + '"]');
      if (!a) return null;
      var slot = document.createComment('converter');
      a.before(slot);
      return { link: a, slot: slot };
    }).filter(Boolean);
    function converters() {
      var src = related[0].link.querySelector('img').getAttribute('src');
      return '<button type="button" class="fi fi-switch" aria-expanded="false" aria-controls="fi-converters">' +
        '<span class="fi-pic"><img src="' + esc(src) + '" alt=""><span class="fi-arrow"><i data-g-icon="arrow_right"></i></span></span>' +
        '<b>More Converters</b><small>Photo or Gacha Club code</small></button>' +
        '<nav id="fi-converters" class="fi-converters" aria-label="More Converters" hidden>' +
        '<p><b>Minecraft skin or Roblox outfit</b><small>Experimental</small></p></nav>';
    }
    function homeTiles(list) {
      var primary = list.find(function (t) { return t.url === '/skins/'; });
      var pair = primary && related.length === 2;
      var links = list.slice(0, 7), more = { name: 'See all tools', url: '/toolbox/' + (who ? '?for=' + who : ''), pic: '/static/pack-shack/pics/tools.webp', out: 'Everything you can make' };
      if (pair) links = [primary].concat(links.filter(function (t) { return t !== primary; }));
      var full = pair && links.length === 7;
      if (!full && (who || list.length > 7)) links.push(more);
      grid.innerHTML = '<div class="fi-grid">' + links.map(function (t) {
        return tile(t) + (pair && t === primary ? converters() : '');
      }).join('') + '</div>' + (full ? '<div class="fi-more"><a class="g-btn" href="' + more.url + '">See all tools<i data-g-icon="arrow_right"></i></a></div>' : '');
      var panel = grid.querySelector('.fi-converters'), button = grid.querySelector('.fi-switch');
      related.forEach(function (item) {
        if (panel) panel.appendChild(item.link);
        else item.slot.after(item.link);
      });
      if (!panel) return;
      function toggle(open) {
        panel.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        if (open) panel.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      }
      button.onclick = function () { toggle(panel.hidden); };
      panel.onkeydown = button.onkeydown = function (e) {
        if (e.key === 'Escape' && !panel.hidden) { toggle(false); button.focus(); }
      };
    }
    function draw() {
      pills.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.for === who)); });
      var list = all.filter(function (t) { return !who || t.who.indexOf(who) >= 0; });
      if (home) {
        list = list.filter(function (t) { return t.home; });
        if (!who) list = list.slice(0, 8);
        else list.sort(function (a, b) { return a.who.indexOf(who) - b.who.indexOf(who); });
        homeTiles(list);
      } else {
        var found = hits(list, q), main = found.filter(function (t) { return !t.x; }), exp = found.filter(function (t) { return t.x === 1; }), games = found.filter(function (t) { return t.x === 2; }), packs = [];
        if (O && who !== 'business') {
          if (q) packs = hits(O.all.map(function (it) { return { it: it, name: it.name, out: it.what, words: (it.get || '') + ' ' + it.cat, who: it['for'] }; }).filter(function (t) { return !who || t.who.indexOf(who) >= 0; }), q).map(function (t) { return t.it; }).slice(0, 4);
          if (!packs.length) packs = O.pick(who || 'roblox', 4);
        }
        var sale = packs.length ? '<h2 class="g-h2 fi-h">Ready-made to buy</h2><div class="of-row">' + packs.map(function (it) { return O.card(it); }).join('') + '</div>' : '';
        var tests = exp.length ? '<h2 class="g-h2 fi-h">Experimental</h2><div class="fi-grid">' + exp.map(tile).join('') + '</div>' : '';
        var play = games.length ? '<h2 class="g-h2 fi-h">Games</h2><div class="fi-grid">' + games.map(tile).join('') + '</div>' : '';
        grid.innerHTML = (found.length ? '' : '<p class="fi-none">No tool called that yet. <a class="g-link" href="/asset-studio/#search-everything&amp;q=' + encodeURIComponent(q) + '">Look in the 3D models</a></p>') +
          (main.length ? '<div class="fi-grid">' + main.map(tile).join('') + '</div>' + sale + play + tests : play + tests + sale);
      }
      if (window.GRUG && GRUG.hydrate) GRUG.hydrate(grid);
    }
    function keep() {
      if (home) return; var p = new URLSearchParams(); if (who) p.set('for', who); if (q) p.set('q', q);
      try { history.replaceState(history.state, '', location.pathname + (p.toString() ? '?' + p : '')); } catch (e) {}
    }
    pills.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; who = b.dataset.for; if (O) { O.choose(who); O.ready.then(O.paint); } draw(); keep();
    });
    if (input && !home) { input.addEventListener('input', function () { q = input.value.trim().slice(0, 60); draw(); keep(); }); input.form && input.form.addEventListener('submit', function (e) { e.preventDefault(); input.blur(); }); }
    draw(); if (O) O.ready.then(function () { if (!home) draw(); }).catch(function () {});
  }
  window.GrugFinder = { things: T };
  function go() { [].forEach.call(document.querySelectorAll('[data-finder]'), start); }
  if (document.readyState === 'complete') go(); else document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 0); });
})();
