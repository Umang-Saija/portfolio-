/**
 * Exact money maths for the "Where did the cent go?" field note.
 * Every amount is an integer count of minor units (cents, fils, yen). Every division is done on integers,
 * so the numbers the widgets and the film show are computed, never typed in.
 * Shared by the article widgets (src/blog/widgets) and the film (scripts/blog-film/film.html).
 */

export const CURRENCIES = {
  USD: { code: 'USD', exp: 2, locale: 'en-US', name: 'US dollar' },
  JPY: { code: 'JPY', exp: 0, locale: 'en-US', name: 'Japanese yen' },
  KWD: { code: 'KWD', exp: 3, locale: 'en-US', name: 'Kuwaiti dinar' },
};

const pow10 = (n) => 10 ** n;

/**
 * Round the rational n / d (d > 0) to an integer.
 *   half-away  half away from zero (Excel ROUND, Ruby, PostgreSQL numeric, Java BigDecimal HALF_UP)
 *   half-even  half to even, "banker's rounding" (Python round, C# Math.Round)
 *   half-ceil  half towards +infinity (JavaScript Math.round, Java Math.round)
 *   trunc      drop the remainder (Math.trunc, parseInt, integer casts)
 */
export function roundRat(n, d, mode = 'half-away') {
  if (d <= 0) throw new Error('denominator must be positive');
  const sign = n < 0 ? -1 : 1;
  const a = Math.abs(n);
  const q = Math.floor(a / d);
  const twice = 2 * (a - q * d);
  let up = false;
  if (mode === 'half-away') up = twice >= d;
  else if (mode === 'half-even') up = twice > d || (twice === d && q % 2 === 1);
  else if (mode === 'half-ceil') up = sign > 0 ? twice >= d : twice > d;
  else if (mode !== 'trunc') throw new Error(`unknown rounding mode ${mode}`);
  const r = sign * (q + (up ? 1 : 0));
  return r === 0 ? 0 : r; // no -0
}

export const MODES = [
  { id: 'half-away', label: 'Half away from zero', who: 'Excel ROUND, Ruby, PostgreSQL numeric' },
  { id: 'half-even', label: 'Half to even', who: 'Python round(), C# Math.Round' },
  { id: 'half-ceil', label: 'Half towards +∞', who: 'JavaScript Math.round, Java Math.round' },
  { id: 'trunc', label: 'Truncate', who: 'Math.trunc, parseInt, integer casts' },
];

/** Parse a decimal string ("19.99", "-2.5") into { m, s }: the value is m / 10^s, exactly. */
export function parseDecimal(str) {
  const t = String(str).trim();
  const match = /^([+-])?(\d*)(?:\.(\d*))?$/.exec(t);
  if (!match || (!match[2] && !match[3])) return null;
  const frac = (match[3] || '').slice(0, 12);
  const m = Number((match[2] || '0') + frac) * (match[1] === '-' ? -1 : 1);
  if (!Number.isSafeInteger(m)) return null;
  return { m, s: frac.length };
}

/** Round an exact decimal string to `places` digits with a mode. Returns a string such as "2.68". */
export function roundDecimal(str, places, mode) {
  const p = parseDecimal(str);
  if (!p) return null;
  const k = p.s <= places ? p.m * pow10(places - p.s) : roundRat(p.m, pow10(p.s - places), mode);
  return formatFixed(k, places);
}

/** Integer k with `places` implied decimals, as a plain string: (1999, 2) -> "19.99". */
export function formatFixed(k, places) {
  const neg = k < 0;
  const digits = String(Math.abs(k)).padStart(places + 1, '0');
  const body = places ? `${digits.slice(0, -places)}.${digits.slice(-places)}` : digits;
  return neg ? `-${body}` : body;
}

/** A price typed as text ("19.99") into minor units (1999), with no floating point on the way. */
export function toMinor(str, exp = 2) {
  const p = parseDecimal(str);
  if (!p || p.s > exp) return null;
  return p.m * pow10(exp - p.s);
}

const formatters = new Map();
/** Minor units to a display string in the currency: (1999, USD) -> "$19.99". */
export function money(minor, cur = CURRENCIES.USD) {
  let f = formatters.get(cur.code);
  if (!f) {
    f = new Intl.NumberFormat(cur.locale, { style: 'currency', currency: cur.code, minimumFractionDigits: cur.exp, maximumFractionDigits: cur.exp });
    formatters.set(cur.code, f);
  }
  return f.format(minor / pow10(cur.exp));
}

