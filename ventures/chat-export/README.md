# ThreadPort (working name): AI chat exporter

A Manifest V3 Chrome extension that exports ChatGPT, Claude and Gemini conversations to Markdown, PDF, JSON, text or
HTML, and builds a "handoff prompt" so a different AI can continue the conversation. Fully local: no network calls,
no analytics, no account. Minimal permissions (`activeTab`, `scripting`, `storage`) and **no host permissions**, so
nothing is read until the user clicks the toolbar button.

Status: **v0.1, not published.** Working name only; run a trademark and store-name check before publishing.

## What is verified and what is not

| Claim | Evidence |
|---|---|
| Export formats, Markdown to HTML renderer, handoff prompt, token budgeting | 14 unit tests (`npm test`) |
| HTML export cannot run injected script, create tags or javascript: links from chat content | Unit test plus a browser test with a hostile page; I broke the escaping on purpose and the test failed, so it is not vacuous |
| No network calls, no remote code, no inline scripts, minimal permissions | `test/policy.test.js` enforces it on every run |
| Popup, downloads, PDF viewer work in a real Chromium with the real extension loaded | `npm run test:e2e` (10 steps) |
| ChatGPT adapter matches the live site | **Partly.** v0.1.0 found no messages on the live page. v0.1.1 was rewritten from a structure-only diagnostic report of the live page (Oct 2026): messages are units keyed `:user` / `:assistant`, assistant text is in `data-markdown-text-style="assistant-message"`. A real handoff export then showed the code block, nested list and table correct, plus three defects fixed in v0.1.2: a leaked "Available next action" suggestion line, inline code without backticks (styled monospace spans), and a `utm_source=chatgpt.com` link parameter. The fixes use general rules (skip sr-only / role=button / aria-hidden, treat monospace spans as code) plus one ChatGPT-specific text cleanup, because the real element was never inspected. |
| Claude and Gemini adapters match the live sites | **NOT VERIFIED.** Written from knowledge of each site's markup and tested only against hand-written fixtures. Expect the same kind of drift ChatGPT had. |

These sites are unreachable from the build sandbox, so the live check below is the only real proof. `scripts/diagnose.js` and
`scripts/diagnose-code.js` print a page's structure (never its text) so selectors can be fixed from real data.

## Verify on the live sites (10 minutes, you)

1. `chrome://extensions` → turn on Developer mode → **Load unpacked** → choose the `extension/` folder.
2. Open a real chat on each of chatgpt.com, claude.ai and gemini.google.com (use one with a code block, a list and a table).
3. Click the ThreadPort toolbar icon. You should see "Found a ... chat", the right title and message count.
4. Click **Copy as Markdown** and paste into a text editor. Check roles, order, code fences, lists, tables.
5. Click **Save as PDF**, then print to PDF. Check it reads cleanly.
6. Report back per site: works, partly works (what is wrong), or "no chat found".

If a site fails, only `SITES` in `extension/lib/adapters.js` needs to change. Send me the failing page's relevant HTML
(right-click a message, Inspect, copy the outer HTML of one user turn and one assistant turn) and I will fix the selectors.

Known limits: Gemini loads older messages lazily, so the user has to scroll to the top first (the popup says so).
Images are exported as `[image: alt]` placeholders. Very long chats are fine for export; the handoff prompt trims to
about 12K tokens by default, keeping the newest messages.

## Develop

```bash
npm install
npm test           # unit + policy tests, no browser
npm run test:e2e   # loads the extension in Chromium (needs Playwright's Chromium)
npm run icons      # regenerate extension/icons
npm run pack       # dist/threadport-<version>.zip for the Chrome Web Store
```

Layout:

```
extension/
  manifest.json
  popup.html|css|js        toolbar popup
  viewer.html|js           print-friendly page behind "Save as PDF"
  lib/adapters.js          per-site DOM to Markdown, injected into the page (self-contained function)
  lib/model.js             normalised conversation, file names
  lib/export.js            Markdown, JSON, text, HTML
  lib/markdown-html.js     safe Markdown to HTML (escape first, http(s) links only)
  lib/handoff.js           handoff prompt and token budget
test/                      core + policy unit tests, fixtures, Playwright e2e
store/                     listing copy, privacy policy, permission justifications, screenshots
```

## Monetisation plan (not built yet, on purpose)

Ship free first to collect installs and reviews. Add a paid tier only when there is traffic: candidates are bulk export of
all chats, search across saved chats, Notion/Obsidian export, and unlimited handoff. Price points seen in the category:
about $2 to $10 a month, €19 one-time, up to $99 lifetime. Payments need a merchant-of-record account and a CA
conversation first. Kill rule from the demand scan: stop if the leaders show nothing above 20K users or are all 4.7+ and
recently updated.
