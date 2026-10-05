# Design direction v4: "The Drop"

The previous dark-cosmos build scored 4/10 and matched most of the generated-design tells (near-black plus one acid
accent, tracked-caps labels above every heading, gradient italic word, numbered sections, hero-metric strip, identical
glass cards). v4 is a **replacement world**, not a polish. Decisions come from Anthropic's `frontend-design` skill,
Impeccable's craft floor and GreenSock's GSAP skills.

## Thesis
A portfolio treated like a product launch, with **Umang as the product**. Saturated colour sheets stack like lookbook
pages; every case study has its own colourway; the memorable thing is a playable QA exercise ("find the 5 bugs"),
not a background effect.

## Scene to theme
Hiring managers and commerce leaders on a laptop in daylight, or a phone on the move: bright, saturated, high-contrast
fields rather than dark mode. Colour strategy: **drenched** (the surface *is* the colour).

## Own-world tokens
| Role | Value |
|---|---|
| Cobalt (hero, contact) | `#2A3BFF` |
| Tangerine (film, credentials) | `#FF5A1F` |
| Sun (highlights, stickers, active state) | `#FFD84A` |
| Ink | `#0B0C12` |
| Chalk | `#F4F6FB` |
| Case colourways | burgundy `#6E1230`, cobalt, moss `#0F6B47`, blush `#FFB7CB`, teal `#0A8396` |

Type: **Anybody** (width axis 50 to 150 is the motion device: headings stretch in once) and **Schibsted Grotesk** for text.

## Page, in order
Hero (cobalt, name + die-cut portrait + crossing tape bands) · What I test (three accordion rows) · Proof (one sentence,
counted numerals) · Film (tangerine) · Selected work (five stacked colourway cases, "Show the checks" switch) ·
Experience (a JIRA-style board; the promotion is a card one column along) · Test bench (**find the 5 bugs** + boundary lab) ·
Toolkit (spec sheet) · Credentials (eleven draggable die-cut stickers) · Recognition · Voices · Contact.

## Refused on purpose
Eyebrows, section numbers, gradient text, glass or blur decoration, glow halos, identical card grids, the hero-metric
tile strip, grain overlays, lens or cursor effects, scattered fade-up entrances, a preloader.

## Performance contract
No WebGL, no `backdrop-filter`, no inherited-CSS-variable writes on scroll (the case `--p` is written on one
diagram element only), no `will-change` spam. Scroll is native. Motion is transform and opacity; the one exception is
the variable-font width axis on display headings, played once, desktop only, on lines that never re-wrap.
Everything respects `prefers-reduced-motion`.
