// Picks what goes in the report: at most five bugs, the worst first. What the test phone proved comes first; the code
// adds only what a phone cannot see. Without the phone, the code has to do.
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
// only when the phone could not look for itself
const ALONE = {
  leak: (f) => B(90, 'broken', f.title, 'It tells a buyer that nobody checked.', [OPEN, 'Read the marked line.'], 'Real words.', 'Code.'),
  zero: () => B(90, 'google', 'Google is told this product costs 0', 'Google can show that price, or drop the product.', [SRC, 'Search for “price”.'], 'The real price.', '0.'),
  price: () => B(86, 'google', 'The page gives two different prices', 'One of them is wrong, and Google or a shopper sees it.', [SRC, 'Compare the two prices in the code.'], 'One price.', 'Two.'),
  broken: (f) => B(85, 'broken', f.title, 'The shopper taps, meets a dead end, and leaves.', [OPEN, 'Tap the marked link.'], 'A page.', 'An error page.'),
  nopic: (f) => B(77, 'broken', f.title, 'Shoppers see a gap.', [OPEN, 'Look at the marked place.'], 'A picture.', 'The file does not exist.'),
  sample: (f) => B(74, 'broken', f.title, 'It tells a buyer the store is not finished.', [OPEN, 'Read the marked line.'], 'Your own words.', 'The theme’s.'),
  slow: (f) => B(f.rank === 1 ? 78 : 60, 'speed', f.title, 'Nothing can show before that.', ['Open this page on its first visit and count.'], 'An answer in under 0.8 seconds.', 'Much longer, two times in a row.'),
  mute: (f) => B(f.rank === 2 ? 60 : 44, 'access', f.title, f.why, [OPEN, 'Turn on VoiceOver or TalkBack.', 'Touch the marked place.'], 'The phone says what it does.', 'It says only “button” or “link”.'),
  fat: (f) => B(55, 'speed', f.title, 'On mobile data each of these can take seconds.', [OPEN, 'Look at the picture sizes in the Network list.'], 'About 200 KB each.', 'Much more.'),
  title: (f) => B(55, 'google', f.title, 'This is the blue line people see in Google.', [OPEN, 'Look at the browser tab.'], 'Your store’s name and what you sell.', 'Nothing useful.'),
  viewport: () => B(80, 'phone', 'The page is not set up for phones', 'Phones draw the whole desktop page, tiny.', ['Open this page on a phone.'], 'Text you can read.', 'A tiny desktop page.'),
  field: (f) => B(50, 'access', f.title, f.why, [OPEN, 'Turn on VoiceOver or TalkBack.', 'Touch the marked field.'], 'The phone says what to type.', 'It says “edit text”.'),
  zoom: () => B(50, 'access', 'Zooming in is switched off', 'People who need bigger text cannot pinch to zoom on many phones.', ['Open this page on a phone.', 'Try to zoom in with two fingers.'], 'The page gets bigger.', 'One line in the code forbids it.'),
  alt: (f) => B(47, 'access', f.title, f.why, [OPEN, 'Turn on VoiceOver or TalkBack.', 'Touch the marked picture.'], 'The phone describes it.', 'It reads a file name, or nothing.'),
  share: () => B(45, 'google', 'Shared links have no picture', 'On WhatsApp or Instagram the store arrives as plain text.', ['Send yourself this link on WhatsApp.'], 'A picture.', 'Only text.'),
};
export const TESTED = { scroll: 'The whole front page, swiped through like a thumb does', menu: 'The menu button, with a real tap', words: 'Broken words and prices', phone: 'Fit on a phone screen', pictures: 'Missing pictures', links: '# links, tried one by one', catalogue: 'The product list: free, test and picture-less products', 'google price': 'The price and stock Google is told', cart: 'Add to cart, with a real tap', 'checkout button': 'The cart page and its checkout button', access: 'Accessibility: names, labels and contrast', speed: 'Speed on 4G' };
export const report = (S, W) => {
  const all = (W.bugs || []).slice(), T = W.error ? { ...CODE, ...ALONE } : CODE, W0 = { title: 'title', noindex: 'search', robots: 'search', canon: 'search', ld: 'search', zero: 'search', price: 'search', share: 'share' };
  for (const f of S.found) { const m = T[f.id]; if (!m || (f.id === 'noindex' && !W.error && !W.hidden && !S.facts.robots) || all.some((b) => b.id === f.id)) continue; const b = m(f); b.steps = b.steps.map((x) => x.replace(/^Open this page( on a phone)?/, `On a phone, open ${S.url.hostname.replace(/^www\./, '')}${S.url.pathname === '/' ? '' : S.url.pathname}`).replace('your store', S.url.hostname.replace(/^www\./, ''))); all.push({ id: f.id, ...b, proof: f.proof.slice(0, 4), nodes: f.nodes.length ? f.nodes : [W0[f.id] || 'address'], go: f.id === 'robots' ? new URL('/robots.txt', S.url).href : '' }); }
  all.sort((a, b) => b.sev - a.sev); const top = all.slice(0, 5);
  // speed and accessibility each keep a place when they have something real to say
  for (const kind of ['speed', 'access']) { const x = all.find((b) => b.kind === kind); if (x && !top.includes(x)) { for (let i = top.length - 1; i >= 0; i--) { const others = top.filter((b) => b.kind === top[i].kind).length; if (top[i].sev < 90 && (!['speed', 'access'].includes(top[i].kind) || others > 1)) { top.splice(i, 1, x); break; } } } }
  top.sort((a, b) => b.sev - a.sev); top.more = all.length - top.length; return top;
};
