# Volume 15 — Project Management

---

## 1. Timeline (v1.0 — actual build)

| Phase | Milestone | Scope | Status |
|---|---|---|---|
| M0 | Kickoff & requirements | BRD from clinic owner, brand content collected | ✅ Done |
| M1 | Foundation | Monorepo, design tokens, Prisma schema, seed data | ✅ Done |
| M2 | Backend API | 12 modules, auth, validation, email, logging | ✅ Done |
| M3 | Frontend website | All public pages + booking + fallback data | ✅ Done |
| M4 | Admin dashboard | 15 modules, roles, analytics, settings | ✅ Done |
| M5 | Documentation | Volumes 1–15 | ✅ Done |
| M6 | E2E verification | API tests, build, runtime checks | ✅ Done |
| M7 | Brand assets | Official logo, colors, real photos (clinic) | ⬜ Pending |
| M8 | Launch | Domain, deploy, GSC, GBP | ⬜ Pending |

## 2. Task Breakdown (remaining)

### Clinic owner tasks
- [x] Temp photos added (doctor portrait, blog covers, 6 gallery photos — replace with real ones anytime via Admin)
- [x] **Provide official brand hex codes** → applied to `tailwind.config.ts` + email templates (Aug 2026) ✅
- [x] **Provide logo file** → applied to header/footer/admin/favicon/email (Aug 2026) ✅
- [ ] Provide Dr. Meet Naik's real photo (→ Admin → Doctors, replaces temp)
- [ ] Provide clinic interior photos (→ Admin → Gallery, replaces temp)
- [ ] Confirm real phone/email/address/timings (→ Admin → Settings)
- [ ] Sign up Vercel (free) → deploy frontend
- [ ] Sign up Neon (free) → Postgres URL → switch schema provider
- [ ] Deploy backend (Render free or Vercel serverless — files ready)
- [ ] Create Resend account → paste API key — **owner said they will add later (privacy)** → until then emails log to console (dev mode), site unaffected
- [ ] Create Google Business Profile + collect reviews
- [ ] Domain (heeva.in, ~₹700/yr) — optional, can add anytime to the vercel.app URL

### Development tasks (next iteration)
- [x] Vercel serverless entry + vercel.json (backend) — deploy anywhere
- [x] Public Gallery page + temp photos wired into seed data
- [ ] Activate JSON-LD schema + og:image (Volume 10 §3, §5)
- [ ] Rate limiting on auth + booking endpoints
- [ ] Postgres migration + deploy (Volume 11 §2)
- [ ] WhatsApp reminders + Google review automation (Volume 13 Phase 1)

## 3. Completed Work (v1.0)

- ✅ 12-model database with full ER, indexes, constraints
- ✅ 16 REST endpoints groups — all tested (booking, lookup, status flow, auth, CRUD, analytics, logs, settings)
- ✅ 10 public pages + 404, all HTTP 200, SEO metadata + sitemap + robots
- ✅ 15 admin screens with role permissions
- ✅ Email flows (patient/clinic, Resend-ready)
- ✅ 15 documentation volumes
- ✅ Placeholder images (hero, gallery) + full seed content

## 4. Version History

