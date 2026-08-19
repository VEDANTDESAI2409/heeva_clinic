# 🏥 HEEVA Clinic — Physician-Led Healthcare Platform

**Your Health. Your Trust. Our Commitment.**

Full-stack clinic website + practice management system for HEEVA Clinic, Surat — built for **Dr. Meet Naik** (MBBS · MD Emergency Medicine · IDCCM).

```
├── frontend/   Next.js 15 (App Router) — public website + admin dashboard   :3000
├── backend/    NestJS 10 + Prisma — REST API, auth, email, analytics       :3001
└── docs/       Volume 1–15 — complete project documentation
```

---

## 🚀 Quick Start (3 commands)

```bash
# Terminal 1 — API
cd backend && npm install && npx prisma migrate dev --name init && npm run prisma:seed && npm run start:dev

# Terminal 2 — Website
cd frontend && npm install && npm run dev
```

| URL | What |
|---|---|
| http://localhost:3000 | Public website |
| http://localhost:3000/admin | Admin dashboard |
| http://localhost:3001/api/docs | Swagger API docs |

**Admin login:** `admin@heeva.in` / `Heeva@2025` (⚠️ change before production)

## ✨ What's Inside

**Public website** — Home (Hero → Services → Values → Doctor → Testimonials → FAQ → Blog → CTA), About, 9 Services + detail pages, Doctor profile, **Gallery** (temp photos), Health Blog, Contact, Online Booking (with booking reference + emails), Privacy/Terms/404. SEO: metadata, sitemap.xml, robots.txt.

**Admin dashboard (16 modules)** — Dashboard, Appointments, Patients, Services, Doctors, Gallery, Testimonials, Blogs, FAQs, Messages, **Excel Exports**, Settings, Analytics, Activity Logs, Users & Roles — with role-based access (ADMIN/EDITOR/VIEWER), full audit trail, and one-click **Excel (.xlsx) downloads** of every data type.

**Backend** — JWT auth, DTO validation everywhere, appointment workflow (validation → DB → patient email → clinic email → status → logs), Resend email (console fallback in dev), **Google Sheets auto-sync** (see `docs/google-sheets-setup.md`), activity logging, analytics endpoints, Swagger.

**Docs (15 volumes)** — BRD, SRS, UI/UX, Database (ER), Backend, Frontend, Admin, API, Email, SEO, Deployment, Testing, Roadmap, Developer Guide, Project Management.

## 📝 Placeholders to replace (launch checklist)

1. ~~Brand colors~~ — **DONE ✅** official navy+teal palette live (Primary `#002966`, Secondary `#019F99`, Light Accent `#DDF7F2`)
2. ~~Logo~~ — **DONE ✅** official clinic logo live (header, footer, admin, favicon, email headers)
3. **Doctor photo** → Admin → Doctors → photo URL
4. **Clinic photos** → Admin → Gallery
5. **Contact/timings** → Admin → **Settings** — changes appear on the website INSTANTLY (live, no code change). `frontend/src/lib/constants.ts` is only a fallback when the API is down.

## 📞 How to change phone / email / WhatsApp

1. Login → **Admin → Settings**
2. Edit these keys and press **Save**:
   - `site.phone` — phone shown on the site (e.g. `+91 98765 43210`)
   - `site.phoneRaw` — same number for `tel:` links (e.g. `+919876543210`, no spaces)
   - `site.whatsapp` — WhatsApp number for chat buttons (e.g. `919876543210`, with country code, no `+`)
   - `site.email` — email shown on the site (footer, contact page, header)
   - `site.address` / `site.addressLine2` / `site.timings` / `site.emergencyNote` — contact details
3. **Email sending (backend):** `backend/.env` → `CLINIC_EMAIL` = inbox where booking alerts arrive, `EMAIL_FROM` = sender shown on outgoing emails (Resend: `onboarding@resend.dev` until you verify a domain), `RESEND_API_KEY` = your key (blank = console mode)
6. **Emails** → set `RESEND_API_KEY` in `backend/.env`

## 🌐 Deploy on Vercel (no domain needed)

- Frontend → **Vercel** (free `*.vercel.app` URL, SSL auto)
- Backend → **Render** free tier (recommended) or **Vercel serverless** (files ready: `backend/api/index.ts` + `backend/vercel.json`)
- Database → **Neon** free Postgres (SQLite is dev-only)
- Full step-by-step: `docs/volume-11-deployment.md`

## 🧱 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 15 · React 19 · TypeScript · Tailwind 3.4 · lucide-react |
| Backend | NestJS 10 · Prisma 5 · class-validator · Passport-JWT · Helmet |
| Database | SQLite (dev) → PostgreSQL (prod) |
| Email | Resend |

## 📚 Start Reading
- **New developer?** → `docs/volume-14-developer-guide.md`
- **Clinic owner?** → `docs/volume-01-brd.md` + `docs/volume-15-project-management.md`
- **Everything else** → `docs/`

---
© 2026 HEEVA Clinic · Built with care, evidence, and zero unnecessary tests.


## 🚀 Push to GitHub (step-by-step)

```bash
# 1. Go to github.com → New Repository → create (name: heeva-clinic)
#    (private or public — your choice)

# 2. From the project folder:
cd heeva-clinic
git init
git add .
git commit -m "feat: initial HEEVA Clinic — full website + admin dashboard"

# 3. Connect to your repo (replace YOUR_USERNAME and REPO_NAME):
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/heeva-clinic.git
git push -u origin main
```

### ⚠️ Before pushing — check these
- [ ] `.gitignore` exists (it's included in this zip ✅) — it excludes
      `node_modules`, `.next`, `dist`, `.env`, `.env.local`, `dev.db`
- [ ] Copy env templates after cloning on a new machine:
      `cp backend/.env.example backend/.env` and
      `cp frontend/.env.example frontend/.env.local`
      then fill in your EmailJS keys / JWT secret
- [ ] `.env.local` has EmailJS PUBLIC keys (safe to expose, they ship in the
      browser bundle) — but JWT_SECRET + DB creds in `backend/.env` are
      private, they stay out of the repo

### If you get "fatal: repository already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/heeva-clinic.git
```
