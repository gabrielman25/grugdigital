# Ads on itch.io

The ads on https://polysw.itch.io (every public project's description, the profile page and the asset zoos) all send
people to https://grugdigital.com/itch, which gives 275 bonus Pearls (the $4.99 pack) once per wallet
(`GrugPearls.CFG.promos.itch` in `static/pearls.js`).

- `itch-ad.gif` (800×400): the animated ad at the top of every project description and on the profile page, linked to
  `/itch`. The itch pages load it from here, so replacing this file updates every page (itch may cache it for a while).
- `itch-banner.gif` (960×200): the profile banner (uploaded to itch's theme editor, not linked: the URL is in the picture).
- `zoo-ad.js`: loaded by every asset zoo (the "Asset zoo / Asset preview" HTML uploads) with
  `<script src="https://grugdigital.com/static/ads/zoo-ad.js" defer></script>`. It used to slide an ad card into the
  carousel; customers found it annoying, so since December 2026 it shows **no ads**: it only makes the zoo's Grug mark a
  quiet link to grugdigital.com (and removes a card an older cached copy may have added). Keep ads out of the previewers.

The GIFs are rendered frame by frame from HTML in headless Chrome and encoded with ffmpeg + gifsicle; the sources are
in `src/ads/` (`ad.html`, `banner.html`, `render.py`, `mkgif.sh`).
