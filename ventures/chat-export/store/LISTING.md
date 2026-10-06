# Chrome Web Store listing draft (not submitted)

Working name: **ThreadPort: AI Chat Exporter**. Check the name against existing listings and trademarks first.
Do not put "ChatGPT", "Claude" or "Gemini" in the extension name; mention them only descriptively in the text below.

## Short description (132 characters max)

Export ChatGPT, Claude and Gemini chats to Markdown, PDF, JSON or text, or hand them to another AI. Local only.

## Detailed description

ThreadPort saves your AI conversations in formats you can keep, search and reuse.

What it does
- Copy or download a chat as Markdown, JSON, plain text or HTML
- Save as PDF with a clean, print-ready layout (code blocks, lists and tables preserved)
- Copy a handoff prompt so a different AI can pick up the conversation where you left off, trimmed to fit a length limit
- Works on ChatGPT, Claude and Gemini chat pages

Private by design
- Everything runs on your device. No account, no upload, no analytics, no tracking.
- It reads a page only when you click the toolbar button.
- It asks for the fewest permissions possible and has no access to your other sites.

How to use
1. Open a conversation.
2. Click the ThreadPort icon.
3. Choose Copy, Download, Save as PDF, or Copy handoff prompt.

Tip: Gemini loads older messages as you scroll up, so scroll to the top of the chat first to include everything.

ThreadPort is an independent tool and is not affiliated with, endorsed by, or sponsored by OpenAI, Anthropic or Google.

## Single purpose (store form)

Export the currently open AI chat conversation to common file formats, or to a prompt that another AI can continue from.

## Permission justifications (store form)

| Permission | Why |
|---|---|
| `activeTab` | Lets the extension read the chat page the user is looking at, only after the user clicks the toolbar button. No always-on access to any site. |
| `scripting` | Runs the extraction function in that one tab to read the visible conversation. |
| `storage` | Uses session storage only to pass the conversation from the popup to the "Save as PDF" page. Cleared when the browser session ends. |

No host permissions, no remote code, no network requests. (Enforced by `test/policy.test.js`.)

## Data usage disclosures (store form)

Collects no user data. Nothing is transmitted off the device. Tick none of the data-collection categories; certify the
three limited-use statements (no sale, no unrelated use, no creditworthiness use).

## Screenshots

`store/screenshots/viewer.png` (1280x800) is store-ready as is. `popup.png` is a raw 340x460 capture; place it on a
1280x800 canvas with a caption before uploading. Add one more showing the handoff flow once the live-site check passes.
A 440x280 small promo tile is optional.
