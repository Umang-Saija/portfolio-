# Ventures: the $10K side-hustle plan

Goal: about $10K cumulative gross revenue in 20 weeks (week 1 starts Mon 2026-10-12, week 20 ends about 2027-02-28).
Constraints agreed with Umang: global market, no cold outreach or DMs (public posts only), about 6 to 8 hours a week from
Umang, Claude does the building. Treat the target as a stretch: base rates say a single solo product has roughly a 5 to
10% chance of getting there, a portfolio with kill gates maybe 15 to 25% (judgement, not measured).

## Folder map

| Path | What |
|---|---|
| `demand-scan/SCAN.md` | The 45-minute browsing task only Umang can do (marketplaces are blocked from the sandbox), plus the week-0 checklist |
| `chat-export/` | Product #1: **ThreadPort**, a Chrome extension that exports ChatGPT, Claude and Gemini chats, local-only |

## What $10K takes

| Model | Needed |
|---|---|
| $49 lifetime | about 205 sales |
| $99 one-time | about 100 sales |
| $19/mo subscription | about 200 paying by month 5 |
| Chrome freemium at about 2% conversion | about 10K active users for about 200 payers |

## Timeline and gates

| Weeks | Work | Gate |
|---|---|---|
| 0 | Contract check, accounts, demand scan | Contract allows side income |
| 1-2 | Demand scan results, first product built and test-loaded | 3 candidates chosen from data |
| 3-8 | Ship about one small product a week, post build updates publicly 3x a week | 4 to 6 products live by week 8 |
| 9-10 | Kill the bottom half on data | About $500 cumulative or a product growing week over week |
| 11-20 | Back the 1 to 2 winners: pricing tests, lifetime-deal launch, more marketplaces | $2K by wk 12, $5K by wk 16, $10K by wk 20 |

Trajectory check at week 12: under $1K and nothing growing means $10K by week 20 is unlikely. Then choose: extend to
9 to 12 months, add the optional freelance cash floor, or pivot.

## Status

| Item | State |
|---|---|
| Demand-scan kit | Written, waiting for Umang to run it |
| Product #1 core + extension (v0.1) | Built and tested: 17 unit/policy tests and 10 browser steps pass. See `chat-export/README.md` |
| Live-site selector verification | **Not done.** Needs Umang to load the extension on one real chat per site (10 minutes, steps in `chat-export/README.md`) |
| Store listing, icons, screenshots | Listing copy, privacy policy and permission justifications drafted in `chat-export/store/`; icons done; `viewer.png` store-ready, `popup.png` needs a 1280x800 frame |
| Store zip | `npm run pack` in `chat-export/` produces `dist/threadport-0.1.0.zip` (git-ignored, regenerate any time) |
| Payments | Not set up (not needed until a paid tier ships) |

## Weekly metrics log

Fill in every Sunday. Revenue is gross, before fees.

| Week | Products live | Installs / users | Paid customers | Revenue this week | Cumulative | Notes |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | $0 | $0 | |

## Risks to keep in front of us

- Marketplace demand is unverified until the scan is done; I could not read Chrome, Shopify, Product Hunt or Reddit from the sandbox.
- AI-chat export is a crowded category and depends on third-party page structure that can change without notice.
- Payments for an Indian seller selling abroad need a CA conversation (GST export treatment, FIRC paperwork, merchant-of-record effects).
- Sources behind the plan are partly vendor blogs; numbers are directional.
