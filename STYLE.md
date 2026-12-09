# Style: buscarhub-landing

Direction for the marketing site. Tokens, type and components are in `DESIGN.md` and
`assets/tokens.css`; this file decides what the pages *look like* and what is banned.

## Three references (none of them websites)

**1. A shopkeeper's hardback counter book.**
- Space: ruled hairlines every line, wide margins, nothing floating.
- Type: one hand, one size for entries, figures always in columns.
- Contrast: totals underlined twice; everything else the same weight.
- Colour: blue-black ink on cream paper, nothing else.
- Steal: **hairline rules carry the structure**, figures right-aligned in tabular columns.

**2. A thermal till receipt.**
- Space: one narrow column, dashed separators between blocks.
- Type: one monospace, the total set larger.
- Contrast: the total is the only loud thing.
- Colour: black on white paper.
- Steal: **the receipt as proof**; show the printed outcome next to the screen that made it.

**3. A railway departure timetable.**
- Space: a fixed left column of times, events read across.
- Type: times in a mono face, destinations plain.
- Contrast: the time is what the eye finds first.
- Colour: one signal colour for "on time".
- Steal: **time as the organising axis**; a day in a shop told by the clock.

## Decisions

Since 9 Dec 2026 the look follows nita.gov.gh (Jude's call): its typeface, icon set, colours,
buttons and cards, read from its live CSS. Only the look is taken; NITA's crest, logo,
photographs and words are not used anywhere on this site.

| Decision | Choice |
|---|---|
| Page | NITA's surface `#f8f9fa`, white cards on slate-200 hairlines that lift (shadow-xl) on hover; dark green `#00342b` bands and footer |
| Accent | Green only for "this is the action" and "this is fine" |
| Type | Outfit (as nita.gov.gh): bold 700 headings at normal tracking, 60 / 36 / 24 / 18px; system mono for times, codes and receipt text |
| Section rhythm | 80px between sections on desktop (NITA's section gap), 64px on phones |
| Hero | Dark green band, left-aligned split: two-tone heading (emerald, then white, as NITA's), the owner's first screen right; one emerald pill button and a text link |
| Icons | Material Symbols Outlined (as nita.gov.gh), one `<span class="ms">` per icon, sized with `--ms`, always `aria-hidden` |
| Buttons | Pills, weight 600; main action deep green `#064e3b`, on dark bands emerald `#009767` with dark text or lime `#c9ee4c` |
| Lists of things | Ruled rows, not card grids |
| Motion | Nothing on the home page loops; sections fade up once. The explainers on the other pages pause off screen. With reduced motion everything shows its end state |

## Banned here

Everything in the house list, and specifically on this site: blurred colour streaks or
blobs behind headings, centred heroes with two buttons, 3-across or 4-across equal card
grids on the home page, uppercase letter-spaced labels, invented stats or testimonials,
any number on screen that the product would not actually produce.

The one exception: the reduced-motion reset in `styles.css` keeps `!important`, because it
must beat every animation rule on every page.
