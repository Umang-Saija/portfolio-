# Booking

Guests book on `/book/` and change or cancel on `/book/change/`. No booking company is involved: the call goes straight into Umang's Google Calendar, with a Meet link, and the guest gets **one** email in the site's design with the calendar invite attached.

```
browser -> /api/slots, /api/book, /api/call (worker/) -> Google script (google/Code.gs) -> Calendar, Meet, Gmail
```

Until `GOOGLE_SCRIPT_URL` and `GOOGLE_SCRIPT_KEY` are both set, the Worker uses Cal.com as before (`CAL_API_KEY`).

## Connect Google (once)

1. Signed in as saijaumang@gmail.com, open **script.new**. Delete what is there, paste all of `google/Code.gs`, and save.
2. Left side, **Services > +**, choose **Google Calendar API**, **Add**.
3. At the top choose the function **setup** and press **Run**. Allow access. Google warns that the app is not verified, because it is your own script: **Advanced > Go to ... (unsafe) > Allow**.
4. The log says "Everything works" and shows a key. Keep it private.
5. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. **Deploy**, then copy the web app URL (it ends in `/exec`).
6. Cloudflare > the site's Worker > **Settings > Variables and secrets**, add two **secrets**: `GOOGLE_SCRIPT_URL` (the URL) and `GOOGLE_SCRIPT_KEY` (the key). Deploy.
7. Book a call from another email address to check it. To go back to Cal.com, delete the two secrets.

"Anyone" lets the website reach the script. It answers nothing without the key.
If `google/Code.gs` changes: paste it again, then **Deploy > Manage deployments > Edit > New version**. The URL stays the same.

## Everyday use

- **Take time off:** put a busy event in Google Calendar. The time disappears from the site within a minute or two.
- **Change the hours:** edit `HOURS` in `wrangler.jsonc`. Days: 0 is Sunday, 1 is Monday. India time.
- **Change or cancel a call:** use the link in the "New call" email, and the guest gets the designed email. From Google Calendar it works too, with Google's own email.

## Limits that keep spam out

A hidden trap field, a few tries per visitor every ten minutes, at most two coming calls per guest, and 40 bookings and changes a day. The guest's note is only ever sent to Umang.

## Files

- `worker/google.js`: hours, open times, and the calls to the script. `worker/email.js`: the emails and the invite.
- `google/Code.gs`: the script. If Gmail cannot send, it lets Google send its own invitation, so a guest is never left without one.
- `public/email/`: the clock pictures, one for every half hour, and the cancelled one.
- `npm test` runs the real script against a pretend Calendar and Gmail.
