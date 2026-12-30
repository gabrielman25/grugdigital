/* "Watch ad and download": after a skin download starts, the ad that pays for it (the owner's call, December 17 and 30, 2026). One of the
   owner's own Roblox and Minecraft tool pages on itch.io opens in a new tab, picked at random. Called on /skins/, /skins/classic/ and in the
   character editor (/roblox-to-minecraft/convert/), after the file itself, so the skin comes whatever the browser does with the tab.
   A new tool page is ONE LINE here, once it is public on itch.io. Tools only, no asset packs. Left out on purpose: the skin converter and
   its extension (that is what people are using when this runs), and CHROMA (it isn't for Roblox or Minecraft). */
window.GrugAfterSkin=(function(){
  var PAGES=[
    // Roblox
    'roblox-hair-maker',
    'face-maker-for-roblox',
    'skybox-maker-for-roblox',
    'roblox-pet-maker',
    'roblox-pose-maker',
    'roblox-papercraft-maker',
    'roblox-chain-necklace-maker',
    'roblox-id-card-lanyard-maker',
    'roblox-custom-cursor-maker',
    'roblox-custom-chat-ui-maker',
    'roblox-hotbar-inventory-ui-maker',
    'roblox-proximity-prompt-ui-maker',
    'roblox-mobile-button-maker',
    'roblox-studio-npc-dialogue-maker',
    'roblox-health-bar-and-nametag-maker',
    'roblox-in-game-notification-maker',
    'roblox-floating-damage-numbers-maker',
    'roblox-studio-teleporter-and-screen-transition-maker',
    'grug-3d-4',
    // Minecraft
    'pet-texture-pack-maker',
    'horse-texture-pack-maker',
    'horse-armor-maker',
    'wolf-armor-maker',
    'armor-texture-pack-maker',
    'custom-hat-maker',
    'sword-texture-pack-maker',
    'gun-texture-pack-maker',
    'shield-texture-pack-maker',
    'flint-and-steel-maker',
    'compass-and-clock-maker',
    'custom-totem-maker',
    'custom-painting-maker',
    'custom-bed-maker',
    'shulker-box-maker',
    'papercraft-maker'
  ],KEY='grug.afterskin.v1',KEEP=10,seen=[];   // the last ten this browser opened don't come up again yet
  try{seen=JSON.parse(localStorage.getItem(KEY))||[];}catch(e){}
  if(!Array.isArray(seen))seen=[];
  function pick(){
    var left=PAGES.filter(function(p){return seen.indexOf(p)<0;}),p=left[Math.floor(Math.random()*left.length)]||PAGES[0];
    seen=[p].concat(seen).slice(0,Math.min(KEEP,PAGES.length-1));try{localStorage.setItem(KEY,JSON.stringify(seen));}catch(e){}
    return p;
  }
  return function(){try{window.open('https://polysw.itch.io/'+pick(),'_blank','noopener');}catch(e){}};
})();
