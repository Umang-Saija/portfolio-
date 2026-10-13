# Umang Saija — Portfolio

Personal portfolio of **Umangkumar Saija**, ISTQB-certified QA Analyst at Anatta Design (Shopify websites), previously Consultant QA Engineer at Astound Digital (Salesforce Commerce Cloud, B2B Commerce, Data Cloud, Agentforce, Shopify).

**Live:** [umangsaija.in](https://umangsaija.in/)

Design brief and the reasoning behind the look: [`docs/DESIGN-DIRECTION.md`](docs/DESIGN-DIRECTION.md).

## Stack

- **Site:** React 18 · Vite 5 · GSAP 3 (ScrollTrigger, Draggable, `@gsap/react`). Native scrolling, no WebGL, no smooth-scroll library, no custom cursor.
- **Hosting:** Cloudflare Workers. The committed `dist/` folder is served as static assets; one small Worker (`worker/index.js`) answers `/api/*` for booking.
- **Booking:** Cal.com API v2 behind the Worker, so the API key never reaches the browser.
- **Type:** Anybody (variable width axis) and Schibsted Grotesk, both bundled.

## What is on the page

| Section | What it does |
|---------|--------------|
| Intro | First-visit "test run" intro, once per session, skippable, off with reduced motion |
| Hero | "I test the systems that take people's money / remember their names / answer their questions" |
| What I test · Proof | The three areas, and the headline numbers |
| Film | A 36-second introduction film (see below) |
| Selected work | Five case studies, each with a scroll-driven diagram and an openable case file |
| Experience | Roles as a JIRA-style board (done / in progress / to do) |
| Bug hunt | A demo checkout with five planted defects; the tracker files each one as expected vs actual, with severity |
| Boundary lab | Drag the probe or run the six boundary cases on a 1–100 field |
| Toolkit | Skills as a briefing board: pick a mission, see the tools in order |
| Certifications | Eleven peel-off stickers on a sheet, the same eleven along a measuring tape (Jun 2023 to Jun 2026), and a slip for the one you point at |
| Recognition · Recommendations | Salesforce Agentblazer Legend (2025 and 2026), and LinkedIn recommendations |
| Contact | "Launching something that can't fail?" and the **Book a call** sheet |
| Field notes | The blog at `/blog/`, linked from the menu and the contact report (see below) |

A live "you are here" dock in the header, a section rail, and light pointer effects (mouse only) sit on top.

## Develop

```bash
npm install
npm run dev        # http://127.0.0.1:3000
npm run build      # writes dist/
npm run preview
npm test           # booking Worker tests, against a pretend Cal.com
```

## Where things are

```
src/
  data/content.js      every fact on the site, taken from the résumé (single source of truth)
  components/          one file per section (Intro, Hero, Tests, Proof, Film, Work, CaseFile, Experience,
                       Bench, BugHunt, BoundaryLab, Toolkit, Credentials, Recognition, Voices, Contact, ...)
  components/diagrams/ the scroll-driven case-study diagrams
  components/Booking.jsx, Poster.jsx, DayRuler.jsx   the "Book a call" sheet
  lib/                 gsap setup, hooks, the bug-hunt store, booking client (booking.js), time zones (time.js)
  styles/              tokens, base, then one stylesheet per area
worker/                the Cloudflare Worker for /api/slots and /api/book, and its tests
public/                static files copied into dist/ (assets, SEO files, résumé)
public/assets/v4/      sticker art, film, OG card, avatars
scripts/               image pipeline, intro film, LinkedIn banner (see below)
docs/                  design direction, SEO and setup notes
```

Content rule: if it is not in the résumé, it does not go in `content.js`. The exceptions are labelled in the file: the
LinkedIn recommendations, and the Anatta Design role (given by Umang directly in Oct 2026, ahead of a résumé update).

## Booking ("Book a call")

Every Calendly link on the site opens the **Book a call** sheet. `VITE_BOOKING` in `.env.production` picks what is inside:

- `api` (live): a one-sentence poster, "Hi Umang! I'm ___. Let's talk on ___ at ___. Send the video link to ___." Times come
  from `/api/slots`, the booking goes through `/api/book`, and Cal.com sends the invite with a Google Meet link.
- `calendly`: Calendly's own page in the sheet. A fallback, also reachable for one visit with `?booking=calendly`.

The Cal.com key is the `CAL_API_KEY` secret, set in the Cloudflare dashboard (Worker > Settings > Variables and secrets).
Full contract, rollout steps and troubleshooting: [`BOOKING.md`](BOOKING.md).

## Field notes (blog)

`/blog/` and one folder per note under `blog/`. Each note is **static HTML** (readable without JavaScript, and by crawlers and
link previews); `src/blog/main.jsx` only mounts the interactive widgets into `[data-widget]` placeholders, whose children are
the no-JavaScript fallback. The blog loads React but not GSAP, and has its own stylesheet (`src/blog/blog.css`).

| Note | What is in it |
|------|---------------|
| [Where did the cent go?](https://umangsaija.in/blog/where-did-the-cent-go/) | Money bugs in checkout: floats, rounding rules, discount splits, tax, refunds. Seven widgets, a narrated papercut film and a 12-case test kit. |
| [How to test an AI agent](https://umangsaija.in/blog/testing-ai-agents/) | Rubrics vs exact match, LLM judges, tool-call traces, OWASP LLM red-teaming, pass^k. A simulated agent (`src/blog/agent.js`, pinned by `agent.test.mjs`), five widgets, the papercut film “The answer machine” (`scripts/blog-film/agent.html`) and a 12-case kit. |

- `src/blog/money.js` does every calculation in integer minor units; `src/blog/money.test.mjs` pins every figure the article
  states, so `npm test` fails if a change would make the prose wrong.
- The film is in a layered-papercut style (`scripts/blog-film/papercut.html`: stacked cardstock layers with their own fibre
  texture and top light, soft depth shadows, a shadow-box frame per scene, motion on twos), narrated by Raj (ElevenLabs, generated
  by Umang: `scripts/blog-film/voice/raj.mp3`), with a synthesised score and paper/coin effects (`scripts/blog-film/music.py`,
  numpy only). Its numbers come from the same `money.js`. Regenerate, with ffmpeg and `npm install` done in `scripts/film`:

  ```bash
  W=/tmp/cent && mkdir -p $W
  python3 scripts/blog-film/voice-timing.py scripts/blog-film/voice/raj.mp3 $W    # phrases -> papercut-timing.json + $W/voice.wav
  node scripts/blog-film/render.mjs --page papercut.html --out $W --events          # sound cues -> $W/cues.json
  python3 scripts/blog-film/music.py $W/cues.json $W/mix.wav $W/voice.wav          # score + effects, ducked under the voice
  node scripts/blog-film/render.mjs --page papercut.html --audio $W/mix.wav --no-og # film-720.mp4/.webm + poster, ~3 min
  node scripts/blog-film/render.mjs --preview 3,9 --page papercut.html --out $W     # stills only
  ```

  `film.html` and `og.html` are the earlier flat film and the social card (`render.mjs` without `--page` renders those).
- **Love reacts.** Every note has a heart (header pill and end-of-note panel; counts on the index). `/api/love` on the Worker
  keeps one heart per visitor per note in a SQLite-backed Durable Object (`Loves`, bound as `LOVES` in `wrangler.jsonc`). A visitor
  is a salted SHA-256 of note, IP and user agent, so no IP is stored; set a `LOVE_SALT` secret to change the salt. New notes must be
  added to `NOTES` in `worker/index.js`. Without the binding the hearts still work per device, with no count.
- Voice: `python3 scripts/blog-film/voice-timing.py <take.mp3> <dir> --film agent` (or `cent`) splits a take at its longest pauses,
  one phrase per script line, and writes the timing file that film follows.
- New note: copy a folder under `blog/`, add it to `pages` in `vite.config.js`, list it in `blog/index.html` and `public/sitemap.xml`.

## Intro film

Generated, not filmed: an ElevenLabs voiceover, synthesised score and sound design, and a GSAP + canvas timeline rendered frame by frame. Sources and the
regenerate steps are in [`scripts/film/README.md`](scripts/film/README.md).

## Images and brand assets

```bash
node scripts/build-assets.mjs        # badges + portrait -> scripts/.cache (git-ignored), avatars -> public
node scripts/build-stickers.mjs      # die-cut sticker pass (white outline + baked shadow) -> public/assets/v4
node scripts/brand/render-banner.mjs # LinkedIn banner from scripts/brand/linkedin-banner.html
```

Which image goes where on LinkedIn: [`public/assets/LINKEDIN-ASSETS.md`](public/assets/LINKEDIN-ASSETS.md).

## Deploy

Cloudflare Workers serves the committed `dist/` folder and runs `worker/index.js` for `/api/*` only (`wrangler.jsonc`).

1. `npm run build` and commit `dist/` with every change that should go live.
2. Push to `main`. Cloudflare deploys it.
3. After a deploy that changes the page preview, refresh social previews in the
   [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and the [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/).

SEO files live in `public/` (`sitemap.xml`, `robots.txt`, `llms.txt`, `humans.txt`). Search Console steps: [`docs/SEO-GOOGLE-SETUP.md`](docs/SEO-GOOGLE-SETUP.md).
