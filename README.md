# Zone Trading &amp; Distribution — supply motion build (Albanian)

A complete website for ZONE GROUP TRADING &amp; DISTRIBUTION. Plain HTML,
CSS and JavaScript. No build tools, no dependencies, no monthly fees.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

Sibling to the Zone Real Estate site: same typographic rhythm, same button
proportions, same card and panel architecture, same reveal timing, same
file layout. The palette and the motion metaphor are what separate them.

---

## Before you publish — three things to check

1. **The phone number and email** in `content.js` are carried over from the
   Zone Real Estate site and a guess at the group address. Confirm both.
   Right now they read `+383 49 588 211` and `info@zonegroup-ks.com`.
2. **The domain** in `CNAME` is `trading-distribution.zonegroup-ks.com`, chosen to match
   the pattern of `realestate.zonegroup-ks.com`. Change it or delete the
   file if the subdomain is different.
3. **The quote form has no server.** It composes a pre-filled email and
   opens the visitor's mail program. Nothing is stored on the site. If you
   want submissions to arrive in a database or inbox automatically, that
   needs a backend — ask and it can be wired up.

The admin panel and Supabase configuration from the real estate repository
were deliberately **not** copied here. Those credentials belong to that
project, and this site has no listings to administer. If Trading needs its
own panel later, it should get its own Supabase project and its own keys.

---

## The design decisions

**Flow direction: left to right.** Goods move from supplier to customer,
so everything on the page moves that way — the transit packets between
sections, the light sweeping across cards, the process rail filling, the
underline under a nav link, content arriving from the left. This is the
whole reason it reads as one supply line instead of a pile of separate
effects. If you add anything later, make it flow the same way.

**Palette: blue carries structure, gold carries commerce.** Blue
(`#5E80BC`) is for actions, technology and anything structural. Gold
(`#D5A65B`) is for commercial and logistics accents, and it is never used
as a surface — only as an accent, an edge, or a small mark. That
restraint is what keeps the site from looking like a luxury store. The
one gradient in the system runs blue into gold, and it appears only on
thin lines and small marks.

**Signature: the route rail.** Down the right edge on wide screens. It is
a consignment tracker for the page: the stations are the sections, the
marker is where you are, and everything behind it is marked delivered.
The marker is a lightly damped spring, so it settles rather than snaps.
Paired with it, scroll velocity feeds a `--pace` variable that smears the
transit packets into streaks — scroll fast and the goods move fast.

**Not a shop.** There is no cart, no checkout, no prices and no stock
counts. Categories lead to a request for a quote. That was deliberate:
the brief is a trading and distribution company, not an online store.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Ambient field | Behind everything | A survey grid with three blurred masses drifting right on 47s–71s cycles. The periods are unequal so the combined pattern effectively never repeats. |
| Arrival | All content | Content comes in from the left and settles on an overshoot curve, the way stock arrives on a shelf. |
| Transit dividers | Between sections | Packets travelling right at three different speeds. They stretch into streaks as scroll velocity rises. |
| Route rail | Right edge, wide screens | Spring-damped marker, stations lighting up as you pass them, stage name and percentage in the readout. |
| Supply chain diagram | Hero | A consignment moving supplier → distribution → logistics → customer, pausing at each node. |
| Process rail | "Nga porosia te dorëzimi" | The rail fills left to right and the six stations light in sequence, once, when the section lands. |
| Pointer wake | Desktop only | A cool smear lagging heavily behind the cursor. |
| Card hover | Hover | A loading line draws across the top edge, light sweeps across the image. |
| Filter buttons | On select | The active state loads in from the left rather than switching. |
| Wordmark node | In the wordmark | A route node that registers, then goes quiet again. |

All of it stops under **prefers-reduced-motion**, with content left visible
and in place — nothing gets stuck invisible or half-drawn.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Your phone, email, all interface text, and all categories | **Yes — this is your file** |
| `images/` | Category and section illustrations | **Yes — put artwork here** |
| `index.html` | Page structure and the section copy | Only to change section wording |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds the cards, panel and form from your data | No |
| `motion.js` | The motion engine | No |
| `build_images.py` | Regenerates the illustrations | Only if you want to redraw them |

---

## Step 1 — Your contact details

