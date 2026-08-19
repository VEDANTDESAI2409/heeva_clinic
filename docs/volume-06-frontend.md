# Volume 6 — Frontend Documentation (Next.js)

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3.4 · lucide-react
**Port:** 3000 · **API base:** `http://localhost:3001/api/v1` (`NEXT_PUBLIC_API_URL`)

---

## 1. App Router Structure

```
frontend/src/
├── middleware.ts               ← protects /admin/* (JWT cookie check → redirect to login)
├── app/
│   ├── layout.tsx              ← fonts, global metadata/OG, Header + Footer shell
│   ├── page.tsx                ← HOME (server component, fetches API w/ fallback)
│   ├── globals.css             ← Tailwind + component classes (.btn-primary, .card…)
│   ├── about/ · services/ · services/[slug]/ · doctor/ · blog/ · blog/[slug]/
│   ├── contact/ · book/ · privacy/ · terms/
│   ├── not-found.tsx           ← branded 404
│   ├── sitemap.ts / robots.ts  ← SEO (Volume 10)
│   └── admin/
│       ├── login/page.tsx      ← JWT login → cookie
│       ├── layout.tsx          ← sidebar + topbar + user chip
│       ├── page.tsx            ← dashboard (stats + charts)
│       ├── appointments/ patients/ services/ doctors/ blogs/ testimonials/
│       ├── faqs/ gallery/ messages/ settings/ analytics/ logs/ users/
├── components/
│   ├── ui/                     ← Button, Section, SectionHeading, Stars, Spinner
│   ├── site/                   ← Header, Footer, Logo, ServiceIcon
│   ├── home/                   ← Hero, ServicesSection, ValuesSection, DoctorSection,
│   │                             TestimonialsSection, FaqSection, BlogSection, CtaSection
│   └── admin/AdminUI.tsx       ← PageHeader, StatCard, StatusBadge, Modal, Pagination…
└── lib/
    ├── api.ts                  ← fetch wrapper + auth cookie helpers
    ├── useAdmin.ts             ← useAdminApi() hook (auto-401 redirect), useFetch()
    ├── constants.ts            ← fallback demo data + site constants
    └── utils.ts                ← cn(), formatDate, initials, renderProse()
```

## 2. Data Flow

```
Server components (pages)          Client components (forms/admin)
        │                                    │
        ▼                                    ▼
   lib/api.ts (fetch wrapper)     lib/useAdmin.ts (JWT + 401 redirect)
        │                                    │
        ▼                                    ▼
   NestJS API  ────────────────  http://localhost:3001/api/v1
```

- **Public pages** fetch server-side (SSR); on API failure they silently fall back to `constants.ts` demo data → the site never breaks.
- **Admin pages** are client components using `useFetch()` + `useAdminApi()`; token from cookie; 401 → auto-redirect to login.

## 3. State Management

| Concern | Approach |
|---|---|
| Server data | SSR fetch (public) / `useFetch` hook (admin) |
| Auth | JWT in cookie (`heeva_admin_token`), `getToken/setToken/clearToken` |
| Form state | Local `useState` |
| Global UI state | None needed (no context required for current scope) — keep it that way |

## 4. Loading & Error Handling

| Case | Behavior |
|---|---|
| Page data loading | Skeleton/spinner via `TableLoading` (admin) |
| API down (public) | Falls back to demo data (visible in `page.tsx` `Promise.allSettled`) |
| API error (admin) | `ErrorBox` with Retry button |
| Form submit | Button spinner + disabled; errors as inline red banner (`ApiError.message`) |
| 401 anywhere | `useAdminApi` clears cookie → redirect to `/admin/login?from=…` |

## 5. Responsive Rules (Volume 3 §7)
- Mobile-first Tailwind breakpoints; tables scroll horizontally; sidebar becomes drawer under lg; sticky elements only ≥ lg.

## 6. Key Conventions
- Path alias `@/*` → `src/*`
- Server components by default; add `'use client'` only when interactivity needed
- All public page fetches use `Promise.allSettled` + fallback pattern
- `Image` from next/image with `priority` on hero only
- Every icon button has `aria-label`; every form control has a label

## 7. Running the Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
# production:
npm run build && npm run start
```
