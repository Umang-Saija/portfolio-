# Contact form — email notifications (2 minutes)

The portfolio uses **[Web3Forms](https://web3forms.com)** (free). Every submission sends an **email to your inbox** — no Netlify dashboard required.

## Setup

1. Open **https://app.web3forms.com**
2. Enter **`saijaumang@gmail.com`** (or the inbox where you want alerts)
3. Confirm the verification email from Web3Forms
4. Copy your **Access Key**
5. Open **`js/contact-config.js`** in this repo and paste the key:

   ```javascript
   window.UMANG_WEB3FORMS_KEY = 'paste-your-key-here';
   ```

6. Commit, push to `main` — Cloudflare redeploys automatically
7. Submit a test message on **https://umangsaija.in/#contact** — you should receive an email within seconds

## Optional (Web3Forms dashboard)

- **Autoresponse** — automatic “thanks, I got your message” email to the visitor
- **CC** — copy another address on each lead
- **Webhook** — Slack / Discord notification (Settings → Integrations)

## Troubleshooting

| Issue | Fix |
|--------|-----|
| “Form not configured yet” on site | Access key is empty in `contact-config.js` — complete step 5 |
| No email after submit | Check spam; confirm key matches the Web3Forms account email |
| Still nothing | Log in at app.web3forms.com → Submissions — see if entries appear |

Direct fallback for visitors: **saijaumang@gmail.com** (shown on the contact section).