Top of `content.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const EMAIL         = "info@zonegroup-ks.com";
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled: country code, then digits
only, no spaces. **EMAIL** is where quote requests are addressed.

## Step 2 — The Albanian text

Text lives in two places, and the split matters:

**Category text** — in the `categories` list in `content.js`. Title,
tagline, summary, the long description, the product groups. This is what
you change when the portfolio changes.

**Interface labels** — in the `TEXT` block near the top of the same file.
Words like `"Kërko ofertë"`, `"Detajet"`, `"Grupe produktesh"`. Change
these only if you want different wording across the whole site.

**Section copy** — headings and paragraphs like "Nga furnitori te klienti,
në mënyrë të organizuar" live in `index.html`, next to the section they
belong to.

**One rule that will break the filters if you ignore it:** the words
`"Teknologji"`, `"Industri"` and `"Furnizim"` appear in two places — the
`segment` of every category in `content.js`, and the filter buttons in
`index.html`. They must match exactly, including capital letters. If you
change the wording, change both or the filter buttons will stop finding
anything.

## Step 3 — Add or change a category

Each category is one block in `content.js`:

```js
{
  code: "IT-03",
  title: "Kompjuterë & IT",
  segment: "Teknologji",
  tagline: "Nga një pajisje deri te pajisja e tërë zyrës.",
  summary: "Rreshti i shkurtër në kartelë.",
  details: "Përshkrimi i gjatë kur hapet kategoria.",
  items: [
    "Desktop computers dhe workstations",
    "Laptops"
  ],
  clients: ["Zyra dhe kompani", "Institucione"],
  modes: ["Shumicë", "Pakicë", "Projekt"],
  image: "images/kompjutere-it.svg"
},
```

- **To add one:** copy a block from `{` to `}` including the comma after
  it, paste, change the values.
- **To remove one:** delete the whole block and its comma.

`code` is free text and appears on the card — use your own catalogue
numbering if you have one. `modes` accepts any of `"Shumicë"`,
`"Pakicë"` and `"Projekt"`. `items` drives the "grupe produktesh" count
on the card, so it updates itself.

The eight categories in there now describe the portfolio in broad terms
on purpose, because the exact product list wasn't available. Once you
have it, tighten the `items` lists — that is where the detail belongs.
No brand names were invented anywhere on the site.

## Step 4 — Your own images

The site ships with drawn technical illustrations so it looks finished
straight away, and they carry the palette exactly. To use photographs
instead:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `pajisje-industriale.jpg`, not `pajisje industriale.jpg`.
   Web servers handle ë and ç in filenames badly.
3. Change that category's `image:` line to match exactly.

Resize photos to about 1200px wide first. Straight-from-the-phone photos
are often 5MB each and will make the site slow.

If a filename doesn't match, that category shows a placeholder instead of
breaking.

The section illustrations (`distribuim.svg`, `logjistika.svg`,
`projekte.svg`) are referenced directly in `index.html`.

To redraw the illustrations rather than replace them, edit
`build_images.py` and run `python3 build_images.py`. It needs no
libraries. It is a convenience, not part of the site — the website itself
never runs Python.

---

## Step 5 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g. `zone-trading`.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Live in a minute or two at
   `https://yourusername.github.io/zone-trading/`

## Step 6 — Your own domain

1. The `CNAME` file already contains `trading-distribution.zonegroup-ks.com`. Change
   that line if the subdomain is different, or delete the file to use the
   github.io address.
2. Point the domain at GitHub. Their guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
3. In **Settings → Pages**, enter your domain and tick **Enforce HTTPS**
   once it appears (usually within an hour).

## Making updates later

Edit `content.js`, upload it to your repository, done. You can edit it
directly on GitHub — click the file, click the pencil, edit, commit. The
live site updates within a minute or two.

---

## How the quote form behaves

The visitor picks one or more categories, fills in their details and
writes what they need. On submit the site validates the form in Albanian,
then opens their email program with everything already written into the
message, addressed to `EMAIL`.

- **Kërko ofertë** requires a name, a contact (email or phone), at least
  one category, and a message.
- **Dërgo listën e pajisjeve** is the same minus the message, for people
  who are attaching a specification instead of typing one.
- Clicking **Kërko ofertë** on a category card, or in the category panel,
  jumps to the form with that category already selected.

Nothing about visitors is collected or stored anywhere. They send an
email or they call.

---

## Security

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get
  broken into don't apply.
- No API keys, tokens or credentials are present in this repository, and
  none should be added to it — every file here is public.

---

## Tuning the design

All in `style.css`, at the top in `:root`. Change a colour here and it
changes everywhere; the components never hardcode a hex value.

```css
--background: #0C1118;
--surface:    #151B24;
--primary:    #5E80BC;
--secondary:  #D5A65B;
--foreground: #F5F3EE;
```

- `--surface-2` is the step up used for panels nested inside a surface.
- Text tones are opacity steps of `--foreground`, not new colours, so
  they stay in key automatically if you change the text colour.
- `--settle` is the overshoot curve. Raise the third number (currently
  `1.16`) for a bouncier settle; lower it toward `1` to remove the wobble.

**To calm the background down:** find `.field__mass` and lower the
`opacity` values. To slow it, increase the animation durations on
`.field__mass--a` through `--c`.

**To change how much the transit packets streak when scrolling:** in
`.transit__packet`, `scaleX(calc(1 + var(--pace) * 3.4))`. Raise `3.4`
for longer streaks, set it to `0` to switch the reaction off.

**To turn off the pointer wake:** delete the `<div class="wake">` line
from `index.html`.

**To hide the route rail:** delete the `<div class="rail">` block from
`index.html`. It already hides itself below 1180px.

If you change the height of `.rail__track` in the CSS, change
`TRACK_HEIGHT` at the top of `motion.js` to match — the stations are
positioned from that number.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://trading-distribution.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
