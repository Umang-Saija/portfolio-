import { useEffect, useState } from 'react';
import { profile } from '../data/content';

/** "14:32" in the owner's time zone, updated each minute. */
export function useLocalTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: profile.timeZone }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/** Whole years and months since the career start. */
export function tenure(now = new Date()) {
  const s = new Date(profile.careerStart);
  let months = (now.getFullYear() - s.getFullYear()) * 12 + (now.getMonth() - s.getMonth());
  if (now.getDate() < s.getDate()) months -= 1;
  return { years: Math.floor(months / 12), months: months % 12 };
}

export function useMedia(query) {
  const get = () => typeof matchMedia === 'function' && matchMedia(query).matches;
  const [m, setM] = useState(get);
  useEffect(() => {
    const mq = matchMedia(query);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return m;
}
