# Demand scan (about 45 minutes, done by you in a normal browser)

Why you: the marketplaces below are blocked from my sandbox, so I cannot read them. Everything here is public
browsing. No accounts needed, no messages sent to anyone.

Do it in one sitting. Paste raw notes into the chat; I will rank and build. Rough notes are fine.

---

## Part A: Chrome Web Store (20 min)

### A1. The AI-chat export category (product #1's market)

Search each of these on <https://chromewebstore.google.com>: `chatgpt export`, `claude export`, `gemini export`,
`ai chat export pdf`, `save chatgpt conversation`.

For the top 10 results overall, note: **name, users, rating, review count, last updated, free/paid (and price)**.

What I am looking for:

| Signal | Good for us | Bad for us |
|---|---|---|
| Users | Several results with 20K to 500K users (people want it) | Nothing above 5K (no demand) |
| Rating | Leaders below 4.3 or many 1 to 3 star reviews that name a missing feature | Everyone 4.7+ with thousands of reviews |
| Freshness | Leaders not updated for 6+ months | All updated this month |
| Price | Visible paid tiers or lifetime deals | Everything free, nobody charging |

Also read the 5 most recent 1 to 3 star reviews of the top 3. Copy anything like "doesn't export X", "breaks on long chats",
"want Obsidian/Notion", "need bulk export". Those lines are the feature list.

### A2. The Manifest V2 purge (the timing opportunity)

Search reports say Chrome removed every remaining Manifest V2 extension listing on 2026-08-31 (I could not confirm this
from the sandbox, so please check: if you open a very old popular extension and it says it is unavailable or no longer
supported, that is the signal). Dead extensions leave users searching for a replacement.

Search these categories and note any extension with **more than 100K users that is marked unsupported, removed, or has
not been updated in 2+ years**: `tab manager`, `screenshot`, `json viewer`, `css inspector`, `color picker`,
`cookie editor`, `note taking`, `pdf`, `bookmark`, `text expander`, `clipboard`, `window resizer`.

Optional shortcuts (named in search results, **I have not verified them**, treat with care): `profitable.app/chrome`
and `il.ly/business/extensions` claim to list outdated extensions with user counts.

Record per find: **name, users, last update, what it did, whether a replacement already exists with decent users.**

---

## Part B: Shopify App Store (10 min)

On <https://apps.shopify.com> search: `minimum order quantity`, `order limits`, `cart validation`, `wholesale pricing`.

For the top 8: **name, rating, review count, price, date of newest review.**
Read the 1 to 3 star reviews of the top 3. What do merchants say is missing?

Context: native B2B reached all paid Shopify plans in April 2026, but reports say MOQ enforcement at checkout and the
3-catalog limit on non-Plus plans are still gaps. This part tells us whether that is real.

---

## Part C: Apify ideas board (5 min)

Open <https://apify.com/ideas>. Note the **top 10 most up-voted ideas not yet built**, with votes.
Per-result prices on Apify are tiny ($0.004 to $0.008), so only note ideas where one result is worth real money to the
buyer (enriched, structured, hard-to-get data), and skip anything that needs scraping personal data or breaks a site's terms.

---

## Part D: Product Hunt (5 min)

On <https://www.producthunt.com> look at the last 30 days of launches tagged Chrome extensions and developer tools.
Note any with 300+ upvotes: **name, what it does, price, and what commenters ask for.**

---

## Part E: Score sheet (5 min)

One row per idea you saw (I will add my own too):

| Idea | Channel | Demand (1-5) | Incumbents weak? (1-5) | Build days | Price ceiling | Notes |
|---|---|---|---|---|---|---|
| | | | | | | |

**Decision rule for the top 3:** demand 4+, incumbents weak 3+, build time 5 days or less, price ceiling at least $19 one-time
or $5/month. Ties go to the idea that can be sold through search on the marketplace itself.

**Kill rule for product #1 (AI chat export):** if the top 10 results show nothing above 20K users, or every leader is 4.7+
and updated this month, we stop building it and move to the best MV2-replacement idea from A2.

---

## Week 0 checklist (also yours)

- [ ] Read your employment contract for exclusivity, moonlighting, and IP clauses. If unclear, get written consent first.
- [ ] Do not use any employer or client data, tools or know-how in anything we build.
- [ ] Create a separate Google account or alias for the business (store listings and payout accounts).
- [ ] Chrome Web Store developer account (one-time registration fee, currently about $5; check the signup page).
- [ ] Decide the public handle you will post build-in-public updates under (public posts only, no DMs).
- [ ] Later, before the first paid sale: a merchant-of-record account (Polar or Dodo Payments) and a CA conversation
  about GST and FIRC treatment. This does not block building.
