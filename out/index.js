var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker/index.js
var CAL_DEFAULT = "https://api.cal.com/v2";
var calBase = /* @__PURE__ */ __name((env) => env.CAL_BASE || CAL_DEFAULT, "calBase");
var SLOTS_VERSION = "2024-09-04";
var BOOKINGS_VERSION = "2024-08-13";
var DAY = 864e5;
var MAX_DAYS = 62;
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var json = /* @__PURE__ */ __name((body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } }), "json");
var ZONE_ALIAS = { "Asia/Calcutta": "Asia/Kolkata", "Asia/Katmandu": "Asia/Kathmandu", "Asia/Saigon": "Asia/Ho_Chi_Minh", "Asia/Rangoon": "Asia/Yangon", "Europe/Kiev": "Europe/Kyiv", "America/Buenos_Aires": "America/Argentina/Buenos_Aires" };
var validZone = /* @__PURE__ */ __name((tz) => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}, "validZone");
var isoDay = /* @__PURE__ */ __name((ms) => new Date(ms).toISOString().slice(0, 10), "isoDay");
var sameSite = /* @__PURE__ */ __name((request) => {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}, "sameSite");
var calHeaders = /* @__PURE__ */ __name((env, version) => ({ authorization: `Bearer ${env.CAL_API_KEY}`, "cal-api-version": version, "content-type": "application/json" }), "calHeaders");
var flatten = /* @__PURE__ */ __name((data) => Object.values(data || {}).flat().map((s) => typeof s === "string" ? s : s.start).filter(Boolean).map((s) => new Date(s).toISOString()), "flatten");
async function slots(url, env, ctx) {
  const from = Date.parse(url.searchParams.get("from") || "");
  const to = Date.parse(url.searchParams.get("to") || "");
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return json({ error: "bad_range" }, 400);
  const start = Math.max(from, Date.now());
  const end = Math.min(to, Date.now() + MAX_DAYS * DAY);
  if (end <= start) return json({ slots: [] });
  const out = /* @__PURE__ */ new Set();
  for (let a = Math.floor(start / DAY) * DAY; a < end; a += 14 * DAY) {
    const b = Math.min(a + 14 * DAY, Math.ceil(end / DAY) * DAY);
    const q = new URLSearchParams({ username: env.CAL_USERNAME, eventTypeSlug: env.CAL_EVENT_SLUG, start: isoDay(a), end: isoDay(b), timeZone: "UTC" });
    const key = new Request(`https://cache.internal/cal-slots?${q}`);
    let res = typeof caches !== "undefined" ? await caches.default.match(key) : void 0;
    if (!res) {
      const r = await fetch(`${calBase(env)}/slots?${q}`, { headers: calHeaders(env, SLOTS_VERSION) });
      if (!r.ok) return json({ error: "upstream", status: r.status }, 502);
      res = new Response(await r.text(), { headers: { "cache-control": "max-age=15", "content-type": "application/json" } });
      if (typeof caches !== "undefined") ctx?.waitUntil(caches.default.put(key, res.clone()));
    }
    flatten((await res.json()).data).forEach((s) => out.add(s));
  }
  const now = Date.now();
  return json({ slots: [...out].filter((s) => Date.parse(s) >= now && Date.parse(s) <= end).sort() });
}
__name(slots, "slots");
var seen = /* @__PURE__ */ new Map();
var throttled = /* @__PURE__ */ __name((ip) => {
  const now = Date.now();
  const hits = (seen.get(ip) || []).filter((t) => now - t < 6e5);
  hits.push(now);
  seen.set(ip, hits);
  if (seen.size > 500) seen.clear();
  return hits.length > 4;
}, "throttled");
async function book(request, env) {
  let b;
  try {
    b = await request.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();
  const notes = String(b.notes || "").trim();
  const start = Date.parse(b.start || "");
  const tz0 = String(b.tz || "");
  const tz = ZONE_ALIAS[tz0] || tz0;
  if (!name || name.length > 80) return json({ error: "bad_name" }, 400);
  if (!EMAIL.test(email) || email.length > 120) return json({ error: "bad_email" }, 400);
  if (notes.length > 500) return json({ error: "bad_notes" }, 400);
  if (!Number.isFinite(start) || start < Date.now() || start > Date.now() + MAX_DAYS * DAY) return json({ error: "bad_start" }, 400);
  if (!validZone(tz)) return json({ error: "bad_tz" }, 400);
  if (throttled(request.headers.get("cf-connecting-ip") || "unknown")) return json({ error: "slow_down" }, 429);
  const body = {
    start: new Date(start).toISOString(),
    attendee: { name, email, timeZone: tz, language: "en" },
    eventTypeSlug: env.CAL_EVENT_SLUG,
    username: env.CAL_USERNAME,
    ...notes ? { bookingFieldsResponses: { notes } } : {},
    metadata: { source: "umangsaija.in" }
  };
  const r = await fetch(`${calBase(env)}/bookings`, { method: "POST", headers: calHeaders(env, BOOKINGS_VERSION), body: JSON.stringify(body) });
  const text = await r.text();
  if (r.ok) return json({ ok: true });
  if (r.status === 409 || /already|not available|no_available|unavailable|booked/i.test(text)) return json({ error: "taken" }, 409);
  return json({ error: "upstream", status: r.status }, 502);
}
__name(book, "book");
var NOTES = ["where-did-the-cent-go", "testing-ai-agents"];
var loveHits = /* @__PURE__ */ new Map();
var loveThrottled = /* @__PURE__ */ __name((ip) => {
  const now = Date.now();
  const hits = (loveHits.get(ip) || []).filter((t) => now - t < 6e5);
  hits.push(now);
  loveHits.set(ip, hits);
  if (loveHits.size > 2e3) loveHits.clear();
  return hits.length > 40;
}, "loveThrottled");
async function visitorId(request, note, env) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const ua = request.headers.get("user-agent") || "";
  const bytes = new TextEncoder().encode(`${env.LOVE_SALT || "umangsaija.in field notes"}|${note}|${ip}|${ua}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
__name(visitorId, "visitorId");
async function love(request, env, url) {
  if (!env.LOVES) return json({ error: "not_configured" }, 503);
  let note = url.searchParams.get("note");
  let on;
  if (request.method === "POST") {
    let b;
    try {
      b = await request.json();
    } catch {
      return json({ error: "bad_json" }, 400);
    }
    note = b.note;
    on = b.on;
    if (typeof on !== "boolean") return json({ error: "bad_on" }, 400);
    if (loveThrottled(request.headers.get("cf-connecting-ip") || "unknown")) return json({ error: "slow_down" }, 429);
  }
  if (!NOTES.includes(note)) return json({ error: "bad_note" }, 400);
  const who = await visitorId(request, note, env);
  const stub = env.LOVES.get(env.LOVES.idFromName(note));
  const r = await stub.fetch("https://love.internal/", { method: "POST", body: JSON.stringify({ op: on === void 0 ? "read" : "set", who, on }) });
  return json(await r.json());
}
__name(love, "love");
var Loves = class {
  static {
    __name(this, "Loves");
  }
  constructor(state) {
    this.storage = state.storage;
  }
  async fetch(request) {
    const { op, who, on } = await request.json();
    const key = `v:${who}`;
    let count = await this.storage.get("count") || 0;
    let loved = Boolean(await this.storage.get(key));
    if (op === "set" && on !== loved) {
      loved = on;
      count = Math.max(0, count + (on ? 1 : -1));
      if (on) await this.storage.put(key, 1);
      else await this.storage.delete(key);
      await this.storage.put("count", count);
    }
    return new Response(JSON.stringify({ count, loved }), { headers: { "content-type": "application/json" } });
  }
};
var index_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    if (!pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (pathname === "/api/love") {
      if (!sameSite(request)) return json({ error: "forbidden" }, 403);
      if (request.method !== "GET" && request.method !== "POST") return json({ error: "not_found" }, 404);
      try {
        return await love(request, env, url);
      } catch {
        return json({ error: "server" }, 500);
      }
    }
    if (!env.CAL_API_KEY) return json({ error: "not_configured" }, 503);
    if (!sameSite(request)) return json({ error: "forbidden" }, 403);
    try {
      if (pathname === "/api/slots" && request.method === "GET") return await slots(new URL(request.url), env, ctx);
      if (pathname === "/api/book" && request.method === "POST") return await book(request, env);
      return json({ error: "not_found" }, 404);
    } catch {
      return json({ error: "server" }, 500);
    }
  }
};
export {
  Loves,
  NOTES,
  index_default as default
};
//# sourceMappingURL=index.js.map
