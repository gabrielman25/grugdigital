# Grug Dashboard (Chrome extension)

Turns the notes the site posts in the staff's Discord channel into a dashboard. It opens by itself on
https://discord.com/channels/1425296734963109992/1508495535970189433 and does nothing anywhere else on Discord.

## Install

1. Unzip `grug-dashboard.zip` somewhere you'll keep it (Chrome loads it from that folder).
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the unzipped folder (the one with `manifest.json` in it).
4. Open the channel in Chrome. The dashboard covers it; the red X goes back to Discord, and the green
   **📊 Dashboard** button (bottom right) brings it back.

**Catching up**: every time the channel opens, it reads what came in since last time: it scrolls Discord back from
the newest message until it meets the newest one it had already read, then stops (the first time, back to the
channel's first message). It also reads new notes as they arrive while the channel is open. **Catch up** does the same
by hand; **shift-click** it to read the whole channel again. A catch-up you stop part way is finished next time.

**What it keeps**: every note it has read, in this browser's extension storage, one day per key, so saving touches only
the days that changed; and each skin made as its own small picture, because Discord's picture links stop working after
about a day. A year of notes is a few megabytes. Nothing is sent anywhere. Removing the extension deletes them.

## Files

- `manifest.json`: Manifest V3; runs on discord.com; `storage` and `unlimitedStorage`, and Discord's picture hosts
  (for the skin pictures).
- `background.js`: fetches a skin's picture once so it can be kept (only Discord's picture hosts, only small PNGs).
- `parse.js`: reads one Discord message into a record. Reads the current format (the `grug/1 {json}` footer,
  described in `src/discord/README.md`) and the older ones still in the channel. Keep it in step with
  `functions/api/hello.js` when the notes change.
- `dashboard.js`: collects the records, keeps them (`grugDay:<date>` keys and `grugMeta`, how far back it has read),
  catches up, and draws the dashboard (in a shadow root, so Discord's styles don't reach it). The channel address is
  `CHANNEL` at the top.

## What's on it

Visits, devices, skins made, skin downloads, how many went to the game and the median time; visits by day (or by
hour) split into Skins and the converter; where people came from; the itch.io survey; what they play and on what
device; how far they got (visited, made or tried a skin, downloaded, went to the game); which itch.io ads they clicked;
which skins they opened; which servers they reached for; where on the site they went next; the skins made, drawn
from the front; the Roblox usernames; and a table of recent visits. What people pick in the skin converter (`picks` notes) has cards
of its own: how many reached each step, where they stopped, what they downloaded, and totals for the arms, how they made the head (by hand, a ready-made head, Random), each part of it (hair, hat, glasses, eyes, eyebrows, nose, mouth, beard, marks, makeup, ears, necklace, back), what they
said yes to when the character asked, and what they made of it: the wolf and its armor, the cat, the horse and its armor, the sword or tool, the shield, the armor, the headpiece, the flint and steel, the gun or bow, the bed and the shulker box. Filter by the last 24 hours, 7 or 30 days, or
everything, and by page. A visit's updates count as one visit (its last note has everything).

Discord changes its page from time to time. If the dashboard stops finding notes, the places to look are the
selectors in `parse.js` (`embedTitle`, `embedDescription`, `embedFooterText`) and the scroller in `dashboard.js`.
