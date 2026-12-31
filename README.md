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
| `/for/<name>`, `/make/` | `pages/for/`, `pages/make/` (see below) |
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

A visitor gives one address and gets at most five bugs, each with a photo, steps, and what should happen.

- `worker/walk.js` is the tester: a real phone-size Chrome (Cloudflare Browser Run, the `BROWSER` binding) opens the front
  page on 4G, tries the links, opens a product, taps Add to cart and opens the cart. It never goes to checkout, and it
  empties the cart it filled. Every bug is checked a second time before it counts.
- `worker/look.js` opens the page's code once and runs the walk inside the Durable Object, one browser at a time.
- `src/checks.js` reads the code in the visitor's own browser, `src/report.js` picks the five worst, `src/look.js` shows them.
- `test/store.mjs` is a pretend store whose bugs can be switched on one by one.

Limits: the free plan gives ten browser minutes a day, about ten tests. After that the page says so and only reads the
code. A visitor gets four full tests an hour. If a site does not let automated visitors in, the test stops and says so.
Accessibility rules come from axe-core (MPL-2.0, `public/look/axe.js`).

## A premiere for one person (`/for/<name>`)

One link, one person. The page is a cinema shaped like an eye: a velvet curtain with their name, the name as giant 3D
letters, an empty hall with one reserved seat, their own website on the big screen, a message from Umang as subtitles,
and up to three of his projects as trailers. It ends on the booking button.

- `src/premiere.js` tells the story, `src/cinema.js` builds the room, `src/glyphs.json` holds the letter shapes. Without 3D the same story is a page of pictures (`?flat` shows it).
- `/make/` (`src/make.js`) is Umang's private page. He signs in with his own password, fills in the name, the website and the message, sees the film while he types, and gets the link.
- `worker/premiere.js` keeps the films, checks the sign-in and serves the pages. `worker/photo.js` photographs the website once, in a real browser, as a computer and as a phone see it.
- It plays by itself (the eye stops it), with the projects' own 3D scenes as trailers (`public/premiere/*.mp4`, recorded with `score/record-scenes.js`) and an original score (`score/score.py` writes and plays every note; `src/sound.js` mixes it to where the film is). Browsers allow sound only after a tap.
- Nothing about who opens a link is counted or stored. The pages ask search engines to stay away.
- `/for/demo` is a practice film for a made-up store.
- **Lost password:** put the SHA-256 of a new code in `SETUP` (`worker/premiere.js`), publish, and open `/make/#<the new code>`. The films stay.

## Once upon a website (`/paper/`)

A visitor types any website. A real browser opens the page once and cuts it into pieces: the name, the big picture, the
headline, buttons, pictures, more words and the whole page. The pieces dive into a book on a dark table, and the book
opens into five small paper worlds: their front page as a shop at night, their pictures on a carousel, their colours as
honeycomb flowers, their whole page as a tower in a lit city, and an empty plot for the next launch, with Umang's eye on it.

- `worker/paper.js` cuts (each piece is photographed alone, with nothing behind it). The pieces stay in Cloudflare's cache for one day, so a second visitor gets the book at once. Tracking codes in the address are dropped.
- `src/paper.scene.js` is the room and the book. Each world is sheared between its two pages, so it folds flat the way a real pop-up does. The lens (focus, glow, vignette) and the table's reflection are written there too. `src/paper.js` is the page around it: the story, the camera, autoplay.
- Limits: six books an hour for one visitor, ninety a day for everyone, and Cloudflare's ten free browser minutes a day, shared with `/look/` and `/make/`.
- `public/paper/practice.txt` holds the pieces of a made-up shop. `?flat` shows the version without 3D. `score/paper.py` writes and plays the sounds.
