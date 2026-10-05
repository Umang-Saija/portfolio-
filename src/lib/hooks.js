import { useEffect, useState } from 'react';
import { profile } from '../data/content';

export function useMedia(query, initial = false) {
  const [match, setMatch] = useState(() => (typeof matchMedia === 'function' ? matchMedia(query).matches : initial));
  useEffect(() => {
    const mq = matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** HH:MM in the owner's time zone, updated each second. */
export function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: profile.timeZone,
    }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/** Elapsed time since an ISO date as { y, m, d, h, min, s } — ticks every second. */
export function useUptime(fromIso) {
  const calc = () => {
    const from = new Date(fromIso);
    const now = new Date();
    let y = now.getFullYear() - from.getFullYear();
    let m = now.getMonth() - from.getMonth();
    let d = now.getDate() - from.getDate();
    if (d < 0) { m -= 1; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y -= 1; m += 12; }
    const secs = Math.floor((now - from) / 1000);
    return { y, m, d, h: Math.floor(secs / 3600) % 24, min: Math.floor(secs / 60) % 60, s: secs % 60 };
  };
  const [u, setU] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setU(calc()), 1000);
    return () => clearInterval(id);
  }, [fromIso]);
  return u;
}
