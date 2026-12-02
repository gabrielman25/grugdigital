/* Grug Digital · the asset zoos (the "Asset preview" HTML uploads on polysw.itch.io) load this file with one line before
   </body>:
     <script src="https://grugdigital.com/static/ads/zoo-ad.js" defer></script>
   It used to add a "275 free Pearls" button and an ad card that slid into the carousel every few models. Customers found
   the card annoying inside the previewers, so since December 2026 it shows nothing: the previewer is only the models.
   All it does now is make the Grug Digital mark in the zoo's top bar a quiet link to the site (no pop-ups, no buttons,
   nothing over the 3D view). Keep it that way: no ads inside the previewers. */
(function () {
  'use strict';
  if (window.__grugZooAd) return; window.__grugZooAd = true;
  // take away anything an older copy of this script (still cached in a browser) might have added
  document.querySelectorAll('.gza, .gza-pill').forEach(el => el.remove());
  const mark = document.querySelector('#top .lock') || document.querySelector('#top img');
  if (mark) {
    mark.style.cursor = 'pointer'; mark.title = 'Grug Digital';
    mark.addEventListener('click', () => open('https://grugdigital.com/', '_blank', 'noopener'));
  }
})();