| Version | Date | Changes |
|---|---|---|
| 0.1 | Aug 2026 | Monorepo scaffold, schema, seed |
| 0.2 | Aug 2026 | Backend API complete + tested |
| 0.3 | Aug 2026 | Frontend + admin dashboard, build green |
| 1.0 | Aug 2026 | Docs complete, E2E verified (this release) |
| 1.1 | Aug 2026 | Live site settings (Admin → Settings reflect instantly), EMAIL_FROM env, Maps embed |
| 1.2 | Aug 2026 | **Fix: appointment booking failed (500) when a service was selected** — service lookup now matches by id OR slug |
| 1.3 | Aug 2026 | Official clinic logo integrated (header, footer, admin, favicon, email headers) |
| 1.4 | Aug 2026 | New official palette v2: navy `#002966` + teal `#019F99` + light accent `#DDF7F2` — site, email templates & admin updated |
| 1.5 | Aug 2026 | EmailJS automation added (client-side) — appointment + contact forms send patient/clinic emails after DB save; env placeholders included |
| 1.6 | Aug 2026 | **EmailJS appointment emails FIXED & LIVE** — separate clinic (`template_9q3okq7`) + patient (`template_23cn1sv`) templates, real credentials in `.env.local`, `reply_to`, `patient_name`, clinic recipient `heevaClinic@gmail.com`, phone pattern cleanup. Verified: both emails send (200) |
| 1.7 | Aug 2026 | **Admin dashboard redesign** (grouped sidebar, welcome banner, stat cards, panels, status tabs) + **Google Sheets sync** (auto append appointments, status updates, admin page with test/sync, setup guide) |
| 1.8 | Aug 2026 | Performance fix (5s fetch timeout + 60s TTL cache — pages never hang) + **public header/footer removed from admin** (SiteChrome wrapper) + `docs/emailjs-template-content.md` |
| 1.9 | Aug 2026 | **Excel exports** — "Download Excel" button on Appointments/Patients/Messages pages + central **Admin → Excel Exports** page (10 data types: appointments, patients, messages, blogs, testimonials, FAQs, services, doctors, gallery, activity logs). Google Sheets page removed from admin |
| 2.0 | Aug 2026 | **Full CRUD on ALL admin pages** — Doctors (Add/Delete added), Users (Add/Delete + backend POST/DELETE endpoints), Appointments (Delete added). Every module now has Create + Read + Update + Delete |
| 2.1 | Aug 2026 | **Lighthouse performance refactor** — hero image optimized (91KB, preloaded, sizes, 570×712), rAF-throttled scroll listener, xlsx lazy-loaded (880KB→403KB on-demand), charts + modal code-split (next/dynamic ssr:false), accessibility 100 (contrast fixes across 34 files, valid ARIA), CLS 0 |
| 2.2 | Aug 2026 | **TBT & TTFB optimization** — server-only API layer with Next.js Data Cache (revalidate 60s ISR on all public pages → TTFB ~4ms), `server-only` guard, FAQ section deferred via `next/dynamic ssr:false` (client wrapper), `optimizePackageImports` for lucide-react tree-shaking |
| 2.3 | Aug 2026 | **Modern browsers & SEO hardening** — `.browserslistrc` (last 2 versions, no IE11), `browsersListForSwc: true` (drops legacy transforms), `poweredByHeader: false`, Physician JSON-LD schema in layout. Verified: build clean 33/33, robots/sitemap live, TTFB 7ms |
| 2.4 | Aug 2026 | **LCP root-cause fix** — hero `fade-up` keyframes made transform-only (no opacity) so hero text paints instantly (was invisible 500ms → LCP 3.8s). Canonical URL added. Fonts verified self-hosted `next/font` + `display:swap`; header reflow verified clean; pages are RSC by default |
| 2.5 | Aug 2026 | **100/100 Lighthouse push** — tsconfig ES2022 (legacy transforms dropped), blog/doctor LCP images priority+sizes+compressed (doctor 50KB, covers ~90KB), blog badges ink-800 (contrast), contact heading hierarchy fixed, contact segment metadata, security headers: CSP + HSTS + COOP + immutable static cache |
| 2.6 | Aug 2026 | **GitHub-ready** — .gitignore (node_modules/.env/dist/dev.db), frontend/.env.example template, README git push guide |
| 2.7 | Aug 2026 | **Admin dashboard infinite Loading fix** — useFetch never-hang safety timer (12s), deps added to all 13 admin pages (filters/pagination now refetch), working Retry buttons, auth/me 401 guard. Verified: dashboard loads real data, no stuck loading, no console errors |
| 2.8 | Aug 2026 | **Admin polish** — skeleton loaders replace spinner text, all 15 admin pages browser-verified (real login, real API): 15/15 pass, zero console errors, no stuck loading |
| 2.9 | Aug 2026 | **Codebase cleanup** — removed dead Google Sheets module (3 files + googleapis dep ~32 packages + env vars + doc), orphan logo-email.png, 10 unused lucide imports. Verified: both builds clean, booking/EmailJS intact |
| 3.0 | Aug 2026 | **CSP EvalError fix** — env-aware CSP in next.config.mjs: dev allows 'unsafe-eval' + ws: (React Refresh/HMR), production stays strict (no eval, no localhost). Verified: dev browser zero EvalError, production CSP strict |
| 3.1 | Aug 2026 | **Gallery image upload** — NestJS Multer upload endpoint (POST /gallery/upload, auth, type+size validation 5MB), persistent storage backend/uploads served at /uploads/, frontend UploadImage component (drag&drop, preview, validation), delete cleans stored file, public gallery resolves /uploads via assetUrl. Fixed 2 real bugs found by browser tests: prod CSP connect-src missing API origin (all API calls blocked) + helmet CORP blocking cross-origin uploads images |
| 3.2 | Aug 2026 | **Complete performance audit & optimization** — booking/contact emails made non-blocking (booking API 300-800ms → 50ms), all images converted to WebP (gallery −77%, logo 851KB → 29KB, hero 91KB → 50KB), seed paths updated. Verified: builds clean, APIs 4-15ms, TTFB ~4ms |

**Changelog rule:** every release adds a row here + tags in git (`v1.0.0`).

## 5. Risk Register

| Risk | Impact | Mitigation |
|---|---|---|
| Placeholder contact data goes live | Wrong calls to clinic | Launch checklist (M8) requires real settings |
| Fake-looking placeholder photos | Trust damage | Monogram/abstract design until real photos; clearly noted |
| No Resend key at launch | No emails | Console fallback + checklist item |
| SQLite in production | Data loss/limits | Postgres migration is a config change (M8) |
| Clinic busy, assets delayed | Launch slips | Site is launchable with placeholders; assets can swap later |

## 6. Definition of Done (v1.0 launch)
- [ ] Real brand colors + logo live
- [ ] Real doctor photo + clinic gallery live
- [ ] Real contact info in Settings
- [ ] Domain + SSL + deployed on Vercel/Railway + Postgres
- [ ] Resend verified + test booking email received
- [ ] Admin password changed, JWT_SECRET regenerated
- [ ] GSC + sitemap + GBP live
- [ ] Smoke test on phone (mobile) + Chrome
