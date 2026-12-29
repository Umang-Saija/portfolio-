/**
 * The booking emails, in the site's own design. The Google script (google/Code.gs) sends them from Umang's Gmail and
 * fills in {{MEET}}, the video link, and the calendar's own {{UID}} and change number {{SEQ}} for the invite.
 *
 * What a visitor typed is treated with care. Only a cleaned first name goes into the email to the guest, never the
 * note, so nobody can use the form to send their own words or links to someone else in his name.
 */
export const SITE = 'https://umangsaija.in';
const HOME_ZONE = 'Asia/Kolkata';
const HOST = 'saijaumang@gmail.com';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const firstName = (name) => { const w = String(name).trim().split(/\s+/)[0] || ''; return /^[\p{L}\p{M}'’-]{1,24}$/u.test(w) ? w : ''; };
export const changeUrl = (id) => `${SITE}/book/change/?c=${id}`;

const part = (d, tz, o) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...o }).format(d);
const when = (start, end, tz) => {
  const s = new Date(start), e = new Date(end), t = (d) => part(d, tz, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  return { day: part(s, tz, { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''), at: t(s), time: `${t(s)} to ${t(e)}`, zone: tz === HOME_ZONE ? 'India time' : `${tz.split('/').pop().replace(/_/g, ' ')} time` };
};
/** The clock picture for this time: one exists for every half hour. Other times get the nearest earlier one. */
const clock = (at) => { const [h, m] = at.split(':').map(Number); return `${SITE}/email/clock-${String(h % 12 || 12).padStart(2, '0')}${m < 30 ? '00' : '30'}.jpg`; };

const H = "font-family:'Arial Black','Helvetica Neue',Arial,sans-serif;font-weight:900;letter-spacing:-.5px;", B = 'font-family:Arial,Helvetica,sans-serif;';
const button = (href, label) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td bgcolor="#E5190A" style="background:#E5190A;"><a href="${href}" style="display:inline-block;padding:18px 34px;${H}font-size:18px;line-height:22px;color:#FFFFFF;text-decoration:none;text-align:center;">${label}</a></td></tr></table>`;
const row = (css, html, cls = '') => `<tr><td class="px ${cls}" style="${css}">${html}</td></tr>\n`;
const page = ({ title, peek, top = '', rows }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${esc(title)}</title>
<style>@media (max-width:620px){.px{padding-left:24px!important;padding-right:24px!important}.day{font-size:32px!important}.tme{font-size:24px!important}}</style></head>
<body style="margin:0;padding:0;background:#F4E4D4;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(peek)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F4E4D4"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFF6EC;" bgcolor="#FFF6EC">
${top}${rows}</table></td></tr></table></body></html>`;
const picture = (src, alt) => `<tr><td bgcolor="#3A0C16" style="background:#3A0C16;font-size:0;line-height:0;"><a href="${SITE}/" style="text-decoration:none;"><img src="${src}" width="600" alt="${alt}" style="display:block;width:100%;max-width:600px;height:auto;border:0;${H}font-size:40px;line-height:44px;color:#FFF6EC;"></a></td></tr>\n`;
const foot = row(`background:#2A0508;padding:28px 44px;${B}font-size:15px;line-height:26px;color:#FFF6EC;`, `<b style="${H}font-size:18px;">Umang Saija</b><br>QA analyst, Ahmedabad<br><a href="${SITE}/" style="color:#FFF6EC;">umangsaija.in</a> &nbsp; <a href="https://www.linkedin.com/in/umang-saija-141358245" style="color:#FFF6EC;">LinkedIn</a>`);

// ───────── the calendar invite ─────────
const stamp = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '');
const icsText = (s) => String(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
/** Same id as the event in his Google Calendar, so a guest never sees the call twice. The script folds long lines. */
export function invite({ kind, id, name, email, start, end, now = Date.now() }) {
  const off = kind === 'cancelled', to = String(email).replace(/[\s"<>;,]/g, '');
  return ['BEGIN:VCALENDAR', 'PRODID:-//Umang Saija//Booking//EN', 'VERSION:2.0', 'CALSCALE:GREGORIAN', `METHOD:${off ? 'CANCEL' : 'REQUEST'}`, 'BEGIN:VEVENT', 'UID:{{UID}}', `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, 'SEQUENCE:{{SEQ}}', `STATUS:${off ? 'CANCELLED' : 'CONFIRMED'}`,
    'SUMMARY:Call with Umang Saija', `ORGANIZER;CN=Umang Saija:mailto:${HOST}`, `ATTENDEE;CN=${firstName(name) || 'Guest'};ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${to}`,
    ...(off ? [] : ['LOCATION:{{MEET}}', `DESCRIPTION:${icsText(`Join: {{MEET}}\nChange or cancel: ${changeUrl(id)}`)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Call with Umang Saija', 'TRIGGER:-PT15M', 'END:VALARM']),
    'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}

// ───────── to the guest: booked, moved or cancelled ─────────
export function guestMail(b) {
  const { kind, id, name, start, end, tz } = b, w = when(start, end, tz), off = kind === 'cancelled', hi = firstName(name);
  const state = { booked: 'is set', moved: 'has a new time', cancelled: 'is cancelled' }[kind], hello = `${hi ? `Hi ${hi}, your` : 'Your'} call ${state}.`, strike = off ? 'text-decoration:line-through;' : '';
  const rows = row(`padding:40px 44px 0;${B}font-size:18px;line-height:27px;color:#2A0508;`, esc(hello))
    + row(`padding:14px 44px 0;${H}font-size:42px;line-height:1.05;color:${off ? '#6B3B40' : '#E5190A'};${strike}`, esc(w.day).replace(/ (\S+)$/, '&nbsp;$1'), 'day')
    + row(`padding:8px 44px 0;${H}font-size:28px;line-height:1.2;color:${off ? '#6B3B40' : '#2A0508'};${strike}`, esc(w.time), 'tme')
    + row(`padding:4px 44px 0;${B}font-size:15px;line-height:22px;color:#6B3B40;`, `${esc(w.zone)}, 30 minutes, by video`)
    + row(`padding:28px 44px ${off ? 44 : 0}px;`, off ? button(`${SITE}/book/`, 'Pick another time') : button('{{MEET}}', 'Join the video call'))
    + (off ? '' : row('padding:36px 44px 0;', `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:4px solid #2A0508;padding-top:22px;${H}font-size:22px;line-height:28px;color:#2A0508;">Bring one worry</td></tr>
<tr><td style="padding-top:8px;${B}font-size:17px;line-height:27px;color:#2A0508;">Think of the part of your launch that worries you most. A link to it helps too: reply to this email and I’ll look before we talk.</td></tr></table>`)
      + row(`padding:26px 44px 40px;${B}font-size:15px;line-height:24px;color:#6B3B40;`, `The ${kind === 'moved' ? 'new ' : ''}calendar invite is attached. Need another time? <a href="${changeUrl(id)}" style="color:#C41509;font-weight:bold;">Change or cancel the call</a>.`))
    + foot;
  const text = [hello, '', w.day, `${w.time} (${w.zone})`, '', ...(off ? [`Pick another time: ${SITE}/book/`] : ['Join the video call: {{MEET}}', '', 'Bring one worry: the part of your launch that worries you most. Reply with a link to it and I’ll look before we talk.', '', `The ${kind === 'moved' ? 'new ' : ''}calendar invite is attached.`, `Change or cancel: ${changeUrl(id)}`]), '', 'Umang Saija', SITE].join('\n');
  return {
    subject: `${{ booked: 'Your call with Umang', moved: 'New time for your call with Umang', cancelled: 'Cancelled: your call with Umang' }[kind]}, ${w.day} at ${w.at}`, text,
    html: page({ title: 'Your call with Umang Saija', peek: off ? `${w.day}, ${w.time}. You can pick another time.` : `${w.day}, ${w.time}. The video link is inside.`, top: off ? picture(`${SITE}/email/cancelled.jpg`, 'Cancelled. All good.') : picture(clock(w.at), 'Booked. See you then.'), rows }),
    ics: invite(b), method: off ? 'CANCEL' : 'REQUEST',
  };
}

// ───────── to Umang: who, when and what they wrote ─────────
export function hostMail({ kind, id, name, email, notes = '', start, end, was }) {
  const w = when(start, end, HOME_ZONE), head = { booked: 'New call', moved: 'Call moved', cancelled: 'Call cancelled' }[kind], who = String(name).replace(/\s+/g, ' ').trim(), old = was && when(was, was, HOME_ZONE), off = kind === 'cancelled';
  const rows = row(`background:#2A0508;padding:30px 44px;${H}font-size:30px;line-height:34px;color:#FFF6EC;`, head)
    + row(`padding:32px 44px 0;${H}font-size:28px;line-height:1.15;color:#E5190A;word-break:break-word;`, esc(who))
    + row(`padding:8px 44px 0;${H}font-size:22px;line-height:1.3;color:#2A0508;`, `${esc(w.day)}<br>${esc(w.time)}`)
    + (old ? row(`padding:6px 44px 0;${B}font-size:15px;line-height:22px;color:#6B3B40;`, `Before: ${esc(old.day)} at ${esc(old.at)}`) : '')
    + row(`padding:16px 44px 0;${B}font-size:17px;line-height:26px;color:#2A0508;word-break:break-word;`, `<a href="mailto:${esc(email)}" style="color:#C41509;">${esc(email)}</a>${notes ? `<br><br><b>They wrote:</b> ${esc(notes)}` : ''}`)
    + row(`padding:26px 44px 40px;${B}font-size:15px;line-height:24px;color:#6B3B40;`, off ? 'It is out of your calendar, and they have been told.' : `${button('{{MEET}}', 'Join the video call')}<br>Can’t make it? <a href="${changeUrl(id)}" style="color:#C41509;font-weight:bold;">Change or cancel it here</a> and they get an email.`);
  return {
    subject: `${head}: ${who}, ${w.day} at ${w.at}`, html: page({ title: head, peek: `${w.day}, ${w.time}, India time`, rows }),
    text: [`${head}: ${who}`, `${w.day}, ${w.time}, India time`, ...(old ? [`Before: ${old.day} at ${old.at}`] : []), email, ...(notes ? ['', `They wrote: ${notes}`] : []), ...(off ? [] : ['', 'Join: {{MEET}}', `Change or cancel: ${changeUrl(id)}`])].join('\n'),
  };
}
