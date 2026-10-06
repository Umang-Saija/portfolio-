import { normalizeConversation, sourceLabel, speaker } from './model.js';
import { esc, markdownToHtml } from './markdown-html.js';

const day = (iso) => String(iso).slice(0, 10);

export function toMarkdown(raw) {
  const c = normalizeConversation(raw);
  const out = [`# ${c.title}`, '', `Exported from ${sourceLabel(c.source)} on ${day(c.exportedAt)}`];
  if (c.url) out.push(`Source: ${c.url}`);
  for (const m of c.messages) out.push('', `## ${speaker(m.role, c.source)}`, '', m.markdown);
  return `${out.join('\n')}\n`;
}

export function toJSON(raw) {
  return `${JSON.stringify(normalizeConversation(raw), null, 2)}\n`;
}

export function toText(raw) {
  const c = normalizeConversation(raw);
  const out = [c.title, `Exported from ${sourceLabel(c.source)} on ${day(c.exportedAt)}`];
  for (const m of c.messages) out.push('', `${speaker(m.role, c.source)}:`, m.markdown);
  return `${out.join('\n')}\n`;
}

/** Body markup only (used by the viewer page). Every value is escaped; content goes through markdownToHtml. */
export function renderConversationBody(raw) {
  const c = normalizeConversation(raw);
  const msgs = c.messages
    .map(
      (m) =>
        `<section class="msg ${m.role}"><h2 class="who">${esc(speaker(m.role, c.source))}</h2>${markdownToHtml(m.markdown)}</section>`,
    )
    .join('\n');
  return `<header class="doc-head"><h1>${esc(c.title)}</h1><p class="meta">Exported from ${esc(
    sourceLabel(c.source),
  )} on ${esc(day(c.exportedAt))}</p></header>\n${msgs}`;
}

export const PRINT_CSS = `
:root{color-scheme:light}
body{font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1b1b1f;background:#fff;max-width:760px;margin:2rem auto;padding:0 1.25rem}
.doc-head h1{font-size:1.6rem;margin:0 0 .25rem}.meta{color:#6b6b76;margin:0 0 1.5rem;font-size:.9rem}
.msg{margin:0 0 1.25rem;padding:.9rem 1.1rem;border-radius:12px;border:1px solid #e6e6ee;break-inside:avoid-page}
.msg.user{background:#f4f6ff}.who{font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;color:#4a4a58;margin:0 0 .4rem}
pre{background:#14141a;color:#f2f2f7;padding:.8rem 1rem;border-radius:8px;overflow:auto;white-space:pre-wrap;word-break:break-word;font-size:.85rem}
code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.9em}p code,li code{background:#eceef6;padding:.05em .3em;border-radius:4px}
table{border-collapse:collapse;margin:.6rem 0}th,td{border:1px solid #d6d6e0;padding:.3rem .6rem;text-align:left}
blockquote{margin:.6rem 0;padding-left:.9rem;border-left:3px solid #c9c9d6;color:#4a4a58}
@media print{body{margin:0;max-width:none}.msg{border-color:#ccc}.no-print{display:none}}
`;

export function toHtml(raw) {
  const c = normalizeConversation(raw);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(
    c.title,
  )}</title><style>${PRINT_CSS}</style></head><body>${renderConversationBody(c)}</body></html>\n`;
}
