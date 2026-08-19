# Volume 8 — API Documentation

**Base URL:** `http://localhost:3001/api/v1` · **Interactive docs:** `http://localhost:3001/api/docs` (Swagger)
**Auth:** `Authorization: Bearer <JWT>` on admin endpoints · **Response shape:** `{ success, data, meta? }`

---

## Appointments

### `POST /appointments` — Book appointment (PUBLIC)
```json
{
  "patientName": "Rameshbhai Patel",
  "patientPhone": "+91 98765 43210",
  "patientEmail": "ramesh@example.com",
  "patientAge": 58,
  "patientGender": "MALE",
  "serviceId": "cmsd…",          // optional — accepts the service ID **or its slug** (e.g. "cardiac-evaluation")
  "date": "2026-08-10",          // YYYY-MM-DD, not in the past
  "time": "10:30",               // HH:MM
  "type": "VISIT",
  "reason": "Diabetes follow-up"
}
```
**Response 201:**
```json
{
  "success": true,
  "data": {
    "bookingRef": "HEEVA-X6KXJ2",
    "patientName": "Rameshbhai Patel",
    "serviceName": "Chronic Disease Management",
    "date": "2026-08-10",
    "time": "10:30",
    "status": "PENDING",
    "message": "Appointment request received. Our team will call you to confirm."
  }
}
```
**Errors:**
| Code | Case |
|---|---|
| 400 | Invalid email / phone / date in the past / age out of range |
| 422 | Missing required fields |

**Side effects:** patient created/updated (find-or-create by email+phone), patient confirmation email, clinic notification email, activity log.

### `GET /appointments/ref/:ref` — Public booking lookup (PUBLIC)
Returns the same safe payload (no internal fields) by `HEEVA-XXXXXX`.

### `GET /appointments?status=&date=&q=&page=&limit=` (ADMIN/EDITOR/VIEWER)
Paginated list; `q` searches name/phone/email/ref; returns full records incl. `adminNotes`, `patient`, `service`.

### `PATCH /appointments/:id` (ADMIN/EDITOR)
```json
{ "status": "CONFIRMED", "date": "2026-08-10", "time": "10:30", "adminNotes": "Called patient" }
```
Status must be one of `PENDING|CONFIRMED|COMPLETED|CANCELLED|NO_SHOW`. Setting `CONFIRMED` sends the patient email. Logs the change.

### `DELETE /appointments/:id` (ADMIN)

---

## Auth & Users

| Endpoint | Auth | Notes |
|---|---|---|
| `POST /auth/login` | public | `{email, password}` → `{accessToken, user}` |
| `GET /auth/me` | bearer | current user |
| `POST /auth/change-password` | bearer | `{currentPassword, newPassword ≥ 8}` |
| `GET /users` | ADMIN | list admin users |
| `PATCH /users/:id` | ADMIN | name/role/isActive/password |

## Content (public GET, admin CRUD)

| Resource | Public | Admin list | Create | Update | Delete |
|---|---|---|---|---|---|
| Services | `GET /services` · `GET /services/slug/:slug` | `GET /services/admin/all` | `POST /services` | `PATCH /services/:id` | `DELETE /services/:id` |
| Doctors | `GET /doctors` · `/doctors/slug/:slug` | `GET /doctors/admin/all` | `POST /doctors` | `PATCH /doctors/:id` | `DELETE /doctors/:id` |
| Blogs | `GET /blogs?page=` · `/blogs/slug/:slug` | `GET /blogs/admin/all` | `POST /blogs` | `PATCH /blogs/:id` | `DELETE /blogs/:id` |
| Testimonials | `GET /testimonials` (approved) | `GET /testimonials/admin/all?approved=` | `POST /testimonials` | `PATCH /testimonials/:id` | `DELETE /testimonials/:id` |
| FAQs | `GET /faqs` (active) | `GET /faqs/admin/all` | `POST /faqs` | `PATCH /faqs/:id` | `DELETE /faqs/:id` |
| Gallery | `GET /gallery` (active) | `GET /gallery/admin/all` | `POST /gallery` | `PATCH /gallery/:id` | `DELETE /gallery/:id` |

**Blog example — `POST /blogs` (ADMIN/EDITOR):**
```json
{
  "title": "Understanding High Blood Pressure",
  "slug": "understanding-high-blood-pressure",   // auto from title if omitted
  "excerpt": "…",
  "content": "## Markdown body…",
  "tags": "[\"Hypertension\",\"Heart Health\"]",  // JSON string
  "published": true,
  "seoTitle": "…", "seoDescription": "…"
}
```

## Messages & Settings

| Endpoint | Auth | Notes |
|---|---|---|
| `POST /messages` | public | contact form; emails clinic; logs |
| `GET /messages?status=&page=` | bearer | inbox |
| `PATCH /messages/:id` | ADMIN/EDITOR | `{isRead, status}` |
| `DELETE /messages/:id` | ADMIN | |
| `GET /settings/public` | public | all site settings (parsed) |
| `GET /settings/public/:key` | public | single key |
| `GET /settings/admin/all` | bearer | grouped by SITE/SEO/EMAIL_TEMPLATE |
| `PUT /settings` | ADMIN | `{key, value(JSON string), group, label}` upsert |

## Admin Analytics & Logs

| Endpoint | Auth | Returns |
|---|---|---|
| `GET /admin/dashboard/summary` | bearer | 8 stat values |
| `GET /admin/dashboard/appointments-by-status` | bearer | `[{status, count}]` |
| `GET /admin/dashboard/appointments-per-day?days=14` | bearer | `[{date, count}]` |
| `GET /admin/dashboard/messages-per-month?months=6` | bearer | `[{month, count}]` |
| `GET /admin/dashboard/popular-services` | bearer | top 5 by bookings |
| `GET /admin/activity-logs?entity=&page=` | ADMIN | audit trail |

## Global Errors
```json
{ "success": false, "statusCode": 401, "message": "Unauthorized", "path": "/api/v1/appointments", "timestamp": "…" }
```
- 401 — missing/expired token · 403 — role not allowed · 404 — not found · 400 — validation failed (message may be array of errors, comma-joined for display)
