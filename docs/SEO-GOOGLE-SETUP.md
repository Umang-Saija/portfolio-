# SEO — get found on Google (after code deploy)

Technical SEO (meta tags, sitemap, JSON-LD, robots.txt) is in the repo. Rankings also need **Search Console** and time.

## 1. Google Search Console (required)

1. Open **https://search.google.com/search-console**
2. **Add property** → **URL prefix**: `https://umangsaija.in`
3. Verify ownership — this repo already includes `google66a8462d0e9248fa.html` at the site root (HTML tag method may also be available in the Search Console UI)
4. After verification: **Sitemaps** → submit `https://umangsaija.in/sitemap.xml`
5. **URL inspection** → enter `https://umangsaija.in/` → **Request indexing**

Repeat URL inspection for `https://umangsaija.in/services.html` if you want both pages indexed quickly.

## 2. Bing Webmaster Tools (optional, 5 min)

1. **https://www.bing.com/webmasters**
2. Add site `https://umangsaija.in`
3. Import from Google Search Console or verify manually
4. Submit the same sitemap URL

## 3. LinkedIn / social previews

- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) → `https://umangsaija.in`
- [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/)

## 4. What helps rankings (ongoing)

- Use **https://umangsaija.in** on LinkedIn, résumé, email signature, Credly
- Post portfolio updates on LinkedIn with the link (not only the workers.dev URL)
- Ask colleagues for LinkedIn recommendations (you already showcase these)
- Keep page fast — Cloudflare CDN + lazy intro video help Core Web Vitals

## 5. Realistic expectations

- New `.in` domains often take **days to a few weeks** for first Google results
- “Top in search” for competitive terms (e.g. “QA Engineer”) takes **months** and backlinks — your name (`Umang Saija`, `Umangkumar Saija`) will rank faster

## Files in this project

| File | Purpose |
|------|---------|
| `sitemap.xml` | Pages for crawlers |
| `robots.txt` | Allow crawling + sitemap URL |
| `index.html` / `services.html` | Meta, Open Graph, Twitter, JSON-LD |
| `llms.txt` | AI/crawler summary (optional standard) |
| `humans.txt` | Human-readable site credits |
