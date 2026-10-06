# LinkedIn & social image guide

Use the **right file** for each place: the aspect ratios are different.

| File | Size | Use on LinkedIn |
|------|------|-----------------|
| `og-card.png` | 1200 x 630 (wide) | **Do not** upload as a post image. Only for link previews when you paste your URL in a post. |
| `linkedin-post.png` | 1080 x 1350 (portrait 4:5) | **Create post > Add image**: portfolio announcement, "new site live", etc. |
| `linkedin-banner.png` | 1584 x 396 (wide banner) | **Profile > Background photo** (cover behind your headshot). |
| `linkedin-banner@2x.png` | 3168 x 792 | Same banner at double resolution. Upload this one if LinkedIn accepts it, since it stays sharpest on retina screens. |

## LinkedIn banner

Current design: QA Analyst at Anatta Design, name, one-line tagline, skills and location. Calm dark background with a soft warm glow.

LinkedIn places your **profile photo over the bottom-left** of the banner and crops the sides on phones, so all text sits inside x 320 to 1400. Nothing important is under the photo.

The banner is generated from code, not drawn by hand:

- Source: `scripts/brand/linkedin-banner.html`
- Render: `node scripts/brand/render-banner.mjs` (needs `npm install` once in `scripts/film`, which provides Playwright)
- Output: `linkedin-banner.png` and `linkedin-banner@2x.png` in this folder
- Check image with a fake profile photo circle: `node scripts/brand/render-banner.mjs <out-dir> <check-dir>`
- Variant with a portrait on the right: add `portrait` as the fourth argument (writes `linkedin-banner-portrait*.png`)

To change the wording, edit the text in the HTML and run the render command again.

## Quick steps

### Announce your portfolio (post with image)

1. LinkedIn > **Start a post**
2. Type your caption and paste `https://umangsaija.in/` (the link preview uses `og-card.png` automatically)
3. Click **Add a photo** and choose **`linkedin-post.png`** (not `og-card.png`)
4. Post

### Profile cover

1. Go to your profile and click the pencil on the **background image**
2. Upload **`linkedin-banner.png`**

## Edit the other designs

- Post: edit `linkedin-post.svg`, export PNG as `linkedin-post.png`
- Link preview: edit `og-card.svg`, export `og-card.png`

Recommended export: PNG, sRGB, no compression artifacts.

### Link preview looks blurry in Post Inspector?

After deploy, use LinkedIn Post Inspector (**Inspect**) again: LinkedIn caches old images. If you change `og-card.png`, bump the `?v=` on `og:image` in `index.html`.
