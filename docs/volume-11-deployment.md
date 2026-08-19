# Volume 11 — Deployment Documentation

> **Short version:** You don't need a domain. Vercel gives you a free `https://your-project.vercel.app` URL automatically. Deploy frontend → Vercel, backend → Vercel (serverless, files included) or Render/Railway (recommended), database → Neon (free Postgres). Total cost: **₹0** until you need more.

---

## 1. Architecture (no-domain friendly)

```
User ──► https://heeva-clinic.vercel.app        (Next.js — Vercel, FREE)
              │
              └─► https://heeva-api.vercel.app/api/v1/*   (NestJS — Vercel serverless OR Render/Railway)
                            │
                            ▼
                    Neon PostgreSQL (FREE tier)
                            │
                            ▼
                    Resend (email — FREE 3k/mo)
```

- **No domain needed** — Vercel assigns `*.vercel.app` automatically (SSL included)
- Later you can add a custom domain (`heeva.in`) anytime in Vercel → Domains (2-minute DNS change)

## 2. Database — Neon (free PostgreSQL)

SQLite works locally only — Vercel serverless has no persistent disk, so production needs Postgres.

1. Sign up at **neon.tech** (free tier: 0.5 GB, plenty for a clinic)
2. Create project → copy the connection string:
   `postgresql://user:password@ep-xxx.region.aws.neon.tech/heeva?sslmode=require`
3. **Switch Prisma to Postgres** (one-time):
   ```bash
   cd backend
   # 1) edit prisma/schema.prisma → provider = "postgresql"
   # 2) point .env to Neon
   #    DATABASE_URL="postgresql://user:password@ep-xxx.../heeva?sslmode=require"
   # 3) generate Postgres migrations (run against Neon, NOT sqlite):
   rm -rf prisma/migrations
   npx prisma migrate dev --name init      # creates migrations for Postgres
   npx prisma migrate deploy               # applies to Neon
   npx ts-node prisma/seed.ts              # loads clinic content (run once)
   ```
4. Optional: keep local dev on SQLite by committing the postgres migrations and using `prisma migrate deploy` in prod. (Migrations are dialect-specific — one schema provider at a time.)

## 3. Deploy Frontend on Vercel (the easy part)

1. Push code to GitHub/GitLab (frontend + backend in one repo is fine)
2. **vercel.com** → Add New Project → import your repo
3. Framework preset: **Next.js** (auto-detected) · Root directory: `frontend`
4. Add env vars:
   | Key | Value |
   |---|---|
   | `NEXT_PUBLIC_API_URL` | `https://heeva-api.vercel.app/api/v1` *(or your Render URL)* |
   | `NEXT_PUBLIC_SITE_URL` | `https://heeva-clinic.vercel.app` |
5. **Deploy** → get your free URL in ~2 minutes
6. Custom domain later: Vercel → Project → Domains → add `heeva.in`

## 4. Deploy Backend — OPTION A: Render (recommended)

Long-running server: keeps Swagger docs, no cold starts, simplest.

1. **render.com** → New Web Service → connect repo → root dir `backend`
2. Build: `npm install && npm run build && npx prisma generate`
3. Start: `npm run start:prod`
4. Env vars: everything in §6 + `DATABASE_URL` (Neon)
5. After deploy: run migrations once —
   ```bash
   # locally, from backend/ with prod DATABASE_URL in .env:
   npx prisma migrate deploy
   npx ts-node prisma/seed.ts
   ```
6. Free tier sleeps after 15 min idle — waking takes ~30s (fine for a clinic site; upgrade $7/mo to avoid)

## 5. Deploy Backend — OPTION B: Vercel serverless (all-in-one)

Files already included: `backend/api/index.ts` + `backend/vercel.json`.

1. Vercel → Add New Project → import repo → root dir `backend`
2. Vercel runs `npm run vercel-build` (= `prisma generate`)
3. Env vars (§6) incl. Neon `DATABASE_URL` — **SQLite will NOT work on Vercel**
4. Deploy → API at `https://heeva-api.vercel.app/api/v1`
5. Caveats: cold starts (~1–3s first hit), Swagger not exposed (use locally), free tier function limits — totally fine for a clinic's traffic

## 6. Backend Environment Variables (both options)

| Var | Value | Notes |
|---|---|---|
| `DATABASE_URL` | Neon Postgres URL | required for serverless |
| `JWT_SECRET` | `openssl rand -hex 32` | generate fresh |
| `JWT_EXPIRES_IN` | `7d` | |
| `RESEND_API_KEY` | `re_…` | from resend.com — see Volume 9 |
| `CLINIC_EMAIL` | your real inbox | booking alerts + contact messages go here |
| `CLINIC_NAME` | `HEEVA Clinic` | email from-name |
| `FRONTEND_URL` | `https://heeva-clinic.vercel.app` | CORS + email links |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | only used by seed | set before seeding, change after |

## 7. Local Development (unchanged)

```bash
# Terminal 1 — backend :3001
cd backend && npm install && npx prisma migrate dev --name init && npm run prisma:seed && npm run start:dev

# Terminal 2 — frontend :3000
cd frontend && npm install && npm run dev
```

## 8. Domain & SSL (when you're ready)

- Buy `heeva.in` (~₹700/yr at Hostinger/BigRock) — Indian .in is best for local trust
- Vercel: Project → Settings → Domains → add it → point the DNS records Vercel shows (SSL auto)
- Update `NEXT_PUBLIC_SITE_URL` + `FRONTEND_URL` + rebuild (sitemap, OG, email links use them)

## 9. Email — exactly what to set (Volume 9)

| Item | Where | Needed from you |
|---|---|---|
| Resend account | resend.com — free | sign up, copy API key `re_…` |
| From address | `backend/.env` | **no domain?** use `onboarding@resend.dev` (Resend's free sender — works for testing; recipients see resend.dev). Real domain later → verify in Resend (2 DNS records) → send from `hello@heevaclinic.in` |
| Clinic inbox | `CLINIC_EMAIL` | your real email (booking + contact alerts) |
| Test | send a test booking | confirm you received both emails |

## 10. Production Hardening Checklist

- [ ] Admin password changed after seeding (Admin → Users)
- [ ] Fresh `JWT_SECRET` (never the dev default)
- [ ] `RESEND_API_KEY` set + a real test email received
- [ ] Rate limiting (add `@nestjs/throttler` — 1-line module) on `/auth/login` + `/appointments`
- [ ] Neon daily backups enabled (default) + test restore
- [ ] Official brand colors swapped (`frontend/tailwind.config.ts` — one file)
- [ ] Real contact info in Admin → Settings
- [ ] Google Search Console: add site, submit sitemap, then Google Business Profile (Volume 10)
- [ ] Health check monitor on `GET /api/v1/settings/public`
