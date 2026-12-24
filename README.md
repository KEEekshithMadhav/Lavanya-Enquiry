# NexHouz — Lavanya Property Enquiry Website

A focused, mobile-first lead capture page for **NexHouz** consultant **Lavanya** (`lavanya.nexhouz.com`).

## Features

- Predominantly white and light-grey interface styled around the official NexHouz logo (`#CD1F28` primary red, `#CA1824` secondary red, `#111111` black, `#FFFFFF` white, `#F5F5F5` light grey).
- Focused split enquiry layout with 3-segment progress indicator, form validation, honeypot spam protection, and privacy notice (`/privacy`).
- Instagram source and UTM campaign/content attribution (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`).
- Server-side forwarding via `/api/enquiry` to Lavanya's Google Sheet (`Timestamp | Full Name | Mobile | Email | Budget Range | Purpose | Additional Details | Source`) and `WYLTO_WEBHOOK_URL` (server-side environment variable).
- Reusable consultant profile in `config/consultant.ts` for future consultant portals (e.g. Kusum, Cecil).

## Local setup

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Set `GOOGLE_SHEET_URL` to Lavanya's Google Apps Script Web App URL and `WYLTO_WEBHOOK_URL` to Lavanya's approved Wylto CRM webhook.
4. Run `npm install`, then `npm run dev`.
5. Open `http://localhost:3000/property-enquiry`.

## Instagram link examples

Bio:
`https://lavanya.nexhouz.com/property-enquiry?utm_source=instagram&utm_medium=organic_social&utm_campaign=profile_bio`

Campaign / Reel:
`https://lavanya.nexhouz.com/property-enquiry?utm_source=instagram&utm_medium=organic_social&utm_campaign=property_enquiry&utm_content=reel`

## Subdomain deployment

1. Import this repository into Vercel.
2. Add `lavanya.nexhouz.com` under Vercel Project Settings → Domains.
3. Configure `WYLTO_WEBHOOK_URL` and `GOOGLE_SHEET_URL` as server-side environment variables (never prefix with `NEXT_PUBLIC_`).
4. Review `/privacy` with company legal counsel before launch.
