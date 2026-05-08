# Northwave Studio — Marketing site

A Next.js 16 / React 19 marketing site for an engineering studio. Tailwind v4 + Framer Motion + Lucide.

## Stack

- **Next.js (App Router)** + TypeScript
- **Tailwind CSS v4** (zero-config with `@import "tailwindcss"`)
- **Framer Motion** for hero, card, scroll, timeline and page animations
- **Lucide** for icons
- **Google Sheets** as the contact form storage (via a small Apps Script webhook)

## Run locally

```bash
npm install
cp .env.example .env.local      # then fill in your Sheets webhook URL
npm run dev
```

Open http://localhost:3000.

## Pages

- `/` — Hero, services, process, about, work, testimonials, CTA, contact
- `/about` — Long-form about
- `/contact` — Standalone contact form

## Contact form → Google Sheets

The `/api/contact` route validates the submission and `POST`s a JSON record to the URL set in `GOOGLE_SHEET_WEBHOOK_URL`. We use a Google Apps Script Web App for this — it's the simplest way to get rows into a Sheet without service accounts or OAuth.

1. Create a Google Sheet. Add a tab named **Contacts**.
2. **Extensions → Apps Script** and paste in [`google-apps-script.example.gs`](./google-apps-script.example.gs).
3. Replace `SHEET_ID` with your sheet's ID (the long string in its URL).
4. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone (with the link)**
5. Copy the deployment URL into `.env.local`:

   ```bash
   GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
   ```

Submissions land as new rows in the **Contacts** tab. No webhook configured? The API route logs to the server console so dev still works.

## Animations

- Hero headline reveals line-by-line via clip masks
- Floating service cards with staggered entrance + idle drift
- Scroll-driven progress line on the process timeline
- Scroll-parallax on the work grid
- Marquee on the social-proof strip
- Animated aurora blobs in hero, contact and CTA sections
- Navbar morphs from full-width to a pill on scroll

All animations respect `prefers-reduced-motion`.

## Deploy

Vercel:

```bash
vercel --prod
```

Set `GOOGLE_SHEET_WEBHOOK_URL` as an environment variable in your Vercel project.
# saas_landing
