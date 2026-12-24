# Google Sheets Webhook Setup Guide — NexHouz (Lavanya)

Follow these steps to send leads automatically to Lavanya's Google Sheet alongside Wylto CRM:

---

### Step 1: Prepare your Google Sheet
1. Open Lavanya's lead Google Sheet.
2. Verify these column headers in row 1:
   - **A1**: `Timestamp`
   - **B1**: `Full Name`
   - **C1**: `Mobile`
   - **D1**: `Email`
   - **E1**: `Budget Range`
   - **F1**: `Purpose`
   - **G1**: `Additional Details`
   - **H1**: `Source`

---

### Step 2: Google Apps Script Payload Mapping
The `/api/enquiry` endpoint posts JSON containing:
- `timestamp`
- `fullName` / `name`
- `mobile` / `phoneNumber`
- `email`
- `budgetRange` / `budget`
- `purpose`
- `additionalDetails` / `message`
- `source` (`lavanya.nexhouz.com`)
- `utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `attributionSource`, `consultant`

---

### Step 3: Environment Variables
1. In `.env.local` (and Vercel Project Settings → Environment Variables):
   ```env
   GOOGLE_SHEET_URL=https://script.google.com/macros/s/YOUR_LAVANYA_DEPLOYMENT_ID/exec
   WYLTO_WEBHOOK_URL=https://server.wylto.com/webhook/YOUR_LAVANYA_WEBHOOK_ID
   ```
