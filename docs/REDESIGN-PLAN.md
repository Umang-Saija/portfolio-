# Portfolio v3 — redesign plan

Branch: `claude/great-cannon-emotgj` (never merged to `main` until you confirm).

## Why a rebuild, not a polish

The previous build (v2) was a structural clone of another designer's site (`Dennis*` components),
and an audit against the resume found content that is **not in your resume**:

| Found in v2 | Problem |
|---|---|
| "2,400+ pricing rules", "8 levels", "-45% regression", "94% coverage", "99.8% pass rate", "480+ tests", "1,500 concurrent distributors" | Invented metrics. None are in the resume. |
| SAP S/4HANA, IDoc, EDI 850, "luxurywine.internal" Robot script | Invented client internals (also a confidentiality risk). |
| Skill bars "96% / 94% / 91% proficiency" | Invented. |
| "Anthropic Certified Claude Architect, Jul 2026" | Not in the resume. |
| Cert dates: Data Cloud "Apr 2024", Shopify "Dec 2024", Copado "Apr 2024", Agentforce "Jan 2025" | Resume says Nov 2024, Mar 2025, Mar 2024, 2025. |
| "Lead QA Engineer" | Resume title is *Consultant QA Engineer*; project roles are *QA Lead / QA Engineer*. |
| LinkedIn `…-141358245`, stale `resume.pdf` | Resume now says `linkedin.com/in/umang-saija`. |
| `robots.txt`, `sitemap.xml`, `llms.txt`, Google verification file | Lived in repo root, outside `dist/`, so were never served. |

**Rule for v3: every fact on the page traces to the resume (`src/data/content.js`). No invented numbers.**

## Concept — "Beneath the surface"

A QA engineer's job is to see what the customer never sees. The site is built as **two layers**:

- **Surface** — an editorial, paper-and-ink page with a red-pen (proof-reader) accent. This is "what shipped".
- **Inspect** — a dark, DevTools-flavoured layer with a live WebGL contour field. This is "what a tester sees".

Your cursor is the **inspect lens**: it reveals the second layer wherever it goes (click-and-hold for a deep scan).
On touch devices the lens drifts on its own in the hero, and every case study has an *Inspect* toggle.

Copy hook (maps to your three domains): *"I test the systems that take people's money, remember their names,
and answer their questions."* → Commerce Cloud/B2B/Shopify · Data Cloud · Agentforce.

## Sections

1. Preloader (first visit only, ~2s) — three PASS lines, one per domain
2. Hero — cut-out portrait over a giant name, lens + WebGL field, DevTools-style boxes in the inspect layer
3. Velocity marquee — platforms and tools, speed/skew follow scroll velocity
4. Manifesto — scroll-scrubbed words, red-pen marks drawn on key phrases
5. Facts — 6+ engagements · 0 P1 escapes · 10 certifications · Legend ×2
6. Work — five cases, each with a scroll-scrubbed diagram of the *test scope* (pipeline / exploded layers / device matrix)
7. Experience — Astound Digital timeline + live "uptime" since Sep 2022
8. Toolkit — the resume's skill groups, plus **Try to break it**: an interactive Boundary-Value-Analysis lab
9. Credentials — horizontal timeline of 10 certifications, Jun 2023 → Mar 2026
10. Legend — Agentblazer Legend 2025 and 2026, education
11. Voices — two LinkedIn recommendations (**please confirm they are verbatim**)
12. Contact — curtain-reveal footer, copy-email, resume, Calendly

## Stack and budgets

React 18 · Vite 5 · GSAP 3 (ScrollTrigger, SplitText — free since the Webflow acquisition) · Lenis on the GSAP ticker ·
hand-written WebGL2 (no Three.js) · self-hosted Latin-only fonts (Bricolage Grotesque, Instrument Serif, JetBrains Mono).

- Awwwards weights: Design 40 / Usability 30 / Creativity 20 / Content 10 → performance, mobile and reduced-motion are first-class.
- `prefers-reduced-motion`: no smooth-scroll, no autopilot lens, no WebGL animation, no scrub — content stays complete.
- DPR capped, WebGL paused when off-screen or lens hidden, no WebGL on context loss.
- All motion decorative; every fact is real text in the DOM; inspect layers are `aria-hidden`.

## Deployment note

The live site serves the committed `dist/` directory. The branch ships a fresh `dist/` build so that merging
to `main` is a single step — but nothing touches `main` until you say so.
