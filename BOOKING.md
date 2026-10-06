# Booking ("Book a call")

Every link to Calendly on the site opens the **Book a call** sheet. What is inside the sheet depends on `VITE_BOOKING` in `.env.production`:

| Value | Sheet | Needs |
|-------|-------|-------|
| `api` (live) | The one-sentence poster (`src/components/Poster.jsx`) | the Worker below and the `CAL_API_KEY` secret |
| `calendly` | Calendly's own page in an iframe, beside a short intro | nothing |
| `mock` | The poster with made-up times, for design previews only | never ship this |

The address can override it for one visit: `?booking=calendly` or `?booking=api`.

After changing the file: `npm run build`, commit `dist/`, push to `main`.

## How `api` works

```
browser  ->  /api/slots, /api/book  (worker/index.js, same Cloudflare Worker as the site)  ->  Cal.com API v2
```

Cal.com keeps the calendar, blocks busy times, makes the Google Meet link and emails the invite.
The Worker only asks it for times and books one, so the Cal.com key never reaches the browser.

- `worker/index.js`: the two endpoints. Everything else is served from `dist/`.
- `worker/index.test.mjs`: `npm test`. Runs the Worker against a pretend Cal.com.
- `wrangler.jsonc`: `run_worker_first: ["/api/*"]` means only `/api/*` wakes the Worker; `vars` holds the Cal.com username and event slug (not secret).
- **Secret:** `CAL_API_KEY`, set in the Cloudflare dashboard under the Worker's **Settings > Variables and secrets** (the runtime one, not the one under Builds).

## Contract (also in `src/lib/booking.js`)

- `GET /api/slots?from=<ISO>&to=<ISO>` returns `{ "slots": ["2026-10-08T04:30:00.000Z", ...] }` (UTC, 30-minute starts).
- `POST /api/book` with `{ start, name, email, notes, tz }` returns `{ "ok": true }`, or `409 { "error": "taken" }`, or `429` when one visitor tries too often.

## Rollout order

1. Ship the Worker with `VITE_BOOKING=calendly`. The site looks the same.
2. Open `https://umangsaija.in/api/slots?from=<today>&to=<in two weeks>` in a browser. You should see open times from your real Cal.com calendar.
3. Try it privately: open `https://umangsaija.in/?booking=api` (visitors without that ending still get Calendly). Book a test call to yourself.
4. Happy? Set `VITE_BOOKING=api` in `.env.production`, rebuild, push.
5. If anything is wrong, set it back to `calendly`. If the API is down the poster shows a "Book on Calendly instead" link.

## Keeping spam out

The form has a hidden trap field, the Worker allows a few bookings per visitor per ten minutes, and it only answers requests from the site itself.
In Cal.com, also set a limit under the event's **Limits** (for example a maximum number of bookings per day) so nobody can fill every slot.
