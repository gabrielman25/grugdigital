# Katy Break Countdown (`/katy/`)

Days until the next Katy ISD break, every day off this school year, and local Katy events. Unofficial: the page and the
calendar file both say so. No accounts, nothing stored, nothing sent (the owner's rule).

| File | What it is |
| --- | --- |
| `index.html` | the page (brand kit, school-bus yellow) |
| `app.js` | reads the two JSON files and draws the page; `?today=2027-03-01` pretends it is another day |
| `app.css` | the page's own pieces |
| `dates.json` | the school year, typed in from the district's PDF (link in `source`) |
| `events.json` | local events: **edit this one to add events** |

## Add a local event

Open `katy/events.json` on GitHub, press the pencil, add an entry, commit to `main`. Cloudflare Pages deploys it in a
minute or two and every visitor sees it (the page asks for the file fresh each visit). Past events hide themselves.

```json
{
  "events": [
    { "title": "Rice Harvest Festival", "date": "2027-03-13", "time": "10 AM to 4 PM", "place": "Downtown Katy", "link": "https://example.com" },
    { "title": "Spring camp week", "date": "2027-03-08", "end": "2027-03-12" }
  ]
}
```

- `title` and `date` (`YYYY-MM-DD`) are required. `end`, `time`, `place` and `link` are optional.
- Keep the commas right: a broken file shows no events (the school dates still show). Paste it into any JSON checker if unsure.
- Only real events with a source. No made-up ones.

## A new school year

When Katy ISD posts the next calendar, replace `dates.json`: `first`, `last`, and one entry per day off (`kind: "off"`)
or early release (`kind: "early"`). Check every weekday against the PDF, and set `approved` and `checked`.
If the district adds bad-weather make-up days, change the file the same day.

## Other places that read it

The JSON files are served with `Access-Control-Allow-Origin: *` (`_headers`) so an itch.io build of the countdown can
read the same dates and events from grugdigital.com: set `window.KATY_BASE = 'https://grugdigital.com/katy/'` before
`app.js` loads.
