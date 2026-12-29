/**
 * The booking confirmation in the site's own design, sent through Resend (free plan: 100 emails a day).
 * It is an extra: Cal.com still sends the calendar invite. If RESEND_API_KEY is not set, or Resend is down,
 * nothing is sent and the booking itself is not affected.
 *
 * What a visitor typed is treated with care. Only a cleaned first name goes into the email, never the note, so nobody
 * can use the form to send their own words or links to someone else from this domain.
 */
const SITE = 'https://umangsaija.in';
const FROM = 'Umang Saija <hello@umangsaija.in>';
const REPLY = 'saijaumang@gmail.com';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const firstName = (name) => { const w = String(name).trim().split(/\s+/)[0] || ''; return /^[\p{L}\p{M}'’-]{1,24}$/u.test(w) ? w : ''; };
const httpsUrl = (u) => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : ''; } catch { return ''; } };

/** The clock picture for this time: one exists for every half hour. Other times get the nearest earlier one. */
const clock = (start, tz) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(start).map((x) => [x.type, x.value]));
  const h = +p.hour % 12 || 12;
  return `${SITE}/email/clock-${String(h).padStart(2, '0')}${+p.minute < 30 ? '00' : '30'}.jpg`;
};

const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const icsText = (s) => String(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
/** Calendar lines may be 75 bytes at most; longer ones continue on the next line after a space. */
const fold = (l) => { const out = []; let cur = '', n = 0; for (const c of l) { const b = new TextEncoder().encode(c).length; if (n + b > 74) { out.push(cur); cur = ' '; n = 1; } cur += c; n += b; } return [...out, cur].join('\r\n'); };

/** The calendar invite itself, so the guest needs no second email. */
export function invite({ name, email, start, end, meet, uid, change = '', now = new Date() }) {
  const s = new Date(start), e = new Date(end || s.getTime() + 18e5), join = httpsUrl(meet), who = firstName(name) || 'Guest', to = String(email).replace(/[\s"<>;,]/g, '');
  return ['BEGIN:VCALENDAR', 'PRODID:-//Umang Saija//Booking//EN', 'VERSION:2.0', 'CALSCALE:GREGORIAN', 'METHOD:REQUEST', 'BEGIN:VEVENT', `UID:${String(uid).replace(/[^\w@.-]/g, '')}`, `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(s)}`, `DTEND:${stamp(e)}`, 'SEQUENCE:0', 'STATUS:CONFIRMED',
    'SUMMARY:Call with Umang Saija', `ORGANIZER;CN=Umang Saija:mailto:${REPLY}`, `ATTENDEE;CN=${who};ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${to}`,
    ...(join ? [`LOCATION:${icsText(join)}`] : []), `DESCRIPTION:${icsText([join && `Join: ${join}`, change && `Change or cancel: ${change}`].filter(Boolean).join('\n'))}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Call with Umang Saija', 'TRIGGER:-PT15M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}

/** `single` means this is the only email the guest gets, with the calendar invite attached. */
export function confirmation({ name, start, end, tz, meet, uid, single = false }) {
  const s = new Date(start), e = new Date(end || s.getTime() + 18e5), f = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...o });
  const day = f({ weekday: 'long', day: 'numeric', month: 'long' }).format(s).replace(',', ''), t = f({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const time = `${t.format(s)} to ${t.format(e)}`, zone = `${tz.split('/').pop().replace(/_/g, ' ')} time`, hi = firstName(name), join = httpsUrl(meet), change = uid ? `https://cal.com/booking/${encodeURIComponent(uid)}` : '';
  const cal = single ? 'The calendar invite is attached, so this one email is all you need.' : 'The calendar invite comes in a separate email from Cal.com.';
  const H = "font-family:'Arial Black','Helvetica Neue',Arial,sans-serif;font-weight:900;letter-spacing:-.5px;", B = 'font-family:Arial,Helvetica,sans-serif;';
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>Your call with Umang Saija</title>
<style>@media (max-width:620px){.px{padding-left:24px!important;padding-right:24px!important}.day{font-size:32px!important}.tme{font-size:24px!important}.btn a{display:block!important}}</style></head>
<body style="margin:0;padding:0;background:#F4E4D4;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(day)}, ${esc(time)}. The video link is inside.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F4E4D4"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFF6EC;" bgcolor="#FFF6EC">
<tr><td bgcolor="#3A0C16" style="background:#3A0C16;font-size:0;line-height:0;"><a href="${SITE}/" style="text-decoration:none;"><img src="${clock(s, tz)}" width="600" alt="Booked. See you then." style="display:block;width:100%;max-width:600px;height:auto;border:0;${H}font-size:40px;line-height:44px;color:#FFF6EC;"></a></td></tr>
<tr><td class="px" style="padding:40px 44px 0;${B}font-size:18px;line-height:27px;color:#2A0508;">${hi ? `Hi ${esc(hi)}, your` : 'Your'} call is set.</td></tr>
<tr><td class="px day" style="padding:14px 44px 0;${H}font-size:42px;line-height:1.05;color:#E5190A;">${esc(day)}</td></tr>
<tr><td class="px tme" style="padding:8px 44px 0;${H}font-size:28px;line-height:1.2;color:#2A0508;">${esc(time)}</td></tr>
<tr><td class="px" style="padding:4px 44px 0;${B}font-size:15px;line-height:22px;color:#6B3B40;">${esc(zone)}, 30 minutes, by video</td></tr>
<tr><td class="px btn" style="padding:28px 44px 0;">${join
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td bgcolor="#E5190A" style="background:#E5190A;"><a href="${esc(join)}" style="display:inline-block;padding:18px 34px;${H}font-size:18px;line-height:22px;color:#FFFFFF;text-decoration:none;text-align:center;">Join the video call</a></td></tr></table>`
    : `<p style="margin:0;${B}font-size:17px;line-height:26px;color:#2A0508;">The video link is in your calendar invite.</p>`}</td></tr>
<tr><td class="px" style="padding:36px 44px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:4px solid #2A0508;padding-top:22px;${H}font-size:22px;line-height:28px;color:#2A0508;">Bring one worry</td></tr>
<tr><td style="padding-top:8px;${B}font-size:17px;line-height:27px;color:#2A0508;">Think of the part of your launch that worries you most. A link to it helps too: reply to this email and I’ll look before we talk.</td></tr></table></td></tr>
<tr><td class="px" style="padding:26px 44px 40px;${B}font-size:15px;line-height:24px;color:#6B3B40;">${cal}${change ? ` Need another time? <a href="${esc(change)}" style="color:#C41509;font-weight:bold;">Change or cancel the call</a>.` : ''}</td></tr>
<tr><td class="px" bgcolor="#2A0508" style="background:#2A0508;padding:28px 44px;${B}font-size:15px;line-height:26px;color:#FFF6EC;"><b style="${H}font-size:18px;">Umang Saija</b><br>QA analyst, Ahmedabad<br><a href="${SITE}/" style="color:#FFF6EC;">umangsaija.in</a> &nbsp; <a href="https://www.linkedin.com/in/umang-saija-141358245" style="color:#FFF6EC;">LinkedIn</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = [`${hi ? `Hi ${hi}, your` : 'Your'} call with Umang Saija is set.`, '', day, `${time} (${zone})`, '', join ? `Join the video call: ${join}` : 'The video link is in your calendar invite.', '', 'Bring one worry: the part of your launch that worries you most. Reply with a link to it and I’ll look before we talk.', '', cal, ...(change ? [`Change or cancel: ${change}`] : []), '', 'Umang Saija', SITE].join('\n');
  return { subject: `Your call with Umang: ${day}, ${t.format(s)}`, html, text };
}

/** Sends it after the visitor already has their answer. `find` looks the booking up again, as the Meet link can take a moment. */
export async function sendConfirmation(env, booking, find, wait = (ms) => new Promise((r) => setTimeout(r, ms))) {
  if (!env.RESEND_API_KEY) return 'off';
  try {
    let meet = httpsUrl(booking.meet);
    for (let i = 0; !meet && booking.uid && i < 2; i++) { await wait(4000); meet = httpsUrl(await find(booking.uid).catch(() => '')); }
    const m = confirmation({ ...booking, meet });
    const r = await fetch(`${env.RESEND_BASE || 'https://api.resend.com'}/emails`, { method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json', ...(booking.uid ? { 'idempotency-key': `booking-${booking.uid}` } : {}) }, body: JSON.stringify({ from: env.MAIL_FROM || FROM, to: [booking.email], reply_to: REPLY, ...m }) });
    if (!r.ok) console.error('confirmation email not sent', r.status);
    return r.ok ? 'sent' : 'failed';
  } catch (e) { console.error('confirmation email not sent', e?.name); return 'failed'; }
}
