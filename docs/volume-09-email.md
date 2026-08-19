# Volume 9 — Email Documentation

**Provider:** Resend (`RESEND_API_KEY`) · **Dev mode:** no key → emails logged to backend console
**⚠️ CURRENT STATE (Aug 2026):** `RESEND_API_KEY` is intentionally **BLANK** in `backend/.env` — the clinic owner will add the key later (privacy). Until then every email flow works in dev mode: booking + contact emails are logged to the backend console instead of being sent. The website and admin panel are unaffected.
**From name:** `HEEVA Clinic` (configurable via `CLINIC_NAME`)

---

## 1. Email Flows

| # | Email | To | Trigger | Template |
|---|---|---|---|---|
| E1 | **Booking request received** | Patient | `POST /appointments` | `appointments.service.ts` — layout + booking table |
| E2 | **New booking notification** | Clinic inbox | `POST /appointments` | Same file — includes admin dashboard link |
| E3 | **Appointment confirmed** | Patient | admin sets status CONFIRMED | Same file — includes "arrive 10 min early" note |
| E4 | **Contact message notification** | Clinic inbox | `POST /messages` | `messages.service.ts` |

*(Future: reminder 24h before, cancellation, reschedule — add in the same template pattern.)*

## 2. Structure

Every email uses the shared `layout(title, bodyHtml)` wrapper:
- **Header band:** brand-teal gradient, "HEEVA Clinic" + tagline
- **Body:** title + HTML content
- **Footer:** address, phone, email

## 3. Variables Available

| Variable | Source | Example |
|---|---|---|
| `{{patientName}}` | booking payload | Rameshbhai Patel |
| `{{bookingRef}}` | generated | HEEVA-X6KXJ2 |
| `{{serviceName}}` | service snapshot | Chronic Disease Management |
| `{{date}}` / `{{time}}` | booking | 2026-08-10 / 10:30 |
| `{{status}}` | appointment status | PENDING / CONFIRMED |
| `{{reason}}` | booking payload | Diabetes follow-up |
| `{{frontendUrl}}` | `FRONTEND_URL` env | http://localhost:3000 |

## 4. Editing Templates

- **Code templates** live in `backend/src/appointments/appointments.service.ts` + `messages.service.ts` (single source of truth).
- **Admin → Settings → EMAIL_TEMPLATE** group is reserved for editable copies — swap the renderer to prefer DB values when the clinic wants no-code editing (small change in EmailService; see Volume 14 §10).

## 5. Sending Rules
- Email failures are caught — **booking never fails because email failed**
- Patient email only sent if `patientEmail` provided
- Confirmation email only when status transitions to CONFIRMED (not on every PATCH)
- Dev mode logs full HTML to console for easy testing

## 6. Go-Live Checklist
1. Set `RESEND_API_KEY` in backend env (get at resend.com — 3k free emails/month)
2. **No domain yet?** Start with `onboarding@resend.dev` as the from-address (Resend's free sender). It works immediately for testing — patients will see "HEEVA Clinic via resend.dev". Upgrade later:
3. When you have a domain (heeva.in): verify it in Resend (2 DNS records, ~5 min) → send from `hello@heevaclinic.in`
4. Set real `CLINIC_EMAIL` — the inbox where booking + contact alerts arrive (any email works)
5. Test: book a test appointment → confirm BOTH emails arrive (patient + clinic)

## 7. What the clinic owner must provide (email)
- [ ] Resend API key (`re_...`) — signup at resend.com, 5 minutes — **PENDING (owner will add later, privacy)**
- [ ] Clinic notification inbox (CLINIC_EMAIL) — e.g. their Gmail
- [ ] Decision: send as `onboarding@resend.dev` now, or buy a domain first (₹700/yr)
- [ ] OK on the email templates (booking confirmation / notification / confirmation) — or edit requests
