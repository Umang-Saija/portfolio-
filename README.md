# Umang Saija — Portfolio

Personal portfolio of **Umangkumar Saija**, ISTQB-certified QA Analyst at Anatta Design (Shopify websites), previously Consultant QA Engineer at Astound Digital (Salesforce Commerce Cloud, B2B Commerce, Data Cloud, Agentforce, Shopify).

**Live:** [umangsaija.in](https://umangsaija.in/)

Design brief and the reasoning behind the look: [`docs/DESIGN-DIRECTION.md`](docs/DESIGN-DIRECTION.md).

## Stack

React 18 · Vite 5 · GSAP 3 (ScrollTrigger, Draggable, `@gsap/react`). Native scrolling, no WebGL, no smooth-scroll library, no custom cursor.

## What is on the page

First-visit "test run" intro (once per session, skippable, off with reduced motion) · hero · what I test · proof · film · five stacked case studies, each with an openable case file · experience as a JIRA-style board · "find the 5 bugs" game and boundary lab · toolkit briefing board (pick a mission) · eleven draggable certification stickers · recognition · recommendations · contact. A live "you are here" dock in the header, a section rail, and light pointer effects (mouse only) sit on top.
Type: Anybody (variable width axis) and Schibsted Grotesk, both bundled.

## Develop

```bash
npm install
npm run dev        # http://127.0.0.1:3000
npm run build      # writes dist/
npm run preview
```

## Where things are

```
src/
  data/content.js      every fact on the site, taken from the résumé (single source of truth)
  components/          one file per section (Intro, Hero, Tests, Proof, Film, Work, CaseFile, Experience, Bench, Toolkit, ...)
  components/diagrams/ the scroll-driven case-study diagrams
  lib/                 gsap setup, hooks, the bug-hunt store
  styles/              tokens, base, then one stylesheet per area
public/assets/v4/      sticker art, film, OG card, avatars
scripts/               image pipeline (see below)
```

Content rule: if it is not in the résumé, it does not go in `content.js`. The exceptions are labelled in the file: the
LinkedIn recommendations, and the Anatta Design role (given by Umang directly in Oct 2026, ahead of a résumé update).

## Intro film

Generated, not filmed: an ElevenLabs voiceover, synthesised score and sound design, and a GSAP + canvas timeline rendered frame by frame. Sources and the
regenerate steps are in [`scripts/film/README.md`](scripts/film/README.md).

## Images

```bash
node scripts/build-assets.mjs     # badges + portrait -> scripts/.cache (git-ignored), avatars -> public
node scripts/build-stickers.mjs   # die-cut sticker pass (white outline + baked shadow) -> public/assets/v4
```

## Deploy

Cloudflare Workers serves the committed `dist/` folder (`wrangler.jsonc`). Run `npm run build` and commit `dist/` with every change that should go live; pushes to `main` then deploy. The legacy static site (`services.html`, `css/`, `js/`) has been removed.
After a deploy, refresh social previews in the
[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and the [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/).

SEO files live in `public/` (`sitemap.xml`, `robots.txt`, `llms.txt`, `humans.txt`). Search Console steps: `docs/SEO-GOOGLE-SETUP.md`.
