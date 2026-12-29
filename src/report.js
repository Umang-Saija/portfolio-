// Picks what goes in the report: at most five bugs, the worst first. What the test phone proved comes first; the code
// adds only what a phone cannot see.
const B = (sev, kind, title, hurt, steps, should, does) => ({ sev, kind, title, hurt, steps, should, does });
const OPEN = 'Open this page.', SRC = 'Open the page’s source code.';
// always true, whoever looks
const CODE = {
  robots: () => B(97, 'google', 'The whole store is closed to Google', 'Nobody can find the store by searching.', ['Open /robots.txt on your store.'], 'Google is let in.', 'Every search engine is told to stay out of all pages.'),
  noindex: () => B(94, 'google', 'Google is told to ignore this page', 'It will disappear from search. This is often left on from before launch.', [SRC, 'Search for “noindex”.'], 'No such line on a page that sells.', 'The line is there.'),
  canon: () => B(82, 'google', 'Google is sent to your test address', 'Google may list your internal copy instead of your store.', [SRC, 'Search for “canonical”.'], 'Your real address.', 'An internal one.'),
  testlink: (f) => B(80, 'broken', f.title, 'Shoppers leave your real store, or meet a page they cannot open.', [OPEN, 'Tap the marked link.'], 'A page of this store.', 'A test store.'),
  fake: () => B(75, 'broken', 'A contact link is still the sample one', 'Whoever writes or calls reaches nobody, and you never hear about it.', [OPEN, 'Tap the marked link.'], 'Your own email or phone.', 'The sample one from the theme.'),
  ld: () => B(63, 'google', 'Google cannot read your product facts', 'Prices, stars and stock can disappear from your search results.', [SRC, 'Paste it into Google’s Rich Results Test.'], 'Valid product facts.', 'They have a mistake in them, so Google skips them.'),
  padlock: () => B(56, 'broken', 'The store also opens without the padlock', 'Browsers call that copy “Not secure”.', ['Type the address with http:// in front.'], 'You are moved to the safe address.', 'The unprotected copy opens.'),
  social: (f) => B(48, 'broken', f.title, 'Shoppers who want to follow you end up somewhere else.', [OPEN, 'Tap the marked link.'], 'Your own page.', 'Not yours.'),
};
export const TESTED = { scroll: 'The front page, scrolled through from top to bottom', menu: 'The menu button, with a real tap', words: 'Broken words and prices', phone: 'Fit on a phone screen', pictures: 'Missing pictures', links: '# links, tried one by one', catalogue: 'The product list: free, test and picture-less products', 'google price': 'The price and stock Google is told', cart: 'Add to cart, with a real tap', 'checkout button': 'The cart page and its checkout button', access: 'Accessibility: names, labels and contrast', speed: 'Speed on 4G' };
export const report = (S, W) => {
  const all = (W.bugs || []).slice(), T = CODE;
  for (const f of S.found) { const m = T[f.id]; if (!m || (f.id === 'noindex' && !W.hidden && !S.facts.robots) || all.some((b) => b.id === f.id)) continue; const b = m(f); b.steps = b.steps.map((x) => x.replace(/^Open this page( on a phone)?/, `On a phone, open ${S.url.hostname.replace(/^www\./, '')}${S.url.pathname === '/' ? '' : S.url.pathname}`).replace('your store', S.url.hostname.replace(/^www\./, ''))); all.push({ id: f.id, ...b, proof: f.proof.slice(0, 4), go: f.id === 'robots' ? new URL('/robots.txt', S.url).href : '' }); }
  all.sort((a, b) => b.sev - a.sev); const top = all.slice(0, 5);
  // speed and accessibility each keep a place when they have something real to say
  for (const kind of ['speed', 'access']) { const x = all.find((b) => b.kind === kind); if (x && !top.includes(x)) { for (let i = top.length - 1; i >= 0; i--) { const others = top.filter((b) => b.kind === top[i].kind).length; if (top[i].sev < 90 && (!['speed', 'access'].includes(top[i].kind) || others > 1)) { top.splice(i, 1, x); break; } } } }
  top.sort((a, b) => b.sev - a.sev); top.more = all.length - top.length; return top;
};
