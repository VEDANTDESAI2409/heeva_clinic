# Volume 1 — Business Requirement Document (BRD)

**Project:** HEEVA Clinic — Physician-Led Healthcare Website & Practice Management System
**Version:** 1.0 · **Date:** August 2026 · **Status:** Approved for development

---

## 1. Project Overview

### Purpose
To establish HEEVA Clinic's digital presence — a website that reflects the clinic's core promise of *honest, evidence-based, compassionate healthcare* — and to provide a complete practice-management tool (admin dashboard) that runs the clinic's daily operations: appointments, patients, content, messages and analytics.

### Objective
1. Give patients a trustworthy, easy way to learn about the clinic, the doctor, and services.
2. Let patients book appointments online with instant booking reference and email confirmation.
3. Give the clinic team a single dashboard to manage appointments, patients, content (services, blogs, testimonials, FAQs, gallery), contact messages, settings, email templates, analytics and audit logs.
4. Rank well on Google for local medical searches in Surat (SEO volume 10).
5. Scale into a multi-feature platform (patient portal, payments, video consultation — Volume 13).

### Scope
**In scope (v1.0)**
- Public marketing website (Home, About, Services, Doctor, Blog, Contact, Book Appointment, Privacy, Terms)
- Online appointment booking with full workflow (validation → DB → emails → admin notification → status tracking → logs)
- Contact form with clinic notification
- Admin dashboard (13 modules, role-based access)
- Health blog with SEO-optimized articles
- Email notifications (Resend)
- Analytics + activity logs

**Out of scope (v1.0)** — see Volume 13 roadmap
- Patient portal / login for patients
- Online payments
- WhatsApp Business API automation
- Video consultations
- Lab reports / medical records module
- AI assistant

### Business Goals
| Goal | KPI | Target |
|---|---|---|
| Online bookings | Bookings/month via website | 30% of all appointments |
| Local visibility | Google "near me" / Surat physician searches | Top 3 in Vesu/Surat |
| Trust signals | Patient testimonials published | 2 new/month |
| Content authority | Blog articles published | 2/month |
| Operational efficiency | Admin time on scheduling | −40% vs phone-only |

### Users
| User | Description |
|---|---|
| **Visitor** | Anyone browsing the site — learns about clinic, reads blog, books appointment |
| **Patient** | Books appointments, receives emails, checks booking status by reference |
| **Admin** | Full dashboard access — all modules, settings, users |
| **Editor** | Content management — services, blogs, FAQs, testimonials, gallery |
| **Viewer** | Read-only access — dashboard, analytics, logs |

### Target Audience
- Adults 25–75 in Surat (especially Vesu, Adajan, City Light areas)
- Families seeking a trusted family physician (GP)
- Patients with chronic conditions: diabetes, hypertension, thyroid, asthma
- Corporate/insurance customers needing medical fitness certificates
- Seniors needing geriatric care
- Anyone seeking an honest second opinion

---

## 2. Brand Guideline

### Vision
> To be the most trusted physician-led healthcare destination, recognized for clinical excellence, unwavering integrity, and compassionate care. We envision a future where every patient receives honest advice, evidence-based treatment, personalized preventive care, and timely guidance to the right specialist — ensuring the right care, at the right time, for every individual.

### Mission
> To redefine healthcare through honesty, compassion, and clinical excellence — ensuring every patient receives the right care, for the right reason, at the right time. We are committed to making healthcare transparent, evidence-based, and deeply human, so that every patient feels informed, respected, and cared for with unwavering integrity.

### Core Values
1. **Trust Before Treatment** — We recommend only what is medically necessary — never more, never less.
2. **Compassion** — We listen with empathy and care as we would our own family.
3. **Evidence-Based Care** — Every recommendation is guided by the latest medical evidence.
4. **Transparency** — Diagnosis, options, outcomes and costs — explained clearly.
5. **Prevention First** — The best healthcare prevents illness before it begins.
6. **Continuity of Care** — Your care doesn't end after one visit.

### Brand Personality
**Caring · Honest · Expert · Calm · Modern**
- Speaks like a trusted family doctor, not a hospital
- Never hype, never fear — clarity and reassurance
- Professional but warm; clinical but human

### Color Palette — OFFICIAL v2 (Aug 2026)
All colors live in ONE place: `frontend/tailwind.config.ts` (site) + backend email templates.

| Brand name | Hex | Token | Usage |
|---|---|---|---|
| Primary | `#002966` | `brand-800` | Main CTA buttons, deep navy identity |
| Secondary / Accent | `#019F99` | `brand-600` | Links, icons, chips, highlights |
| Light Accent | `#DDF7F2` | `brand-100` | Soft backgrounds, highlight fills |
| Background | `#FFFFFF` / `#F5F9FA` | `white` / `ink-50` | Pages |
| Text | `#475569` | `ink-600` | Body/paragraph text |
| Border | `#E5E7EB` | `ink-200` | Borders, dividers |
| Heading | `#1E293B` | `ink-800` | Headings |
| Footer / dark sections | `#001A41` | `brand-950` | Footer, doctor band, admin sidebar |
| Warning | `#F59E0B` | `accent-500` | Stars, special CTAs |
| Error | `#EF4444` | `red-500` | Errors, destructive actions |

### Typography
| Role | Font | Fallback |
|---|---|---|
| Display (headings) | Manrope | system-ui, sans-serif |
| Body | Inter | system-ui, sans-serif |

- H1: 48–60px extrabold, tracking-tight · H2: 30–36px extrabold · H3: 18–24px bold
- Body: 14–16px, line-height 1.6 · Small/captions: 12px, uppercase tracking for labels

### Logo Usage
- Official logo file: `frontend/public/images/logo.png` (provided by clinic, Aug 2026)
- Rendered inside a white rounded tile (works on light + dark backgrounds) in `frontend/src/components/site/Logo.tsx`
- Used in: header, footer, admin sidebar, admin login, favicon (`src/app/icon.png`), apple touch icon, and email headers (base64 embed)
- Clear space: half the tile height on all sides · Min width 120px
- To replace: drop the new file over `public/images/logo.png` (+ regenerate `src/app/icon.png`)

### Tone of Voice
- Warm, plain, jargon-free ("your blood pressure", not "your BP parameters")
- Honest and direct — never exaggerated claims
- Gujarati-friendly phrasing even in English (local, not stiff)
- Example: "We recommend only what is medically necessary — never more, never less."

---

## 3. Clinic Information

> ⚠️ Fields below are **placeholders** — update in **Admin → Settings** (stored in DB) or `frontend/src/lib/constants.ts` (fallback).

| Field | Value (placeholder) |
|---|---|
| **Doctor** | Dr. Meet Naik — MBBS, MD (Emergency Medicine), IDCCM (Critical Care) |
| **Clinic** | HEEVA Clinic, Vesu, Surat, Gujarat |
| **Contact** | +91 98765 43210 · hello@heevaclinic.in |
| **Timings** | Mon–Sat: 09:00–13:00 & 17:00–21:00 · Sun: by appointment |
| **Emergency** | Call 108 or nearest emergency department |

### Philosophy
> "Provide ethical, honest, and compassionate care while treating every patient with the same attention and respect we would offer our own family."
> *Every patient is treated with honesty, compassion and respect — care that is ethical, evidence-based, and guided solely by what is best for you.*
