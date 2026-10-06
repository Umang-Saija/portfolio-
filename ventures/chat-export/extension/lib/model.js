/** Normalised conversation shared by every site adapter and exporter. */

const LABELS = { chatgpt: 'ChatGPT', claude: 'Claude', gemini: 'Gemini' };

export const sourceLabel = (source) => LABELS[source] || String(source || 'AI chat');

export function normalizeConversation(raw) {
  const r = raw || {};
  const messages = (Array.isArray(r.messages) ? r.messages : [])
    .map((m) => ({
      role: m && m.role === 'user' ? 'user' : 'assistant',
      markdown: String((m && m.markdown) ?? '').replace(/\r\n/g, '\n').trim(),
    }))
    .filter((m) => m.markdown.length > 0);

  return {
    source: String(r.source || 'unknown'),
    title: String(r.title || '').trim() || 'Untitled conversation',
    url: String(r.url || ''),
    exportedAt: String(r.exportedAt || new Date().toISOString()),
    messages,
  };
}

/** Display name for a message author in human-facing exports. */
export const speaker = (role, source) => (role === 'user' ? 'You' : sourceLabel(source));

export function safeFileName(title, ext) {
  const slug = String(title || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/g, '');
  return `${slug || 'conversation'}.${ext}`;
}
