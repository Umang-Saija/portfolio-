/** Time helpers for the booking sheet. Everything is shown in the visitor's own time zone. */
import { profile } from '../data/content';

export const pad = (n) => String(n).padStart(2, '0');
export const visitorTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || profile.timeZone; } catch { return profile.timeZone; } };
export const dayKey = (date, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
export const dayLabel = (key, opts) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(new Date(`${key}T00:00:00Z`));
export const tzLong = (tz, at = new Date()) => new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'long' }).formatToParts(at).find((p) => p.type === 'timeZoneName')?.value || tz;

/** Minutes after local midnight, 0-1439. */
export const minutesOfDay = (iso, tz) => {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso));
  return Number(p.find((x) => x.type === 'hour').value) * 60 + Number(p.find((x) => x.type === 'minute').value);
};

/** { t: "4:30", ap: "PM" } */
export const clock = (iso, tz) => {
  const [t, ap] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date(iso)).split(/\s/);
  return { t, ap: ap || '' };
};
export const clockText = (iso, tz) => { const c = clock(iso, tz); return `${c.t} ${c.ap}`.trim(); };

/** The next `count` calendar days starting today, as YYYY-MM-DD keys in the visitor's zone. */
export const nextDays = (count, tz) => {
  const [y, m, d] = dayKey(new Date(), tz).split('-').map(Number);
  return Array.from({ length: count }, (_, i) => new Date(Date.UTC(y, m - 1, d + i)).toISOString().slice(0, 10));
};

/** Group label for a time of day, used to break a long list of times into chunks. */
export const partOfDay = (min) => (min < 300 ? 'Late night' : min < 720 ? 'Morning' : min < 1020 ? 'Afternoon' : min < 1260 ? 'Evening' : 'Night');
