/* GrugSkinFix (December 2026): makes a downloaded Minecraft skin ready for the Roblox to Minecraft converter's game engine
   (/roblox-to-minecraft/convert/play/), which draws only a skin's base layer and always with 4-pixel (classic) arms.
   Used by the converter's Skins tab and by the lobby's other players (play/lobby.js), with the skins on /skins/.
     slimToClassic(c)  a 64 x 64 slim (Alex) skin → the same skin with 4-pixel arms (each 3-pixel face stretched to 4)
     flatten(c)        the outer layer (hat, jacket, sleeves, trousers) painted onto the base layer
     hd(c)             64 x 64 → 128 x 128, every pixel doubled (the converter's x16 size)
     ready(c, slim)    slimToClassic (when slim) then flatten: what the engine should draw
   Every function takes a canvas or an image and returns a new canvas; nothing is changed in place. */
(() => {
'use strict';
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const faces = (u, v, w, h, d) => ({ U: [u + d, v, w, d], D: [u + d + w, v, w, d], R: [u, v + d, d, h], F: [u + d, v + d, w, h], L: [u + d + w, v + d, d, h], B: [u + 2 * d + w, v + d, w, h] });
const copy = src => { const c = cnv(64, 64), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0, 64, 64); return c; };
function slimToClassic(src){
  const c = copy(src), x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  for (const [u, v] of [[40, 16], [40, 32], [32, 48], [48, 48]]) {   // the right arm and sleeve, the left arm and sleeve
    const S = faces(u, v, 3, 12, 4), D = faces(u, v, 4, 12, 4);
    x.clearRect(u, v, 16, 16);
    for (const f of 'UDRFLB') { const s = S[f], d = D[f]; x.drawImage(src, s[0], s[1], s[2], s[3], d[0], d[1], d[2], d[3]); }
  }
  return c;
}
// [outer u, outer v, base u, base v, width, height]: each part's outer layer and the base it sits on
const LAYERS = [[32, 0, 0, 0, 32, 16], [16, 32, 16, 16, 24, 16], [40, 32, 40, 16, 16, 16], [48, 48, 32, 48, 16, 16], [0, 32, 0, 16, 16, 16], [0, 48, 16, 48, 16, 16]];
function flatten(src){
  const c = copy(src), x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  for (const [ou, ov, bu, bv, w, h] of LAYERS) x.drawImage(c, ou, ov, w, h, bu, bv, w, h);
  return c;
}
function hd(src){ const c = cnv(128, 128), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0, 128, 128); return c; }
const ready = (src, slim) => flatten(slim ? slimToClassic(src) : copy(src));
window.GrugSkinFix = { slimToClassic, flatten, hd, ready };
})();
