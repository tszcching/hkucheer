# Git (Private) & Cloudflare Setup Checklist (For Later — Not Executed Yet)

Keep this checklist for when you are ready to move from the local prototype to a real pilot.

## 1. Private GitHub Repository
1. Go to GitHub → **New repository** (e.g. `hku-cheer-portal`).
2. Set visibility to **Private** (free on GitHub).
3. Push your local Git folder:
   ```bash
   git remote add origin https://github.com/<your-username>/hku-cheer-portal.git
   git branch -M main
   git push -u origin main
   ```
4. **Never commit** `.env` files, API keys, bank CSVs, or real member data.

## 2. Free Cloudflare Account (HK$0/month)
1. Sign up at [dash.cloudflare.com](https://dash.cloudflare.com) (free plan).
2. **Pages / Workers:** Connect your private GitHub repo → auto-deploys to `https://<project>.pages.dev`.
3. **D1 (SQL Database):** Create a free D1 database (`hku-cheer-db`) and bind it to your Worker.
4. **R2 (Private File Storage):** Create a private R2 bucket (`hku-cheer-proofs`) — **keep public access OFF**. Stream files only through authenticated Worker routes.

## 3. Free Email Sender (Password Reset & Gentle Reminders)
- Create a free account on a transactional email provider (e.g. Brevo or Resend) and store the API key in **Cloudflare Workers Secrets** (never in Git).
- *(Optional later)* If HKU Cheer buys a custom domain (~HK$80–100/yr via Cloudflare Registrar), add SPF/DKIM/DMARC records so emails don't land in spam.

## 4. Handover Checklist (When an Admin Team Takes Over)
- Transfer the GitHub repo to a society-owned GitHub org/account (with 2+ admins).
- Transfer the Cloudflare project/D1/R2 to a society-owned Cloudflare account (with 2+ admins).
- Rotate all API keys and secrets during handover.
- Keep downloading the **2–3 month season report** to the restricted society Google Drive.
