/* The words on a tool's own page (/store/<id>/), beside its line in store.mjs. src/phone/tools.py writes the pages from these, in the Avatar Maker's layout.
   Only true facts: look in the tool before you write one. No ratings, no download counts, no "tested" that nobody tested.

   id: { what: 'the small line under the name', facts: up to four [value, label], cards: three [headline, line], in the order of the pictures
         (static/grug/store/<id>-1.webp…), about: ['a paragraph', …], file: ['what comes out', 'where it goes', …] steps after the download, tags, folder } */
const FREE = ['Free', 'No account'], CHROME = ['Chrome', 'Installs from'];
export const PAGES = {
  cars: { what: 'Cars for Roblox Studio', facts: [FREE, ['RBXMX', 'For Studio'], ['GLB', '3D model'], CHROME],
    cards: [['Build your car', 'Pick a body and make it yours'], ['Paint every part', 'Body, trim, wheels and stripes'], ['Add the extras', 'Wings, wheels and boost']],
    about: ['Pick a body, paint it, add parts and take it for a drive right here. Shuffle gives you a new car every time.'],
    file: ['Download the .rbxmx file for Roblox Studio, or a .glb for other 3D programs.', 'In Studio, right-click Workspace, choose Insert from File and pick your car.', 'Move it just above flat ground, press Play, walk up to the seat and choose Drive.', 'It is a new maker and nobody has driven one in Roblox Studio yet, so try it in a private place first.'],
    tags: ['Roblox Studio', 'Cars', 'Drivable', '3D model'], folder: 'roblox-car-maker' },
  'shirts-3d': { what: '3D tops for Roblox', facts: [FREE, ['31', 'Shapes'], ['UGC GLB', 'Roblox file'], CHROME],
    cards: [['Hoodies to armor', 'Dresses, coats and robes too'], ['Swap any part', 'Sleeves, collars, skirts, capes'], ['Your colors', 'Eleven cloths, fifteen patterns']],
    about: ['Pick a shape, swap its sleeves, collar, skirt and trims, choose the cloth and the colors, put your own words or picture on it, and see it on a character. Shuffle gives you a new one every time.'],
    file: ['Press Download. The first time, get the Classic mannequin from Roblox\'s own page and add it: your clothes are fitted on it, in your browser.', 'In Roblox Studio, press Import and pick the UGC file.', 'Open the Accessory tool on the Avatar tab, pick the clothes, choose the kind the download box names, and look at the fit on other bodies.', 'The file passes our checks against Roblox\'s published limits, but nobody has tried it in Roblox Studio yet. Roblox decides what it accepts and who can sell.'],
    tags: ['Roblox UGC', '3D clothing', 'Dresses', 'Armor'], folder: 'roblox-3d-shirt-maker' },
  'pants-3d': { what: '3D bottoms for Roblox', facts: [FREE, ['27', 'Shapes'], ['UGC GLB', 'Roblox file'], CHROME],
    cards: [['Jeans to leg armor', 'Shorts and skirts too'], ['Swap any part', 'Length, cut, waist, pockets'], ['Your colors', 'Eleven cloths, fifteen patterns']],
    about: ['Pick a shape, change its length, cut, waist and pockets, choose the cloth and the colors, add patches, and see it on a character. Shuffle gives you a new pair every time.'],
    file: ['Press Download. The first time, get the Classic mannequin from Roblox\'s own page and add it: your clothes are fitted on it, in your browser.', 'In Roblox Studio, press Import and pick the UGC file.', 'Open the Accessory tool on the Avatar tab, pick the clothes, choose the kind the download box names, and look at the fit on other bodies.', 'The file passes our checks against Roblox\'s published limits, but nobody has tried it in Roblox Studio yet. Roblox decides what it accepts and who can sell.'],
    tags: ['Roblox UGC', '3D clothing', 'Skirts', 'Armor'], folder: 'roblox-3d-pants-maker' },
  chains: { what: 'Name chains for Roblox', facts: [FREE, ['GLB, OBJ', '3D files'], ['PNG', 'Picture'], CHROME],
    cards: [['Your name in gold', 'Up to 20 letters, or a photo'], ['Pick the links', 'Nine kinds, thin to chunky'], ['Make it shine', 'Metals, colors and gems']],
    about: ['Write a name, hang a photo from it or cover it in gems, and see it on a character while you make it.'],
    file: ['Download a .glb or .obj model, or a picture of your chain.', 'In Roblox Studio choose File, Import, and set Scale Unit to Studs.', 'The import into Studio is still experimental, so try it in a private place first.'],
    tags: ['Roblox', 'Chains', 'Jewelry', '3D model'], folder: 'roblox-custom-chain-maker' },
  lanyards: { what: 'Staff passes for Roblox', facts: [FREE, ['GLB, OBJ', '3D files'], ['PNG', 'Card and ribbon'], CHROME],
    cards: [['Make a staff pass', 'Card, ribbon and clip'], ['Design the ribbon', 'Patterns, or paint your own'], ['Fit it just right', 'Neck, hip or chest']],
    about: ['Make a lanyard with a card for the staff of your group or game. Put a name, a role and a picture on it, and see it on a character.'],
    file: ['Download a .glb or .obj model, or the card and the ribbon as pictures.', 'Open the 3D Importer in Roblox Studio and choose Studs as the Scale Unit.', 'The import into Studio is still experimental, so check the size before you use it.'],
    tags: ['Roblox', 'Lanyards', 'Staff badges', '3D model'], folder: 'roblox-custom-lanyard-maker' },
  cursors: { what: 'Mouse cursors for Roblox games', facts: [FREE, ['RBXMX', 'For Studio'], ['3', 'States each'], CHROME],
    cards: [['Draw your cursor', 'One pixel at a time'], ['Start from one', 'Pointers, hands and more'], ['Bring it to life', 'Add frames and set the speed']],
    about: ['Draw a cursor on a grid or drop in a picture. Give it a look for idle, for hover and for a press, and try it as you go.'],
    file: ['Download the .rbxmx file.', 'In Roblox Studio, right-click StarterGui, choose Insert, Import Roblox Model, and pick the file.', 'Press Play and move over a button.'],
    tags: ['Roblox Studio', 'Cursors', 'Pixel art', 'Animated'], folder: 'roblox-custom-cursor-maker' },
  skyboxes: { what: 'Skies for Roblox games', facts: [FREE, ['6 PNGs', 'One for each side'], ['ZIP', 'With the steps'], CHROME],
    cards: [['Pick a sky', 'Day, sunset, night and space'], ['So many worlds', 'Forests, islands and candy lands'], ['Change the mood', 'Open one and make it yours']],
    about: ['Look around inside a sky, change it until it fits your game, or let Surprise me pick one.'],
    file: ['Download the .zip and open it: six pictures and a page with the steps.', 'In Roblox Studio, add a Sky under Lighting and give each side its picture.', 'Nobody has tried these in Studio yet, so look at the top and the bottom first: you can turn them here and save again.'],
    tags: ['Roblox Studio', 'Skyboxes', 'Lighting'], folder: 'roblox-skyboxes' },
  papercraft: { what: 'Paper figures from Minecraft skins', facts: [FREE, ['PDF', 'Ready to print'], ['A4, Letter', 'Paper sizes'], CHROME],
    cards: [['Your skin on paper', 'A figure you can hold'], ['Pick a pose', 'And how big it stands'], ['Give it something', 'Swords, shields and tools']],
    about: ['Open a Minecraft skin, or start from one of ours, and get a paper figure you print, cut out and fold.'],
    file: ['Download the PDF.', 'Print it on the paper size you picked.', 'Cut along the lines, fold the tabs and glue it together.'],
    tags: ['Minecraft skins', 'Papercraft', 'Printable'], folder: 'papercraft' }
};