export const STRATEGIES = [
  { id: 'round-each', label: 'Round each line', note: 'Each line gets its share, rounded on its own. The pieces drift from the whole.' },
  { id: 'plug-last', label: 'Plug the last line', note: 'Every line but the last is cut down; the last takes whatever is left. Sums are exact, but the last line pays for everyone.' },
  { id: 'largest-remainder', label: 'Largest remainder', note: 'Every line is cut down, then the leftover units go to the lines that lost the most. Sums are exact and fair.' },
];

/**
 * Split `total` minor units across lines in proportion to `weights` (usually the line prices).
 * Returns { parts, exact } where exact[i] is the unrounded share as a number, for display only.
 */
export function allocate(total, weights, strategy = 'largest-remainder', mode = 'half-away') {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) return { parts: weights.map(() => 0), exact: weights.map(() => 0) };
  const exact = weights.map((w) => (total * w) / sum);
  let parts;
  if (strategy === 'round-each') {
    parts = weights.map((w) => roundRat(total * w, sum, mode));
  } else if (strategy === 'plug-last') {
    parts = weights.map((w) => Math.floor((total * w) / sum));
    parts[parts.length - 1] = total - parts.slice(0, -1).reduce((a, b) => a + b, 0);
  } else if (strategy === 'largest-remainder') {
    parts = weights.map((w) => Math.floor((total * w) / sum));
    let left = total - parts.reduce((a, b) => a + b, 0);
    const order = weights
      .map((w, i) => ({ i, rem: (total * w) % sum, w }))
      .sort((a, b) => b.rem - a.rem || b.w - a.w || a.i - b.i);
    for (let k = 0; left > 0; k = (k + 1) % order.length, left -= 1) parts[order[k].i] += 1;
  } else {
    throw new Error(`unknown strategy ${strategy}`);
  }
  return { parts, exact };
}

/** Percentage discount: on the order total once, versus on every line and then added up. */
export function percentOff(prices, pct, mode = 'half-away') {
  const subtotal = prices.reduce((a, b) => a + b, 0);
  const order = roundRat(subtotal * pct, 100, mode);
  const lines = prices.map((p) => roundRat(p * pct, 100, mode));
  return { subtotal, order, lines, linesSum: lines.reduce((a, b) => a + b, 0) };
}

/** Sales tax at `bp` basis points of a percent (8.875% -> 8875), per line versus once per invoice. */
export function taxBoth(prices, bp, mode = 'half-away') {
  const lines = prices.map((p) => roundRat(p * bp, 100000, mode));
  const subtotal = prices.reduce((a, b) => a + b, 0);
  return { lines, perLine: lines.reduce((a, b) => a + b, 0), perInvoice: roundRat(subtotal * bp, 100000, mode) };
}

/** Small seeded PRNG (mulberry32), so a simulated run is the same on every device and in the film. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ENDINGS = [99, 99, 99, 49, 95, 0, 50, 25];
const PCTS = [10, 15, 20, 25, 30];

/** One made-up order: 1 to 5 lines, store-style prices ($4.99 to $89.99), a 10 to 30% order discount. */
export function randomOrder(next) {
  const n = 1 + Math.floor(next() * 5);
  const prices = [];
  for (let i = 0; i < n; i++) {
    const dollars = 4 + Math.floor(next() * 86);
    const qty = next() < 0.8 ? 1 : 2 + Math.floor(next() * 3);
    prices.push((dollars * 100 + ENDINGS[Math.floor(next() * ENDINGS.length)]) * qty);
  }
  return { prices, pct: PCTS[Math.floor(next() * PCTS.length)] };
}

/**
 * Run `count` orders through two systems that each look correct on their own:
 * the cart takes the discount off the order total, the ERP adds up the per-line discounts.
 */
export function simulate(count, seed = 2026, state) {
  const s = state || { next: rng(seed), done: 0, mismatched: 0, drift: 0, worst: 0, sample: null };
  for (let i = 0; i < count; i++) {
    const o = randomOrder(s.next);
    const r = percentOff(o.prices, o.pct);
    const d = r.linesSum - r.order;
    s.done += 1;
    if (d !== 0) {
      s.mismatched += 1;
      s.drift += Math.abs(d);
      s.worst = Math.max(s.worst, Math.abs(d));
      if (!s.sample || Math.abs(d) > Math.abs(s.sample.d)) s.sample = { ...o, ...r, d };
    }
  }
  return s;
}

/** Prices from 0.01 to 99.99 where Math.floor(price * 100) loses a cent (the float-to-cents bug). */
export function floorVictims(maxCents = 9999) {
  const out = [];
  for (let c = 1; c <= maxCents; c++) {
    const price = Number(formatFixed(c, 2));
    if (Math.floor(price * 100) !== c) out.push(c);
  }
  return out;
}
