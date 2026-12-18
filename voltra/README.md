# Voltra — concept site by CleanQuote Works

Voltra is a **fictional** home EV charger and solar installer, made as a portfolio
demo. The company, prices, projects and contact details are invented. The forms are
demo-only: nothing you type is sent anywhere.

The point of the demo is the 4-step quote flow on the home page:
choose a product → describe the home → see a price range, savings and timeline →
pick a survey slot and leave a name and phone or email. The price is attached to
the request that would be sent.

Plain HTML, CSS and JavaScript. No frameworks, no build step, no tracking.
Total size is under 600 KB, most of it photos and fonts.

## Files

```
voltra/
├── index.html            Home page with the quote flow
├── how-it-works.html
├── projects.html         3 concept case studies with before/after figures
├── faq.html              Grants, warranty, timing
├── contact.html          Demo contact form
├── favicon.svg
├── css/style.css         All styles (colours and fonts at the top)
├── js/config.js          ← PRICES and quote numbers (edit this one)
├── js/i18n.js            ← Romanian text and the quote-flow words
├── js/quote.js           ← quote logic (the estimate() function)
├── js/site.js            Menu, sticky button, small page helpers
├── fonts/                Inter Tight + Instrument Serif Italic (woff2)
└── img/                  Photos (webp)
```

Scripts load in this order: `config.js`, `i18n.js`, `quote.js`, `site.js`.

## Edit prices

Open `js/config.js`. Everything is in `markets.en` (pounds) and `markets.ro` (lei).
Each line has a comment. The main ones:

| Setting | English (£) | Romanian (lei) |
|---|---|---|
| EV charger, fitted | `charger.base` 899 | 14 500 |
| Extra cable, fuse box 5–15 m / 15 m+ | 180 / 420 | 2 500 / 6 000 |
| Garage / street parking extra | 60 / 300 | 900 / 5 000 |
| Solar, fixed cost (scaffold, inverter, paperwork) | 1 400 | 18 000 |
| Solar, per kWp | 1 350 | 11 500 |
| Flat roof extra | 450 | 7 000 |
| Discount when you choose both | 6% | 6% |
| Range shown | −8% to +12% | −8% to +12% |
| Rounded to the nearest | 50 | 500 |

Savings use the energy prices in the same file (`savings.importPrice`,
`exportPrice`, `publicPrice`, `homeOffPeakPrice`), the system size per
property type (`solar.kwpByProperty`) and the roof factors (`savings.roofFactor`).

The "From £…" prices on the home page are worked out by the same logic, so they
update by themselves.

The before/after figures on `projects.html` are written in the HTML as
`data-gbp` and `data-mdl` attributes. Edit them there.

### Timeline and survey slots

Also in `js/config.js`:

- `timeline` — survey days, weeks to install and time on site, per product.
- `survey.leadDays` — the first bookable day is this many days from today (default 3).
- `survey.slots` — the three slots, their weekdays (1 = Monday … 6 = Saturday)
  and hours. Weekday morning 08:00–12:00, weekday afternoon 12:00–17:00,
  weekend Saturday 09:00–13:00.

## Edit the quote logic

`js/quote.js` → `estimate(answers, lang)`. It returns the low and high price,
system size, yearly savings, payback in years and any notes to show (for
example, street parking or a north roof). Change the maths there, the numbers in
`config.js`.

On submit, the request is built in `lastBooking` (reference, answers, quote,
language, time) and nothing is sent. To make it live, send that object to a form
service or your own endpoint in the `submit` handler.

## Edit text

- **English:** edit the text straight in the HTML files.
- **Romanian:** every translatable element has `data-i18n="key"`. Its Romanian
  text is under the same key in `RO` in `js/i18n.js`.
- **Quote-flow words** (errors, result labels, notes) are in `UI.en` and `UI.ro`
  in `js/i18n.js`. `{n}`, `{date}` and similar are filled in automatically.

The language toggle remembers the choice. You can also link to `?lang=ro`.
Romanian visitors get Romanian by default.

## Colours and fonts

Top of `css/style.css`. Background `#EEE8DF`, text `#17140F`, accent `#B94E25`
(5:1 contrast with white text). Fonts: Inter Tight (headings and text) and
Instrument Serif Italic (the accent words), both self-hosted.

## Deploy

It is a static site. Upload the `voltra` folder to any static host (GitHub
Pages, Netlify, Cloudflare Pages) or open `index.html` locally. Links are
relative, so it works in a subfolder such as `/portfolio/voltra/`.
Pages have `noindex` because it is a demo.

## Accessibility

Visible focus outlines, keyboard-friendly radio cards, step changes announced to
screen readers, text contrast of at least 4.5:1, and animations switched off
when the visitor asks for reduced motion.

## Credits

Photos from [Unsplash](https://unsplash.com), free under the Unsplash License.
They are example photos, not the homes described.

- Hero: Giorgio Trovato — https://unsplash.com/photos/brown-and-white-concrete-house-mIlvCv21W1s
- Case 1: CHUTTERSNAP — https://unsplash.com/photos/electric-vehicle-charger-plugged-into-car-xfaYAsMV1p8
- Case 2: Watt A Lot — https://unsplash.com/photos/a-house-with-solar-panels-Ja8t8nJN2I4
- Case 3: Maverick Frame — https://unsplash.com/photos/a-house-with-solar-panels-a-garage-and-green-landscaping-_Y4Uu2ORpe4

Fonts: Inter Tight and Instrument Serif, SIL Open Font License 1.1.

Design and code: CleanQuote Works. Concept project, not client work.
