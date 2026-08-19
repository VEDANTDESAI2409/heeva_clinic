# Volume 13 — Future Roadmap

**Priority key:** 🔴 high · 🟡 medium · 🟢 later

| Feature | Priority | Description | Effort |
|---|---|---|---|
| **Patient Portal** | 🟡 | Login for patients: view their appointment history, upcoming visits, reschedule/cancel online | 2–3 wk |
| **Payments** | 🟡 | Online consultation fee payment (Razorpay/PayU) at booking + receipts in email | 1–2 wk |
| **WhatsApp Business** | 🔴 | WA API notifications: booking confirmations, reminders, follow-ups; two-way chat (WhatsApp Cloud API) | 2 wk |
| **Video Consultation** | 🟢 | Book + join video visits (Stream.io / Whereby embed; Jitsi self-host) | 3–4 wk |
| **Reports Delivery** | 🟡 | Lab reports delivered via WhatsApp/email with PDF archive | 1–2 wk |
| **Medical Records** | 🟢 | Per-patient document store (upload by clinic + patient) | 2–3 wk |
| **AI Assistant** | 🟢 | Symptom triage chatbot on site (RAG over clinic content); never diagnoses — routes to booking | 3 wk |
| **Medicine Reminder** | 🟢 | Opt-in SMS/WA reminders for daily meds (patients opt-in at follow-up) | 2 wk |
| **Lab Reports Module** | 🟢 | Track investigations ordered vs. reported; trend charts (HbA1c, BP over time) | 3 wk |
| **Appointment Reminders** | 🔴 | Automated 24h-before reminder email/SMS (reduces no-shows) | 1 wk |
| **Reviews Automation** | 🟡 | Post-visit WhatsApp link to Google review | 3 days |
| **Multi-doctor** | 🟢 | Schema already supports it (`doctors` table + relations) | 2 wk |
| **Hindi/Gujarati UI** | 🟡 | i18n toggle (content already written bilingual-friendly) | 2–3 wk |
| **Service-area landing pages** | 🟡 | "Physician in Vesu", "Diabetes doctor Adajan" etc. for SEO | 1 wk |
| **PWA** | 🟢 | Installable app + offline shell | 1 wk |

### Sequencing suggestion
**Phase 1 (0–3 mo):** WhatsApp notifications + reminders → Google reviews automation → payments
**Phase 2 (3–6 mo):** Reports delivery → patient portal → service-area SEO pages
**Phase 3 (6–12 mo):** Video consult → medical records → AI assistant → i18n

Each roadmap item follows the same build pattern as existing modules (see Volume 14) — schema → module → API → admin screen → docs.
