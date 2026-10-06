import { PRINT_CSS, renderConversationBody } from './lib/export.js';

const BAR_CSS = `
#bar{position:sticky;top:0;display:flex;gap:.75rem;align-items:center;padding:.6rem 1rem;background:#f3f3f9;border-bottom:1px solid #dcdce6;font:14px system-ui,sans-serif;color:#4a4a58}
#bar button{padding:.45rem .9rem;border:0;border-radius:8px;background:#4f46e5;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}
`;

const style = document.createElement('style');
style.textContent = PRINT_CSS + BAR_CSS;
document.head.append(style);

document.getElementById('print').addEventListener('click', () => window.print());

const { threadportConversation } = await chrome.storage.session.get('threadportConversation');
const doc = document.getElementById('doc');

if (threadportConversation) {
  document.title = threadportConversation.title || 'ThreadPort';
  // renderConversationBody escapes every value and only emits tags from our own Markdown renderer.
  doc.innerHTML = renderConversationBody(threadportConversation);
} else {
  doc.textContent = 'Nothing to show. Open a chat and use ThreadPort again.';
}
