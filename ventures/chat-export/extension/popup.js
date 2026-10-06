import { extractConversation } from './lib/adapters.js';
import { toMarkdown, toJSON, toText, toHtml } from './lib/export.js';
import { buildHandoff } from './lib/handoff.js';
import { safeFileName, sourceLabel } from './lib/model.js';

const $ = (id) => document.getElementById(id);
let conversation = null;

function setStatus(text, warn = false) {
  const el = $('status');
  el.textContent = text;
  el.className = warn ? 'warn' : '';
}

function toast(text) {
  $('toast').textContent = text;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => ($('toast').textContent = ''), 2500);
}

// `popup.html?tabId=123` targets a specific tab; used by the automated tests, harmless otherwise.
async function targetTab() {
  const forced = Number(new URLSearchParams(location.search).get('tabId'));
  if (forced) return chrome.tabs.get(forced);
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    document.body.append(t);
    t.select();
    document.execCommand('copy');
    t.remove();
  }
}

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function openViewer() {
  await chrome.storage.session.set({ threadportConversation: conversation });
  await chrome.tabs.create({ url: chrome.runtime.getURL('viewer.html') });
}

function wire() {
  const file = (ext) => safeFileName(conversation.title, ext);
  $('copy-md').addEventListener('click', async () => {
    await copy(toMarkdown(conversation));
    toast('Copied as Markdown');
  });
  $('dl-md').addEventListener('click', () => download(file('md'), toMarkdown(conversation), 'text/markdown'));
  $('dl-json').addEventListener('click', () => download(file('json'), toJSON(conversation), 'application/json'));
  $('dl-txt').addEventListener('click', () => download(file('txt'), toText(conversation), 'text/plain'));
  $('dl-html').addEventListener('click', () => download(file('html'), toHtml(conversation), 'text/html'));
  $('pdf').addEventListener('click', openViewer);
  $('handoff').addEventListener('click', async () => {
    const h = buildHandoff(conversation);
    await copy(h.text);
    toast(`Copied. Paste it into any AI chat (about ${h.tokens.toLocaleString()} tokens).`);
  });
}

async function load() {
  const tab = await targetTab();
  if (!tab || !tab.id) return setStatus('Open a ChatGPT, Claude or Gemini chat, then click ThreadPort.', true);

  let result;
  try {
    [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: extractConversation });
  } catch {
    return setStatus('ThreadPort works on ChatGPT, Claude and Gemini chat pages.', true);
  }

  if (!result || !result.ok) {
    return setStatus(
      result && result.error === 'no-messages'
        ? 'No messages found here. Open a conversation first.'
        : 'ThreadPort works on ChatGPT, Claude and Gemini chat pages.',
      true,
    );
  }

  conversation = result.conversation;
  const n = conversation.messages.length;
  const h = buildHandoff(conversation);
  setStatus(`Found a ${sourceLabel(conversation.source)} chat.`);
  $('summary').textContent = `${conversation.title} · ${n} message${n === 1 ? '' : 's'}`;
  $('handoff-info').textContent =
    h.omitted > 0
      ? `Handoff keeps the newest ${n - h.omitted} messages to fit about ${h.tokens.toLocaleString()} tokens.`
      : `Handoff prompt is about ${h.tokens.toLocaleString()} tokens.`;
  if (conversation.source === 'gemini') {
    $('hint').hidden = false;
    $('hint').textContent = 'Gemini loads older messages as you scroll up. Scroll to the top of the chat first to include everything.';
  }
  $('actions').hidden = false;
  wire();
}

$('ver').textContent = `v${chrome.runtime.getManifest().version}`;
load();
