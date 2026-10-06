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
      // The live page puts a suggested next action ("Available next action: ...") inside the reply text.
      clean: (md) => md.replace(/(?:^|\n+)Available next action:[^\n]*\s*$/i, '').trim(),
      turns() {
        // Layout seen on the live site in Oct 2026 (from a structure-only diagnostic report): one unit per message,
        // keyed "<turn>:<index>:user|assistant". Assistant text lives in data-markdown-text-style="assistant-message";
        // anything else in the unit (reasoning summaries, buttons) is deliberately left out.
        const units = [
          ...document.querySelectorAll('[data-content-search-unit-key$=":user"], [data-content-search-unit-key$=":assistant"]'),
        ];
        if (units.length) {
          return units.map((el) => {
            if (el.getAttribute('data-content-search-unit-key').endsWith(':user')) {
              return {
                role: 'user',
                plain: true,
                node: el.querySelector('.whitespace-pre-wrap') || el.querySelector('[data-user-message-bubble]') || el,
              };
            }
            const roots = [...el.querySelectorAll('[data-markdown-text-style="assistant-message"]')];
            return { role: 'assistant', plain: false, nodes: roots.length ? roots : [el] };
          });
        }
        // Older layout, kept as a fallback.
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
    // Code viewers built on CodeMirror render lines as .cm-line instead of <pre>. Not yet confirmed on the live site.
    // A wrapper holding exactly one editor and no prose is treated as the code block; its short leaf label is the language.
    const editor = node.classList.contains('cm-editor') ? node : null;
    const wrapped =
      !editor && tag === 'DIV' && node.querySelectorAll('.cm-editor').length === 1 && !node.querySelector('p, li, table, h1, h2, h3, h4, h5, h6')
        ? node.querySelector('.cm-editor')
        : null;
    if (editor || wrapped) {
      const ed = editor || wrapped;
      const lines = [...ed.querySelectorAll('.cm-line')].map((l) => l.textContent);
      const label = wrapped
        ? [...node.querySelectorAll('span, div')]
            .filter((e) => !ed.contains(e) && !e.closest('button') && e.children.length === 0)
            .map((e) => e.textContent.trim())
            .find((t) => /^[A-Za-z][\w+#.-]{0,19}$/.test(t))
        : '';
      return `\n\n\`\`\`${label ? label.toLowerCase() : ''}\n${lines.join('\n')}\n\`\`\`\n\n`;
    }

    // Page chrome and screen-reader-only text are not part of the message (e.g. suggested-action chips).
    if (
      node.hasAttribute('hidden') ||
      node.getAttribute('aria-hidden') === 'true' ||
      node.classList.contains('sr-only') ||
      /^(button|menu|toolbar)$/.test(node.getAttribute('role') || '')
    ) {
      return '';
    }

    // Inline code that is a styled monospace <span> rather than a <code> element (seen on the live ChatGPT page).
    const MONO = /mono|courier|consolas|menlo/i;
    if (
      tag === 'SPAN' &&
      node.textContent.trim() &&
      node.parentElement &&
      MONO.test(getComputedStyle(node).fontFamily) &&
      !MONO.test(getComputedStyle(node.parentElement).fontFamily)
    ) {
      return `\`${node.textContent.replace(/`/g, '').trim()}\``;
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
      case 'CODE': {
        const t = node.textContent;
        // A multi-line <code> that is not inside <pre> is a code block, not inline code.
        return t.includes('\n') ? `\n\n\`\`\`\n${t.replace(/\n$/, '')}\n\`\`\`\n\n` : `\`${t.replace(/`/g, '')}\``;
      }
      case 'PRE': {
        const code = node.querySelector('code');
        const lang = ((code && code.className) || '').match(/language-([\w+#.-]+)/);
        const text = (code || node).textContent.replace(/\n$/, '');
        return `\n\n\`\`\`${lang ? lang[1] : ''}\n${text}\n\`\`\`\n\n`;
      }
      case 'A': {
        const t = kids().trim();
        let href = node.getAttribute('href') || '';
        try {
          // ChatGPT tags outbound links with ?utm_source=chatgpt.com; drop only that parameter.
          const u = new URL(href);
          if (u.searchParams.get('utm_source') === 'chatgpt.com') {
            u.searchParams.delete('utm_source');
            href = u.toString();
          }
        } catch {
          /* relative or malformed link: leave as is */
        }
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
      markdown: t.plain
        ? (t.node.innerText || t.node.textContent || '').replace(/\r\n/g, '\n').trim()
        : (site.clean || ((md) => md))(tidy((t.nodes || [t.node]).map(conv).join('\n\n'))),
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
