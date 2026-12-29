# Umang Saija — Portfolio

Personal portfolio of **Umangkumar Saija**, ISTQB-certified QA Analyst at Anatta Design (Shopify websites), previously Consultant QA Engineer at Astound Digital (Salesforce Commerce Cloud, B2B Commerce, Data Cloud, Agentforce, Shopify).

**Live:** [umangsaija.in](https://umangsaija.in/)

## Stack

- **Pages:** plain HTML in `pages/`, one file per address, readable without JavaScript.
- **Motion and 3D:** three.js and Lenis, in `src/`. One graphics engine per page, shared by every 3D section.
- **Hosting:** Cloudflare Workers. The committed `dist/` folder is served as static files; one small Worker (`worker/index.js`) answers `/api/*` for booking and hearts.
- **Booking:** straight into Umang's Google Calendar through his own Google script (`google/Code.gs`), with one designed email per booking. Cal.com is the fallback until the script is connected. See [`BOOKING.md`](BOOKING.md).

## Pages

| Address | File |
|---------|------|
| `/` | `pages/index.html` |
| `/about/`, `/contact/`, `/book/` | `pages/<name>/index.html` |
| `/work/...` (five projects) | `pages/work/<project>/index.html` |
| `/blog/` and two notes | `pages/blog/...` |
| anything unknown | `pages/404.html` |

The old `/#book` link still works: it goes to `/book/`.

## Develop

```bash
npm install
npm run build      # writes dist/
npm test           # Worker and Google script tests, against pretend services
npx wrangler dev   # the site and the Worker together, on this computer
```

To publish: `npm run build`, commit `dist/`, push to `main`.

## Where things are

```
pages/            the words of every page
src/app.js        scrolling, header, menu, page changes, and what each section does
src/live.js       the 3D scenes (wine, data, Shopify, countries, travel, coins, pages); more.js has eyes, letter and clock
src/say.js        the feedback section (press, claw, metronome)
src/intro.js      the 16-second film; room.js is the hero portrait
src/book.js       the booking form
src/page.js       the interactive bits inside notes, and the hearts
src/site.css      all styles
public/s/         pictures, fonts and media, named by content so browsers can keep them for good
public/assets/    older images, films and test kits that other sites and notes link to
worker/           /api/slots, /api/book, /api/call and /api/love, the emails, with tests
```

The previous site is kept in the branch `old-site`.

## Credits

Intro film piano: Salamander Grand Piano by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Let me look at your store (`/look/`)

A visitor gives one address. `worker/look.js` opens that public page once and streams its code back; the visitor's own
browser does the checking (`src/checks.js`), draws the paper proof (`src/proof.js`) and shows the findings (`src/look.js`).
Every check stays quiet unless the code proves it. Nothing about the address or the page is stored.

Limits: 12 looks an hour for each visitor, 1,500 a day for everyone (`allow` in `worker/look.js`). If a site does not let
automated visitors in, it stops there and says so. The practice store with planted mistakes is `src/practice.html`.
