# Grug Dashboard (Chrome extension)

Turns the notes the site posts in the staff's Discord channel into a dashboard. It opens by itself on
https://discord.com/channels/1425296734963109992/1508495535970189433 and does nothing anywhere else on Discord.

## Install

1. Unzip `grug-dashboard.zip` somewhere you'll keep it (Chrome loads it from that folder).
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the unzipped folder (the one with `manifest.json` in it).
4. Open the channel in Chrome. The dashboard covers it; the red X goes back to Discord, and the green
   **📊 Dashboard** button (bottom right) brings it back.

The first time, it reads the whole channel by itself (it scrolls Discord back to the first message, about a minute
for a few hundred messages). After that it reads new notes as they arrive whenever the channel is open, and
**Read the whole channel** fills in anything it missed. What it has read is kept in the extension's own storage in
this browser; nothing is sent anywhere.

## Files

- `manifest.json`: Manifest V3; runs on discord.com, permission `storage` only.
- `parse.js`: reads one Discord message into a record. Reads the current format (the `grug/1 {json}` footer,
  described in `src/discord/README.md`) and the older ones still in the channel. Keep it in step with
  `functions/api/hello.js` when the notes change.
- `dashboard.js`: collects the records, walks the channel's history, draws the dashboard (in a shadow root, so
  Discord's styles don't reach it). The channel address is `CHANNEL` at the top.

## What's on it

Visits, devices, skins made, skin downloads, how many went to the game and the median time; visits by day (or by
hour) split into Skins and the converter; where people came from; the itch.io survey; what they play and on what
device; how far they got (visited, made or tried a skin, downloaded, went to the game); which itch.io ads they clicked;
which skins they opened; which servers they reached for; where on the site they went next; the skins made, drawn
from the front; the Roblox usernames; and a table of recent visits. Filter by the last 24 hours, 7 or 30 days, or
everything, and by page. A visit's updates count as one visit (its last note has everything).

Discord changes its page from time to time. If the dashboard stops finding notes, the places to look are the
selectors in `parse.js` (`embedTitle`, `embedDescription`, `embedFooterText`) and the scroller in `dashboard.js`.
