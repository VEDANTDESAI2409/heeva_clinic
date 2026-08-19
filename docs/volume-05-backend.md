# Volume 5 — Backend Documentation (NestJS)

**Stack:** NestJS 10 · TypeScript · Prisma 5 · SQLite (dev) / PostgreSQL (prod) · Passport-JWT · class-validator · Resend · Helmet · Swagger
**Port:** 3001 · **Base path:** `/api/v1` · **Swagger:** `http://localhost:3001/api/docs`

---

## 1. Folder Structure

```
backend/
├── prisma/
│   ├── schema.prisma          ← entire data model (Volume 4)
│   ├── seed.ts                ← all clinic content
│   └── dev.db                 ← SQLite dev database (gitignored)
└── src/
    ├── main.ts                ← bootstrap: helmet, CORS, global prefix, validation pipe, Swagger
    ├── app.module.ts          ← root module (global guards/interceptors registered)
    ├── common/
    │   ├── decorators/        ← @Public(), @Roles(), @CurrentUser()
    │   ├── guards/            ← JwtAuthGuard (global), RolesGuard
    │   ├── interceptors/      ← TransformInterceptor ({success, data, meta})
    │   ├── filters/           ← AllExceptionsFilter (consistent error JSON)
    │   └── dto/               ← PaginationDto
    ├── prisma/                ← PrismaService (global module)
    ├── auth/                  ← login, JWT strategy, me, change-password
    ├── users/                 ← admin user management (ADMIN only)
    ├── email/                 ← EmailService (Resend + console fallback)
    ├── patients/              ← CRUD + search
    ├── appointments/          ← booking workflow + status management
    ├── services/              ← public list/detail + admin CRUD
    ├── doctors/               ← public + admin
    ├── blogs/                 ← public + admin (markdown content)
    ├── testimonials/          ← public (approved) + admin approve/CRUD
    ├── faqs/                  ← public + admin
    ├── messages/              ← contact form + admin inbox
    ├── gallery/               ← public + admin
    ├── settings/              ← site/SEO/template key-value store
    └── admin/                 ← analytics endpoints + ActivityLogService
```

## 2. Module Pattern (every resource follows it)

```
xxx.module.ts      — imports AdminModule (for logging), declares controller+service
xxx.controller.ts  — route definitions, @Public()/@Roles(), Swagger decorators
xxx.service.ts     — business logic + ActivityLogService.record() on mutations
xxx.dto.ts         — class-validator DTOs (Create/Update/Query)
```

## 3. Authentication & Authorization

| Layer | Mechanism |
|---|---|
| Global guard | `JwtAuthGuard` — every route locked by default; `@Public()` opt-out |
| Strategy | `passport-jwt`, secret from env, 7d expiry |
| Roles | `RolesGuard` + `@Roles('ADMIN')` etc. — checked from JWT payload |
| Passwords | bcrypt (10 rounds) |
| Login | Returns `{ accessToken, user }`, records LOGIN activity + lastLoginAt |

**Role map:** `ADMIN` full · `EDITOR` create/update, no delete · `VIEWER` read-only

## 4. Validation

- Global `ValidationPipe` with `whitelist: true` + `transform: true`
- Every DTO validated — examples:
  - Phone: `/^[+]?[\d\s-]{10,15}$/`
  - Date: `YYYY-MM-DD` + past-date check in service
  - Time: `HH:MM`
  - Status: enum match `PENDING|CONFIRMED|COMPLETED|CANCELLED|NO_SHOW`
  - Pagination: `page ≥ 1`, `limit ≤ 100`
- Errors returned as: `{ success:false, statusCode, message, path, timestamp }`

## 5. Response Contract

```json
{ "success": true, "data": { ... }, "meta": { "page": 1, "limit": 20 } }
```

## 6. Email Integration (Resend)

- `EmailService.send({to, subject, html})` — **no-op to console in dev** when `RESEND_API_KEY` missing
- Flows (Volume 9): booking confirmation → patient; new booking → clinic; status confirmed → patient; contact message → clinic
- Templates: inline HTML in `appointments.service.ts` / `messages.service.ts` + editable copies in Settings (EMAIL_TEMPLATE group)

## 7. Public vs Admin API Surface

| Area | Public (no auth) | Admin (JWT) |
|---|---|---|
| Services | GET /services, GET /services/slug/:slug | GET /services/admin/all, POST, PATCH, DELETE |
| Doctors | GET /doctors, /doctors/slug/:slug | /doctors/admin/all, POST, PATCH, DELETE |
| Blogs | GET /blogs, /blogs/slug/:slug | /blogs/admin/all, POST, PATCH, DELETE |
| Appointments | POST /appointments, GET /appointments/ref/:ref | GET, GET :id, PATCH :id, DELETE :id |
| Testimonials | GET /testimonials (approved only) | /testimonials/admin/all, POST, PATCH, DELETE |
| FAQs | GET /faqs (active only) | /faqs/admin/all, POST, PATCH, DELETE |
| Gallery | GET /gallery (active only) | /gallery/admin/all, POST, PATCH, DELETE |
| Messages | POST /messages | GET, PATCH :id, DELETE :id |
| Settings | GET /settings/public, /settings/public/:key | GET /settings/admin/all, PUT (ADMIN) |
| Auth | POST /auth/login | GET /auth/me, POST /auth/change-password |
| Users | — | GET, PATCH :id (ADMIN) |
| Admin analytics/logs | — | GET /admin/dashboard/*, /admin/activity-logs (ADMIN) |

## 8. Running the Backend

```bash
cd backend
npm install
npx prisma migrate dev --name init   # creates dev.db
npm run prisma:seed                   # loads clinic content
npm run start:dev                     # http://localhost:3001/api/v1
```
