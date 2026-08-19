# Volume 2 — Software Requirement Specification (SRS)

**Version:** 1.0 · **Status:** Implemented in codebase (see Volume 14 for how to navigate)

---

## 1. Functional Requirements

### 1.1 Public Website Pages

| ID | Page | Key elements | Source |
|---|---|---|---|
| FR-01 | Home | Hero, trust stats, services grid, values, doctor card, testimonials, FAQs, blog preview, CTA | `frontend/src/app/page.tsx` |
| FR-02 | About | Vision, Mission, Commitment, Values | `app/about/` |
| FR-03 | Services | 9 service cards, detail pages with features | `app/services/` |
| FR-04 | Service detail | Description, features list, booking CTA, related services | `app/services/[slug]/` |
| FR-05 | Doctor | Full bio, education, current role, philosophy | `app/doctor/` |
| FR-06 | Blog | Featured + grid of articles | `app/blog/` |
| FR-07 | Blog article | Markdown rendering, tags, author box | `app/blog/[slug]/` |
| FR-08 | Contact | Form + clinic info + map placeholder | `app/contact/` |
| FR-09 | Book appointment | Multi-field form, validation, success screen with booking ref | `app/book/` |
| FR-10 | Privacy / Terms | Static legal pages | `app/privacy/`, `app/terms/` |
| FR-11 | 404 | Branded not-found page | `app/not-found.tsx` |

### 1.2 Appointment Booking Workflow (FR-12)

```
Input (patientName, phone, email, age, gender, service, date, time, reason)
   │
   ▼
Validation (DTO — class-validator on backend)
   • name ≥ 2 chars        • phone 10–15 digits (+ optional)
   • valid email (if given) • date YYYY-MM-DD, not in the past
   • time HH:MM             • age 0–120
   │
   ▼
Database (transactional writes)
   • find-or-create Patient (unique email+phone)
   • create Appointment with bookingRef HEEVA-XXXXXX, status PENDING
   │
   ▼
Email — patient (confirmation with booking ref + details)
   │
   ▼
Email — clinic (admin notification with "Open in Admin" link)
   │
   ▼
Status update (admin: PENDING → CONFIRMED/COMPLETED/CANCELLED/NO_SHOW)
   • CONFIRMED triggers patient confirmation email
   │
   ▼
Activity Log (actor, action, entity, details, IP)
```

**Every button & action** on public pages:

| Element | Action | Endpoint |
|---|---|---|
| "Book Appointment" (all CTAs) | → `/book` page | — |
| Booking form submit | POST appointment | `POST /api/v1/appointments` |
| WhatsApp buttons | wa.me deep link with prefilled text | — |
| Contact form submit | POST message | `POST /api/v1/messages` |
| Blog cards | → `/blog/[slug]` | — |
| Service cards | → `/services/[slug]` | — |
| Header nav + footer links | internal routes | — |

### 1.3 Admin Dashboard Modules (FR-13…FR-25)

| Module | Functions | API |
|---|---|---|
| Login | JWT auth, roles | `POST /auth/login` |
| Dashboard | 8 stat cards, 14-day bar chart, status donut, popular services, quick actions | `GET /admin/dashboard/*` |
| Appointments | List/filter (status, date, search), view, update status+notes, delete | `GET/PATCH/DELETE /appointments` |
| Patients | List/search, add, edit, delete, appointment count | `GET/POST/PATCH/DELETE /patients` |
| Services | CRUD, features editor, active toggle, SEO fields | `/services` + `/services/admin/all` |
| Doctors | Edit profile, education, photo, active toggle | `/doctors` |
| Gallery | CRUD, categories, active toggle | `/gallery` |
| Testimonials | CRUD, approve/unapprove, feature | `/testimonials` |
| Blogs | CRUD, markdown content, tags, publish toggle, preview | `/blogs` |
| FAQs | CRUD, reorder (sort order), category | `/faqs` |
| Messages | List, read/unread, status workflow, delete | `/messages` |
| Settings | Site info, SEO defaults, email templates (key-value, JSON values) | `/settings` |
| Analytics | 30-day chart, 6-month messages, status split, top services | `/admin/dashboard/*` |
| Activity Logs | Full audit trail, entity filter | `/admin/activity-logs` |
| Users & Roles | Edit users, role, active, password | `/users` |

### 1.4 Role Permissions Matrix

| Capability | ADMIN | EDITOR | VIEWER |
|---|---|---|---|
| View all modules | ✅ | ✅ | ✅ |
| Create/update content | ✅ | ✅ | ❌ |
| Update appointment status | ✅ | ✅ | ❌ |
| Delete anything | ✅ | ❌ | ❌ |
| Settings + users + logs | ✅ | ❌ | ❌ |

---

## 2. Non-Functional Requirements

### Performance (NFR-01)
- Home page first load < 3s on 4G (static assets, next/font preload, image priority on hero)
- API p95 response < 300ms for read endpoints (SQLite dev / Postgres prod, indexed queries)
- All list endpoints paginated (default 15–25 per page)

### SEO (NFR-02)
- Per-page metadata (title, description, OG) via Next.js Metadata API
- `sitemap.xml` + `robots.txt` auto-generated
- Semantic HTML (h1→h3 hierarchy, sections, alt text)
- JSON-LD structured data planned (Volume 10) for LocalBusiness/Physician
- Clean slug URLs for services & blogs

### Accessibility (NFR-03)
- WCAG 2.1 AA targets: color contrast ≥ 4.5:1, focus rings on all interactive elements
- Semantic landmarks (header/nav/main/footer), aria-labels on icon buttons
- Keyboard navigable menus & modals; form labels tied to inputs
- `alt` text on all images

### Security (NFR-04)
- Helmet security headers; JWT (7d expiry) with bcrypt-hashed passwords
- Global auth guard — every route protected unless `@Public()`
- DTO whitelist validation on all inputs (no injection)
- Role guards on admin routes; admin routes blocked in `robots.txt` + Next middleware
- Rate limiting recommended before production (see Volume 11)

### Scalability (NFR-05)
- Stateless API (JWT) → horizontally scalable behind a load balancer
- SQLite (dev) → PostgreSQL (prod) — Prisma makes the swap a config change
- CDN-ready static assets; server-rendered pages cacheable

### Availability (NFR-06)
- Graceful degradation: frontend falls back to bundled demo data if API is down
- Failed email sends never break booking (errors caught)
- Activity log failures never break main flows

### Maintainability (NFR-07)
- Modular monorepo: `frontend/`, `backend/`, `docs/`
- Design tokens in ONE file (`tailwind.config.ts`)
- Full developer guide (Volume 14) — new dev needs zero phone calls
- Versioned docs + changelog (Volume 15)
