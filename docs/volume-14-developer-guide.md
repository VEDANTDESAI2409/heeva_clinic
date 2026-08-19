# Volume 14 — Developer Guide

> **Purpose:** A brand-new developer should be able to understand this project, extend it, and deploy it **without calling anyone**. If you find yourself confused → this doc is incomplete → fix the doc.

---

## 1. Project Map (5-minute tour)

```
heeva-clinic/
├── README.md            ← start here
├── docs/                ← 15 volumes (this guide included)
├── frontend/            ← Next.js 15 — public site + admin dashboard (port 3000)
└── backend/             ← NestJS 10 — REST API + database (port 3001)
```

**Mental model:** The frontend NEVER talks to the database. It calls the backend REST API (`/api/v1`). The backend owns the DB (Prisma). Public pages fall back to demo data if the API is down — that's intentional.

## 2. Coding Standards
- **TypeScript strict** on both apps · no `any` leaks (admin pages use `any` deliberately for speed — acceptable, documented)
- **Naming:** PascalCase files/components · camelCase functions/vars · UPPER_SNAKE env · `page.tsx` for routes
- **Style:** Tailwind utility classes; design tokens ONLY in `tailwind.config.ts`
- **Errors:** throw `NotFoundException/BadRequestException` with human messages; never leak stack traces
- **Formatting:** 2-space indent, single quotes, semicolons, 100-col soft limit
- **Comments:** explain WHY, not what (what is obvious)

## 3. Naming Conventions
| Thing | Rule | Example |
|---|---|---|
| API module dir | lowercase plural | `appointments/` |
| DTO files | `*.dto.ts` | `appointments.dto.ts` |
| DB tables | snake_case | `blog_posts`, `activity_logs` |
| Frontend components | PascalCase | `ServicesSection.tsx` |
| Routes | kebab-case slugs | `/services/cardiac-evaluation` |
| Colors | `brand-600`, `accent-500` | never raw hex in components |

## 4. Git Rules
- Branch per feature: `feat/appointment-reminders`, `fix/booking-date`
- Commit style: `type(scope): summary` — e.g. `feat(api): add reminders endpoint`
- Never commit: `node_modules`, `.env`, `dev.db`, `.next`, `dist`
- Main branch must always build: `npm run build` both apps before merge
- Seed data changes → note in commit (docs may reference it)

## 5. How to Add a New Page (frontend)
1. Create `src/app/<route>/page.tsx` (server component; add `'use client'` only if interactive)
2. Fetch data via `lib/api.ts` helpers; wrap in try/catch with fallback (copy pattern from `services/page.tsx`)
3. Add `<Metadata>` export with title/description
4. Add to `Header` NAV (if top-level) + `Footer` quick links + sitemap if public
5. Test at all breakpoints (Volume 12 §3)

## 6. How to Add a New API Endpoint (backend)
1. Open the module: `src/<resource>/<resource>.controller.ts`
2. Add route with decorators: `@Public()` or `@Roles('ADMIN')` + Swagger `@ApiOperation`
3. Add/update DTO validation in `<resource>.dto.ts`
4. Implement logic in service; record activity on mutations:
   `await this.log.record(actor, 'CREATE', 'Entity', id, {…})`
5. Test in Swagger (`/api/docs`) + curl (Volume 12 §2)

## 7. How to Add a New Database Table
1. Add model to `backend/prisma/schema.prisma` (follow Volume 4 conventions: cuid id, timestamps, indexes on filtered fields, `@@map`)
2. `cd backend && npx prisma migrate dev --name add_<table>` (auto-generates migration)
3. `npx prisma generate`
4. Create module: dto → service → controller → module (copy `faqs/` — simplest example)
5. Wire into `app.module.ts` + add admin screen (below) + seed if needed

## 8. How to Add a New Admin Screen
1. Create `src/app/admin/<module>/page.tsx` (client component)
2. Use `useAdminApi()` + `useFetch()` + `AdminUI` components (copy `faqs/page.tsx` — the smallest CRUD example)
3. Add nav item in `src/app/admin/layout.tsx` NAV array (icon from lucide)
4. Add endpoint docs to Volume 8 + permissions to Volume 7 matrix

## 9. How to Add a Blog Post
**Option A (no code):** Admin → Blogs → New Article → write markdown → publish. Done. (SEO fields included.)
**Option B (seed):** add to `backend/prisma/seed.ts` posts array → `npm run prisma:seed` (idempotent for most content — blog posts are `create`, so delete duplicates first or use upsert by slug).

## 10. Common Modifications
| Task | Where |
|---|---|
| Change colors | `frontend/tailwind.config.ts` (only place) |
| Change contact info | Admin → Settings (DB) or `frontend/src/lib/constants.ts` (fallback) |
| Email templates | `backend/src/appointments/appointments.service.ts` / `messages.service.ts` |
| Clinic timings | Admin → Settings `site.timings` |
| Enable real emails | Set `RESEND_API_KEY` in `backend/.env` (Volume 9) |
| Switch to Postgres | `schema.prisma` provider + `DATABASE_URL` (Volume 4) |
| Home sections order | `frontend/src/app/page.tsx` |
| Doctor photo | Admin → Doctors → photo URL (or drop file in `frontend/public/images/`) |

## 11. How to Deploy (short version)
Backend → Railway/Render (build `npm install && npm run build`, start `npm run start:prod`, run `npx prisma migrate deploy`) · Frontend → Vercel (import repo, root `frontend`, env vars). Full walkthrough: **Volume 11**.

## 12. How to Update the Database (production)
```bash
cd backend
npx prisma migrate deploy      # apply committed migrations
npm run build && npm run start:prod
```
**Never** run `prisma migrate dev` or `db:reset` against production. Backup first (provider dashboard).

## 13. Troubleshooting Cheat-Sheet
| Symptom | Fix |
|---|---|
| `Max is not defined` etc. | Missing import in DTO — add to class-validator import |
| Home page 500 but content renders | Doctor `education` is JSON string — parse before `.map` (Volume 6 pattern) |
| Admin shows errors everywhere | Backend down? `curl localhost:3001/api/v1/settings/public` |
| 401 loop in admin | Clear cookie / login again; token expired (7d) |
| Emails not arriving | No `RESEND_API_KEY` → check backend console for `[DEV]` log |
| New DB column missing | Run `npx prisma generate` + `migrate dev` |
| Ports busy | `fuser -k 3000/tcp` / `fuser -k 3001/tcp` |

## 14. Definition of Done (every feature)
✅ Backend endpoint + DTO validation ✅ Activity log on mutations ✅ Admin screen (if CRUD) ✅ Public page or fallback ✅ Docs updated (Volume 8 endpoint, Volume 7 if admin) ✅ Builds clean on both apps
