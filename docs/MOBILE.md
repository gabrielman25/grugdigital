# The phone version of the site: read this before you change any page

For every agent that works here, Claude or ChatGPT. The owner's words (December 29, 2026): on a phone "I want the website to look like an app instead of
a website", in full screen, with an install button at the bottom of every page. Asked for these notes so that work on the site "keeps the mobile version
looking good and working properly and using the same great format".

**Three rules above all**

1. **A phone gets the app, a computer gets the website.** Nothing you do for one may change the other. Phone styles start with `html.pa`.
2. **The shared files do the work.** A page never builds its own bottom bar, install bar, full screen box or Back button.
3. **Look before you push.** Run the check at the end of this page and open the picture it makes.

## What a visitor on a phone sees

- One white box in the middle, everything behind it blurred: "Tap for full screen". One tap, and the site stays in full screen from page to page.
- An app bar on top: Back and the page's short name. The tabs at the bottom: Home, Make, Swipe, Packs, Menu. The install bar under them.
- A maker page has no tabs. It is one screen: the stage on top, the panel under it, nothing scrolls but the panel.
- iPhone can't put a web page in full screen, so it never sees the box. The installed app never sees the box or the install bar.

## The files that own it

| File | What it does |
| --- | --- |
| `functions/_middleware.js`, `PHONE` | puts a few lines first in every page's `<body>`; only a phone (touch, short side under 600) loads the two files below |
| `static/grug/phone-app.js` | the box, full screen, the frame that pages open in, the app bar, the tabs, the Make sheet, the install bar, the haptics, the phone home page. Read the comment at its top |
| `static/grug/phone-app.css` | all of the phone look |
| `static/grug/app.webmanifest`, `static/grug/app/` | the installed app: its name, **Grug Store** (the owner's call; the website stays Grug Digital), and icons. Keep `id` as it is, so installed copies update. A changed icon gets a new file name |
| `static/grug/maker.css`, `maker.js` | the look of maker pages, phone and computer |
| `static/grug/menu.js` | the menu. The Make sheet on phones is made from the same list |
| `src/phone/` | the check |

After a change to a phone-app file, a maker page or the kit: `python3 src/brand/stamp.py`. Without it, visitors keep an old copy for hours.

## A new page joins by itself, if you do this

1. **Load nothing extra.** The middleware adds the phone files. Use the brand kit: `/static/grug/grug.css`, `grug.js`, `menu.css`, `menu.js`.
2. **A bar the script can find.** `<nav class="g-nav">`, or `<header class="mk-bar">` on a maker, with the logo as `<a href="/">` holding `data-g-logo` and
   a `.gm-open` menu button. On phones the logo becomes Back. Never add a Back of your own.
3. **`<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`** and a real `<title>`.
4. **Its name.** Two words at most in the bar: from the menu's list, or a line in `NAMES` in `phone-app.js`.
5. **Tabs or not.** A page people browse and scroll gets them: add its address to `TABS`. A maker or a game doesn't.
6. **Links to it, with a picture:** a line in the menu (it is then in the Make sheet too), the home page and `/directory/`. CLAUDE.md says how.

## The look (what keeps it from falling apart)

- **Makers:** `<body class="g-root mk">` and the pieces in `maker.css`. One screen, `100dvh`, no page scroll. The stage is a soft tint. The round buttons (`.mk-act`:
  Shuffle yellow, Download lime, both big) stay in view. Everything else is a tab in the panel, and every choice shows a picture, not only a word.
- **Browsing pages:** big pictured tiles, two in a row, few words. Rows that slide sideways have a little of the next tile showing.
- **Fingers:** 44px for what matters, never under 24px. The space between buttons counts too. Nothing depends on hover.
- **Text fields:** at least 16px, or iPhone zooms the page.
- **Brand kit only:** its colours, its icons, Schibsted Grotesk. Flat colour. No gradients, no thin accent lines, no stickers, no coloured dots.
- **No toasts, no pills, no tutorials, no explaining.** The button that was pressed says what happened (`GRUG.said`).
- **Movement** is short and smooth, never flashing, and off for `prefers-reduced-motion`.
- **Fixed pieces** at the bottom of a page go above the bars: use `var(--pa-in)` (install bar and the safe zone under it, where Android writes its "exit full screen" message) and `var(--pa-tab)` (tabs), and `env(safe-area-inset-bottom)`.

## Haptics (the owner: "so that it really feels interactive and super premium")

Every press gives a very short vibration on Android. It is done for you: `phone-app.js` sees what is touched and picks one of the feels in `FEEL`. **Never call
`navigator.vibrate` yourself**: from inside the frame it can stay silent, and it would double up.

| Feel | For |
| --- | --- |
| `notch` | a slider passing a step |
| `tick` | a tab, a chip, a colour, a pictured choice, a switch |
| `tap` | any other button, a link to another page |
| `edge`, `leave` | a swiped card is far enough to count; a card is skipped |
| `firm` | the round buttons (`.mk-act`), Download, Export, Install |
| `roll` | Shuffle, Random (a button with that word, or `.mk-act.hot`) |
| `double` | Like, a download that is ready, installed |

- To choose: `data-haptic="roll"` on the button, or `data-haptic="off"`. For something drawn by hand, like a drag: `window.GrugPhone?.feel('edge')`.
- One press, one feel. Never on load, on scroll, on a timer, or again and again. Nothing longer than `roll`. When in doubt, leave it out.
- Three strengths, picked at the end of the menu (Off, Light, Medium, Strong), and Strong is what everyone starts with: the owner could not feel 5 to 22 ms at all and
  wanted 16 to 48 "the same length, super short, but stronger". A browser has no strength setting. A longer hit is a harder one, because the motor needs about 50 ms
  to reach full speed; past about 90 ms it is a buzz. Keep new feels inside that.
- Silent mode, Do Not Disturb, battery saver and a phone with touch vibration off keep a website still, and the browser says "true" all the same. iPhone gives
  websites no vibration.
- `cd src/phone && node feel.mjs` prints every vibration for a set of presses. How it feels, only a real phone shows.

## Full screen and the frame: what breaks it

A browser leaves full screen at every page load. So from the first tap the outer window stays, and pages open in a frame (`#pa-frame`) inside it.

- **Links:** plain `<a href>` and `location.href` just work. From a script you may use `GrugPhone.go('/address/')`. Never write `target="_top"`, `window.top.location`, or a
  "leave the frame" script. Other sites open in a new tab by themselves.
- **"Am I in a frame?"** `window.top !== window` is normal here. Don't hide things or refuse to run because of it.
- **Downloads** from a blob or with `download` work in the frame.
- **File pickers** may end full screen for a moment. The box waits for them: use a real `<input type="file">`.
- **Typing:** the box never covers a field being typed in. Test with the keyboard open: the field must stay in view.
- **Dialogs:** use `<dialog>` or `.mk-sheet`. Never `alert`, `confirm` or `prompt`: they can end full screen.
- **Your own full screen button:** put your element in full screen, and leave with `document.exitFullscreen()` only if your element is the one in it.
- **3D and sound** stop when the page is left. Save the visitor's work as it changes, not on leaving. Never reload a page to fix its layout.
- **A strict `Content-Security-Policy`** in a page's `<meta>` is widened by the middleware (`phonePolicy`). If you write one, check the page on a phone size.
- **The Avatar Maker (`/avatar-maker/`) and the skin converter (`/roblox-to-minecraft/convert/`) are apps of their own**, with their own manifests and service workers. They open outside
  the frame and have no install bar (`OWN`). Leave that as it is.
- **No service worker for the whole site.** The install dialog doesn't need one, and one could serve old pages.

## Never

- Change `PHONE`, the frame or the box for the sake of one page. Fix the page.
- Hide content from Google under the box: the page's real text stays in its HTML.
- Put the box or the install bar on computers or tablets, or anything that loads there because of phones.
- Call `navigator.vibrate` in a page.
- Add a second bottom bar, a floating button over a maker's buttons, or a pop-up on arrival.

## The check, before every push that touches a page

```
cd src/phone
npm install                                  # once
node check.mjs /your-page/ /another-page/    # with no pages: the most important ones
```

It opens each page at 390 x 844 (from another page, in the frame), at 360 x 640 (first page) and at 1440 x 810, and prints what is wrong. Then **open
`src/phone/out/look.png` and look at it**: is every button in view, does any text run into another, is there a picture for every choice, does it match the maker
beside it? A page can pass the numbers and still be ugly. No bundled browser on your system? `CHROME=/path/to/chrome node check.mjs …`

Test pages by hand at `node src/phone/serve.mjs 8123`. Work on a branch: Cloudflare gives it a link (`https://<branch>.grugdigital.pages.dev/`) that opens on a real phone.
What only a real phone shows: the install dialog, the phone's own Back, the keyboard, how smooth it is.
