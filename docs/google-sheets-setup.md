# Google Sheets Sync — Setup Guide (HEEVA Clinic)

> **What this does:** Every appointment booked on the website is **automatically added** to your Google Sheet. When you change an appointment's status in the admin dashboard, that row's Status updates too. No manual copying, no Zapier, no cost.

---

## How it works

```
Patient books appointment
        ↓
Backend database (source of truth)
        ↓
Google Sheets API (service account)
        ↓
Your Google Sheet gets a new row
```

- The database remains the source of truth — the sheet is a live copy/backup.
- Uses a **Google Cloud Service Account** → server-side auth → fully automatic (no login popups, no refresh tokens).
- **Free** (Google Sheets API has generous free quota).

## What you need to do (one-time, ~10 minutes)

### Step 1 — Create a Google Cloud project
1. Go to https://console.cloud.google.com
2. Top bar → **New Project** → name: `heeva-sheets` → Create
3. Select the project (top bar dropdown)

### Step 2 — Enable the Sheets API
1. Left menu → **APIs & Services → Library**
2. Search **Google Sheets API** → click → **Enable**

### Step 3 — Create a Service Account + JSON key
1. Left menu → **APIs & Services → Credentials**
2. **+ Create Credentials → Service Account**
3. Name: `heeva-sheets` → Create → Done
4. Click the service account → **Keys** tab → **Add Key → Create New Key → JSON**
5. Downloads a `.json` file — **open it** and copy two values:
   - `client_email` (looks like `heeva-sheets@xxx.iam.gserviceaccount.com`)
   - `private_key` (long block starting `-----BEGIN PRIVATE KEY-----`)

### Step 4 — Create your Google Sheet
1. Go to https://sheets.new
2. Rename it: **HEEVA Appointments**
3. Copy the **Spreadsheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/edit
                                              ↑ THIS PART IS THE ID
   ```

### Step 5 — Share the sheet with the service account
1. In the sheet → **Share** (top right)
2. Paste the `client_email` from Step 3 → permission: **Editor** → Send
3. (First column headers are added automatically on first sync — no need to create them)

### Step 6 — Add to `backend/.env` and restart
```env
GOOGLE_SHEETS_ENABLED=true
GOOGLE_SHEETS_CLIENT_EMAIL=heeva-sheets@xxx.iam.gserviceaccount.com
GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEETS_SPREADSHEET_ID=1AbCdEfGhIjKlMnOpQrStUvWxYz123456
```
> ⚠️ The private key must stay on ONE line — the `\n` inside the quotes are literal escapes (don't break lines).

### Step 7 — Verify in Admin dashboard
1. `Admin → Google Sheets` page
2. **Test Connection** → a TEST row appears in the sheet ✅
3. **Sync All Now** → all existing appointments fill the sheet
4. Make a test booking → new row appears automatically 🎉

---

## Sheet columns (auto-created header row)

| Col | Header | Source |
|---|---|---|
| A | Timestamp | booking time |
| B | Booking Ref | `HEEVA-XXXXXX` |
| C | Patient Name | form |
| D | Phone / WhatsApp | form |
| E | Email | form |
| F | Age | form |
| G | Gender | form |
| H | Service | selected service |
| I | Date | preferred date |
| J | Time | preferred time |
| K | Status | PENDING → CONFIRMED etc. (auto-updates) |
| L | Source | WEBSITE / PHONE / WALK_IN |
| M | Reason | form |
| N | Admin Notes | internal notes |

## Troubleshooting

| Problem | Fix |
|---|---|
| "Not configured" in admin | Check `GOOGLE_SHEETS_ENABLED=true` + all 4 vars set, restart backend |
| Test row fails "permission denied" | You forgot Step 5 — share the sheet with `client_email` (Editor) |
| Private key error at startup | Keep the whole key on one line with `\n` escapes inside quotes |
| Status not updating in sheet | Booking ref must exist in the sheet (run **Sync All Now** once after enabling) |

## Alternatives (not needed, but good to know)

- **Zapier / Make** — no-code but paid (~$20/mo) and needs the API endpoint; our built-in is free and instant
- **Google Apps Script** — also free, but requires a web-app deploy + fetch from backend; the service account approach is cleaner
