# Reusable prompt: build a premium, motion-rich personal portfolio

Copy everything inside the box into Claude Code (or any coding agent). Replace every `[BRACKET]` with your own details. Nothing in it depends on a particular profession.

---

```
You are a senior product designer and front-end engineer. Build me a personal portfolio website that feels crafted by a design studio, not generated from a template. Work like a design lead: make deliberate decisions, verify them in a real browser, and iterate until it looks right at every screen size.

## 1. About me (the ONLY source of content)
- Name: [FULL NAME]
- Role / what I do: [ONE LINE]
- Short bio: [2–4 sentences]
- Experience: [company, title, dates, 2–3 real achievements each]
- Projects / case studies: [name, my role, problem, what I did, result, tools]
- Skills & tools: [grouped list]
- Certifications / education / awards: [list]
- Testimonials (real only): [quote, name, title]
- Links: email [..], LinkedIn [..], GitHub [..], booking link [..], résumé PDF [..]
- Photo(s): [files]. Use only these; never invent or generate images of me.
RULE: Use only facts above. Do not invent metrics, clients, quotes or logos. Keep all copy in one data file (e.g. src/data/content.js) so I can edit it without touching components.

## 2. Stack
React 18 + Vite, GSAP 3 (ScrollTrigger, plus gsap.matchMedia for responsive and reduced-motion), plain CSS split per section, design tokens as CSS variables. Fonts from Google Fonts: one expressive variable display face (ideally with a width axis) plus one clean grotesk for text. Build output committed to dist/ so it can deploy from the main branch on any static host.

## 3. Design direction
- Choose ONE concept that comes from my own work and personality (e.g. a metaphor from my profession or a ritual I love) and let it shape the copy, the interactions and the details. State the concept in docs/DESIGN-DIRECTION.md before coding.
- Palette: a confident dark ink, a soft chalk/off-white, one hot accent and one warm secondary, plus 4–5 "colourway" backgrounds, one per project. No default blue-and-white SaaS look, no purple gradients, no generic stock layouts.
- Type: oversized display headings, tight tracking, uppercase micro-labels with letter-spacing, comfortable body line length (~65ch).
- Surfaces: "liquid glass" on small static elements only (header pills, cards, list rows): translucent gradient fill, 1px inner highlight, soft shadow, subtle backdrop blur and a slow moving shine. Never put large blurred layers over big areas (it kills scroll performance).
- Layout: full-width stacked "sheets" with rounded tops that slide over each other as you scroll. Each sheet carries a tone flag so the header can recolour itself to stay legible.
- No background watermark text on ordinary sections. Big background words are allowed ONLY on the project case sections, and must never be cropped.
- Do not overcrowd any section: one idea per screen.

## 4. Sections (in order)
1. Intro (first visit only per session, skippable, ~3s, disabled for reduced motion): a short interactive moment tied to my concept, handing off smoothly into the hero.
2. Hero (the most important screen; design it first): my name set large on ONE line with a hover effect on the variable-font width axis; my portrait as a clean cut-out; a rolling headline sentence that changes as the user scrolls through three short "acts" (pinned on desktop ≥1100px for roughly 2 screens); a small glass card per act placed so it NEVER covers my face, the name or the header; step buttons to jump between acts; one primary and one secondary call to action. On phones and with reduced motion it is a calm static stack: no pinning.
3. About / proof: a handful of real numbers and a one-paragraph story.
4. Short intro film or reel placeholder (only if I provide one).
5. Selected work: one full-screen pinned case per project. Each case has its own colourway, a headline, role chips, a short description, an "open case file" button that expands into a detailed view, and a scroll-scrubbed diagram that explains how I worked (pipeline, comparison deck, grid, timeline… pick what fits the project). Diagram cells must be elegant glass/illustrated elements, not plain boxes with check marks.
6. Experience timeline.
7. Skills as an interactive board (hover/drag), not a plain tag cloud.
8. One small playful interactive demo that shows how I think (a mini game, calculator, simulator or lab related to my craft).
9. Certifications / education / awards as glass cards.
10. Testimonials (real ones only).
11. Footer / contact: a distinctive closing screen that reuses my concept (for example a receipt, a boarding pass, a letter or a ticket), with copy-email button, booking link, LinkedIn, résumé and phone. It must have its own background atmosphere, not a flat black block.

## 5. Header
Floating pills, not a full-width bar: brand pill, a centre "you are here" pill with the current section name and scroll progress, a call-to-action pill that appears after the hero, and a menu pill that opens a full-screen overlay. Pills are glass and change tint with the section tone behind them. It must work and be tappable on mobile.

## 6. Motion rules (important for feel)
- Use native scrolling only. No scroll-jacking, no custom smooth-scroll library, no wheel hijack, no big custom cursor.
- Animate transform and opacity only. Never write CSS variables on every scroll frame except for tiny, scoped values; debounce ScrollTrigger.refresh.
- Every animation has a purpose (reveal, explain, guide). Short, eased, never bouncy.
- Respect prefers-reduced-motion with gsap.matchMedia: provide complete, readable static versions.
- Light magnetic and tilt micro-interactions on buttons and cards only, pointer devices only.

## 7. Responsiveness & quality bar
- Design for 320px up to 1920px+ and short laptop windows (use svh units and test around 1280×600). Nothing may overflow horizontally, and nothing may be cut off.
- Accessibility: semantic landmarks, one h1, visible focus states, aria-labels, sr-only text where visuals carry meaning, 4.5:1 contrast for text.
- Performance: lazy-load below-the-fold images, WebP, preload the fonts that matter, keep first load light, test scrolling smoothness.
- SEO: title, description, Open Graph card image, favicon (simple mark from my initials), sitemap, robots, JSON-LD Person.

## 8. Process (follow it)
1. Write the design direction doc, then the content file, then build section by section.
2. After each section, run it in a real browser (Playwright is available), screenshot it at 1920, 1440, 1280×600 and 390px widths, and fix what you see (overlaps, clipping, empty space, weak contrast).
3. Run a horizontal-overflow check and a console-error check at the end.
4. Write a README: how to edit content, run, build and deploy.
5. Commit in small steps on a feature branch; only merge to main when I approve.

## 9. Do not
- Do not use lorem ipsum, fake logos, fake stats or AI-generated portraits.
- Do not copy another portfolio; take inspiration from the quality bar, not the layout.
- Do not add sections I did not ask for, and do not stack many ideas into one screen.
- Do not use more than two typefaces.

Start by asking me for anything missing in section 1, then present the design concept in 5 lines for my approval before you build.
```

---

## Tips for your friend
- Give the agent real content first; the quality of the copy drives how good the site feels.
- Ask for the hero first and judge it alone before building the rest. It sets the whole tone.
- Send screenshots of anything that looks off (phone and laptop). Short feedback like "card covers my face" or "too empty" works well.
- Keep the content in one file so changes never require touching layout code.
