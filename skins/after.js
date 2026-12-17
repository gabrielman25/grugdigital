/* After a skin download starts, the ad that pays for it (the owner's call, December 17, 2026): this itch.io page opens in a new tab. Called
   by Download on /skins/ and by Download skin in the character editor (/roblox-to-minecraft/convert/), after the file itself, so the skin
   comes whatever the browser does with the tab. Change the page here and both follow. */
window.GrugAfterSkin=function(){try{window.open('https://polysw.itch.io/grug-3d-chroma','_blank','noopener');}catch(e){}};
