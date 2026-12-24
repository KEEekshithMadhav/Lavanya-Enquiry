# Launch checklist — NexHouz Lavanya Enquiry Portal (`lavanya.nexhouz.com`)

- [x] Official NexHouz logo (`public/images/nexhouz-logo.png`) and favicon (`app/icon.png`) configured.
- [x] NexHouz brand palette (`#CD1F28`, `#CA1824`, `#111111`, `#FFFFFF`, `#F5F5F5`) applied across layout, form, progress bar, and buttons.
- [ ] Configure Lavanya's approved `WYLTO_WEBHOOK_URL` as a server-side environment variable (never expose it in client code).
- [x] Configure Lavanya's Google Sheet webhook (`GOOGLE_SHEET_URL`) with columns `Timestamp | Full Name | Mobile | Email | Budget Range | Purpose | Additional Details | Source` (`lavanya.nexhouz.com`).
- [ ] Review `/privacy` with NexHouz legal counsel and add approved entity and privacy contact details.
- [ ] Add production rate limiting / WAF protection to `/api/enquiry`.
- [ ] Submit test enquiries and verify both Google Sheets and Lavanya's Wylto CRM pipeline independently.
- [ ] Add `lavanya.nexhouz.com` in Vercel Project Settings → Domains and configure DNS instructions without modifying root-domain records.
