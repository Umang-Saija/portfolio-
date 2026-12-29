# Booking ("Book a call")

Every "Book a call" link opens `/book/` (`pages/book/index.html`, `src/book.js`). It reads open times from the Worker, books one, and shows the result on the same page. If the times cannot load, it says so and gives the email address; it never shows made-up times on umangsaija.in. On any other address without the Worker it shows sample times, marked as a preview.

## How it works

```
browser  ->  /api/slots, /api/book  (worker/index.js, same Cloudflare Worker as the site)  ->  Cal.com API v2
```

Cal.com keeps the calendar, blocks busy times, makes the Google Meet link and emails the invite.
The Worker only asks it for times and books one, so the Cal.com key never reaches the browser.

- `worker/index.js`: the two endpoints. Everything else is served from `dist/`.
- `worker/index.test.mjs`: `npm test`. Runs the Worker against a pretend Cal.com.
- `wrangler.jsonc`: `run_worker_first: ["/api/*"]` means only `/api/*` wakes the Worker; `vars` holds the Cal.com username and event slug (not secret).
- **Secret:** `CAL_API_KEY`, set in the Cloudflare dashboard under the Worker's **Settings > Variables and secrets** (the runtime one, not the one under Builds).

## Contract

- `GET /api/slots?from=<ISO>&to=<ISO>` returns `{ "slots": ["2026-10-08T04:30:00.000Z", ...] }` (UTC, 30-minute starts).
- `POST /api/book` with `{ start, name, email, notes, tz }` returns `{ "ok": true }`, or `409 { "error": "taken" }`, or `429` when one visitor tries too often.

## Keeping spam out

The form has a hidden trap field, the Worker allows a few bookings per visitor per ten minutes, and it only answers requests from the site itself.
In Cal.com, also set a limit under the event's **Limits** (for example a maximum number of bookings per day) so nobody can fill every slot.

## The designed confirmation email (optional, free)

After a booking, `worker/email.js` sends the guest a confirmation in the site's design through Resend. It is off until the
secret exists, and a failed email never affects the booking.

1. Create a free account at resend.com.
2. Domains → add `umangsaija.in` → "Sign in to Cloudflare" adds the DNS records. Wait for "Verified".
3. API Keys → create one with "Sending access" only.
4. Cloudflare → Workers → this site → Settings → Variables and Secrets → add a secret named `RESEND_API_KEY`.

Cal.com still sends its own email, which carries the calendar invite. The clock pictures are in `public/email/`, one for
every half hour. Never commit the key.
