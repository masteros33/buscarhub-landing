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

| Decision | Choice |
|---|---|
| Page | Cream `--bg-page`, white panels with `--border-default` hairlines |
| Accent | Green only for "this is the action" and "this is fine" |
| Type | Geist 500 headings at -0.02em; Geist Mono for times, codes and receipt text |
| Section rhythm | 96px between sections on desktop, 64px on phones |
| Hero | Left-aligned split: words left, the owner's first screen right (what waits for them across Shop, HRM, Payroll and CRM); one button and a text link |
| Lists of things | Ruled rows, not card grids |
| Motion | Nothing on the home page loops; sections fade up once. The explainers on the other pages pause off screen. With reduced motion everything shows its end state |

## Banned here

Everything in the house list, and specifically on this site: blurred colour streaks or
blobs behind headings, centred heroes with two buttons, 3-across or 4-across equal card
grids on the home page, uppercase letter-spaced labels, invented stats or testimonials,
any number on screen that the product would not actually produce.

The one exception: the reduced-motion reset in `styles.css` keeps `!important`, because it
must beat every animation rule on every page.
