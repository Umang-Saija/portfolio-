import { normalizeConversation, sourceLabel } from './model.js';

/** Rough token estimate: about 4 characters per token for English prose and code. */
export const estimateTokens = (text) => Math.ceil(String(text).length / 4);

const label = (role) => (role === 'user' ? 'User' : 'Assistant');

/**
 * Builds a paste-ready prompt that lets a different model continue the conversation.
 * Keeps the newest messages that fit `maxTokens`; if even the newest message is too big, its tail is kept.
 */
export function buildHandoff(raw, { maxTokens = 12000 } = {}) {
  const c = normalizeConversation(raw);

  const header = [
    `I am continuing a conversation I started in ${sourceLabel(c.source)}.`,
    `Title: ${c.title}`,
    '',
    'The transcript is below. Read it and treat it as our shared history. Continue from the last message.',
    'Do not summarise the transcript back to me. If the last message is a question or a request, answer it; otherwise wait for my next instruction.',
    '',
    '--- BEGIN TRANSCRIPT ---',
  ].join('\n');
  const footer = '--- END TRANSCRIPT ---';

  const budget = Math.max(200, maxTokens * 4 - header.length - footer.length - 160);
  const blocks = c.messages.map((m) => `${label(m.role)}:\n${m.markdown}`);

  const kept = [];
  let used = 0;
  for (let i = blocks.length - 1; i >= 0; i -= 1) {
    const cost = blocks[i].length + 2;
    if (used + cost <= budget) {
      kept.unshift(blocks[i]);
      used += cost;
      continue;
    }
    if (kept.length === 0) {
      const room = Math.max(0, budget - 40);
      kept.unshift(`${blocks[i].slice(0, blocks[i].indexOf('\n') + 1)}[...earlier part of this message cut...]\n${blocks[i].slice(-room)}`);
    }
    break;
  }

  const omitted = blocks.length - kept.length;
  const note = omitted > 0 ? `[${omitted} earlier message${omitted === 1 ? '' : 's'} left out to fit the length limit.]\n\n` : '';
  const text = `${header}\n${note}${kept.join('\n\n')}\n${footer}\n`;
  return { text, tokens: estimateTokens(text), omitted };
}
