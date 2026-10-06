/**
 * Runs INSIDE the chat page. It is injected with chrome.scripting.executeScript({ func }) and tested with
 * page.evaluate(), so it must stay self-contained: no imports and no references to outer scope.
 *
 * Per-site selectors live in SITES below and are the only thing to edit when a site changes its markup.
 * They are written from knowledge of each site's markup and have NOT been verified against the live sites
 * from the build sandbox (those hosts are unreachable there). Verify with one real chat per site.
 *
 * Returns { ok: true, conversation } or { ok: false, error: 'unsupported-site' | 'no-messages' }.
 */
export function extractConversation() {
  const SITES = [
    {
      id: 'chatgpt',
      hosts: ['chatgpt.com', 'chat.openai.com'],
      titleStrip: /\s*[|\-–—]\s*ChatGPT\s*$/i,
      genericTitle: /^ChatGPT$/i,
      turns() {
        return [...document.querySelectorAll('[data-message-author-role]')]
          .map((el) => {
            const role = el.getAttribute('data-message-author-role');
            if (role === 'user') return { role, plain: true, node: el.querySelector('.whitespace-pre-wrap') || el };
            if (role === 'assistant') return { role, plain: false, node: el.querySelector('.markdown') || el };
            return null;
          })
          .filter(Boolean);
      },
    },
    {
      id: 'claude',
      hosts: ['claude.ai'],
      titleStrip: /\s*[|\-–—]\s*Claude\s*$/i,
      genericTitle: /^Claude$/i,
      turns() {
        const nodes = [
          ...document.querySelectorAll('[data-testid="user-message"], .font-claude-response, .font-claude-message'),
        ];
        return nodes
          .filter((n) => !nodes.some((o) => o !== n && o.contains(n)))
          .map((n) =>
            n.matches('[data-testid="user-message"]')
              ? { role: 'user', plain: true, node: n }
              : { role: 'assistant', plain: false, node: n },
          );
      },
    },
    {
      id: 'gemini',
      hosts: ['gemini.google.com'],
      titleStrip: /\s*[|\-–—]\s*(Google\s+)?Gemini\s*$/i,
      genericTitle: /^(Google\s+)?Gemini$/i,
      turns() {
        return [...document.querySelectorAll('user-query, model-response')].map((el) =>
          el.tagName.toLowerCase() === 'user-query'
            ? { role: 'user', plain: true, node: el.querySelector('.query-text') || el }
            : {
                role: 'assistant',
                plain: false,
                node: el.querySelector('message-content') || el.querySelector('.markdown') || el,
              },
        );
      },
    },
  ];

  const host = location.hostname;
  const site = SITES.find((s) => s.hosts.some((h) => host === h || host.endsWith(`.${h}`)));
  if (!site) return { ok: false, error: 'unsupported-site' };

  // ---- HTML to Markdown ----------------------------------------------------------------------------
  const SKIP = new Set(['SCRIPT', 'STYLE', 'BUTTON', 'SVG', 'NOSCRIPT', 'TEMPLATE']);

  function conv(node) {
    if (node.nodeType === 3) return node.nodeValue.replace(/\s+/g, ' ');
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toUpperCase();
    if (SKIP.has(tag)) return '';
    const kids = () => [...node.childNodes].map(conv).join('');

    if (node.classList.contains('katex-display')) {
      const a = node.querySelector('annotation');
      return a ? `\n\n$$\n${a.textContent.trim()}\n$$\n\n` : kids();
    }
    if (node.classList.contains('katex')) {
      const a = node.querySelector('annotation');
      return a ? `$${a.textContent.trim()}$` : kids();
    }

    switch (tag) {
      case 'BR':
        return '\n';
      case 'STRONG':
      case 'B': {
        const t = kids().trim();
        return t ? `**${t}**` : '';
      }
      case 'EM':
      case 'I': {
        const t = kids().trim();
        return t ? `*${t}*` : '';
      }
      case 'CODE':
        return `\`${node.textContent.replace(/`/g, '')}\``;
      case 'PRE': {
        const code = node.querySelector('code');
        const lang = ((code && code.className) || '').match(/language-([\w+#.-]+)/);
        const text = (code || node).textContent.replace(/\n$/, '');
        return `\n\n\`\`\`${lang ? lang[1] : ''}\n${text}\n\`\`\`\n\n`;
      }
      case 'A': {
        const t = kids().trim();
        const href = node.getAttribute('href') || '';
        return t && /^https?:\/\//i.test(href) ? `[${t}](${href})` : t;
      }
      case 'IMG': {
        const alt = (node.getAttribute('alt') || '').trim();
        return alt ? `[image: ${alt}]` : '[image]';
      }
      case 'H1':
      case 'H2':
      case 'H3':
      case 'H4':
      case 'H5':
      case 'H6':
        return `\n\n${'#'.repeat(Number(tag[1]))} ${kids().trim()}\n\n`;
      case 'P':
        return `\n\n${kids().trim()}\n\n`;
      case 'HR':
        return '\n\n---\n\n';
      case 'BLOCKQUOTE': {
        const inner = tidy(kids());
        return inner ? `\n\n${inner.split('\n').map((l) => `> ${l}`).join('\n')}\n\n` : '';
      }
      case 'UL':
      case 'OL': {
        const ordered = tag === 'OL';
        const start = ordered ? parseInt(node.getAttribute('start') || '1', 10) || 1 : 1;
        const items = [...node.children]
          .filter((c) => c.tagName === 'LI')
          .map((li, idx) => {
            const marker = ordered ? `${start + idx}. ` : '- ';
            const pad = ' '.repeat(marker.length);
            const own = [];
            const nested = [];
            for (const k of li.childNodes) {
              (k.nodeType === 1 && /^(UL|OL)$/.test(k.tagName) ? nested : own).push(k);
            }
            const text = own.map(conv).join('').trim();
            const head = marker + text.replace(/\n/g, `\n${pad}`);
            const subs = nested.map((k) => conv(k).trim()).filter(Boolean).map((b) => b.replace(/^/gm, pad));
            return [head, ...subs].join('\n');
          });
        return `\n\n${items.join('\n')}\n\n`;
      }
      case 'TABLE': {
        const rows = [...node.querySelectorAll('tr')].map((tr) =>
          [...tr.children].map((c) => conv(c).trim().replace(/\|/g, '\\|').replace(/\s*\n+\s*/g, ' ')),
        );
        if (!rows.length) return '';
        const cols = Math.max(...rows.map((r) => r.length));
        const line = (r) => `| ${Array.from({ length: cols }, (_, i) => r[i] || '').join(' | ')} |`;
        return `\n\n${line(rows[0])}\n| ${Array(cols).fill('---').join(' | ')} |\n${rows.slice(1).map(line).join('\n')}\n\n`;
      }
      default:
        return kids();
    }
  }

  // Collapse blank-line runs and trailing spaces, but never inside fenced code.
  function tidy(md) {
    return md
      .split(/(```[\s\S]*?```)/g)
      .map((part, i) => (i % 2 ? part : part.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n')))
      .join('')
      .trim();
  }

  // ---- Collect -------------------------------------------------------------------------------------
  const messages = site
    .turns()
    .map((t) => ({
      role: t.role,
      markdown: t.plain ? (t.node.innerText || t.node.textContent || '').replace(/\r\n/g, '\n').trim() : tidy(conv(t.node)),
    }))
    .filter((m) => m.markdown.length > 0);

  if (!messages.length) return { ok: false, error: 'no-messages' };

  let title = (document.title || '').replace(site.titleStrip, '').trim();
  if (!title || site.genericTitle.test(title)) {
    const firstUser = messages.find((m) => m.role === 'user');
    title = firstUser ? firstUser.markdown.split('\n')[0].slice(0, 70).trim() : '';
  }

  return {
    ok: true,
    conversation: {
      source: site.id,
      title,
      url: location.href,
      exportedAt: new Date().toISOString(),
      messages,
    },
  };
}
