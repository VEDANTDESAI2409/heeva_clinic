# Volume 7 — Admin Dashboard Documentation

**Route:** `/admin` (Next.js, protected by middleware + JWT) · **API:** NestJS `/api/v1`
**Login:** `admin@heeva.in` / `Heeva@2025` (seed — **change before production**)

---

## Overview

The dashboard is a sidebar layout: 15 modules, role-aware, fully responsive (drawer sidebar on mobile). Every mutating action is written to the Activity Log. Every module follows the same pattern: **list → filter/search → action modal → toast/refresh**.

## Module-by-Module

### 1. Dashboard (`/admin`)
- **Purpose:** At-a-glance clinic health
- **Cards:** Total/Pending/Today's appointments, Patients, Unread/Total messages, Published blogs, Pending testimonials
- **Charts:** 14-day appointment bar chart · status donut · most-requested services
- **Quick actions:** 6 shortcut links

### 2. Appointments
- **Purpose:** Manage the booking pipeline
- **Fields/actions:** search (name/phone/email/ref), status filter, view detail modal, update status/date/time/adminNotes, delete (ADMIN)
- **Workflow:** PENDING → CONFIRMED (sends patient email) → COMPLETED · CANCELLED · NO_SHOW
- **Validation:** status enum, date not past, time format

### 3. Patients
- **Purpose:** Patient directory (auto-created from bookings)
- **Actions:** add, edit, delete; shows appointment count; searchable
- **Validation:** name ≥ 2 chars, phone pattern, email valid

### 4. Services
- **Purpose:** The 9 public services
- **Actions:** add/edit/delete; features as line-per-item; icon picker; active toggle; SEO fields; sort order
- **Validation:** required name, short & full descriptions

### 5. Doctors
- **Purpose:** Doctor profile(s)
- **Actions:** edit bio, education (line-per-item), photo URL, experience, active toggle

### 6. Gallery
- **Purpose:** Clinic photos
- **Actions:** add/edit/delete; category (CLINIC/TEAM/EQUIPMENT/EVENTS); active toggle

### 7. Testimonials
- **Purpose:** Review approval pipeline
- **Actions:** approve/unapprove (one-click), feature toggle, add/edit/delete, filter by approval
- **Rule:** only `isApproved` testimonials appear on the public site

### 8. Blogs
- **Purpose:** Health articles
- **Actions:** create/edit/delete, markdown content with preview toggle, tags (comma-separated), publish toggle (sets publishedAt), SEO fields, view live

### 9. FAQs
- **Purpose:** Homepage accordion
- **Actions:** add/edit/delete, reorder via arrows (sortOrder swap), category, active toggle

### 10. Messages
- **Purpose:** Contact-form inbox
- **Actions:** open (marks read), status workflow NEW→IN_PROGRESS→RESOLVED→CLOSED, delete; reply hint shows patient email

### 11. Settings
- **Purpose:** Site config in one place
- **Groups:** SITE (name, phone, WhatsApp, email, address, timings, emergency note, map embed) · SEO (default title/description/keywords) · EMAIL_TEMPLATE
- **Pattern:** key-value rows; JSON values editable as JSON; each row saves independently
- **Effect:** changes propagate to the public site instantly (site reads `/settings/public`)

### 12. Analytics
- **Purpose:** Trends
- **Charts:** 30-day appointments, 6-month messages, status breakdown, top services, conversion-to-confirmed %

### 13. Activity Logs (ADMIN only)
- **Purpose:** Audit trail
- **Fields:** time, actor, action, entity, details (JSON), IP; filter by entity; paginated

### 14. Users & Roles (ADMIN only)
- **Purpose:** Dashboard access control
- **Actions:** edit name/role/password, enable/disable
- **Roles:** ADMIN (all) · EDITOR (content, no delete) · VIEWER (read-only)

### 15. Excel Exports (`/admin/exports`)
- **Purpose:** Download any clinic data as Excel (.xlsx) for records
- **Buttons:** Appointments, Patients, Messages, Blogs, Testimonials, FAQs, Services, Doctors, Gallery, Activity Logs — each downloads ALL records
- **Also:** "Download Excel" buttons on the Appointments, Patients and Messages page headers
- **Implementation:** SheetJS (`xlsx`) client-side — fetch all → generate .xlsx → download

### 16. Login (`/admin/login`)
- JWT via `POST /auth/login` → token stored in cookie (7d) → redirect to `/admin`
- Wrong credentials / disabled account → inline error

## CRUD Matrix (all modules)

| Module | Create | Read | Update | Delete |
|---|---|---|---|---|
| Appointments | ✅ (public booking) | ✅ | ✅ status/schedule | ✅ (ADMIN) |
| Patients | ✅ | ✅ | ✅ | ✅ (ADMIN) |
| Services | ✅ | ✅ | ✅ | ✅ (ADMIN) |
| Doctors | ✅ | ✅ | ✅ | ✅ (ADMIN) |
| Blogs | ✅ | ✅ | ✅ | ✅ (ADMIN) |
| Testimonials | ✅ | ✅ | ✅ approve/feature | ✅ (ADMIN) |
| FAQs | ✅ | ✅ | ✅ reorder | ✅ (ADMIN) |
| Gallery | ✅ | ✅ | ✅ | ✅ (ADMIN) |
| Messages | (public form) | ✅ | ✅ status/read | ✅ (ADMIN) |
| Users | ✅ (ADMIN) | ✅ | ✅ | ✅ (ADMIN) |
| Settings | upsert | ✅ | ✅ | — |
| Analytics / Logs / Exports | — | ✅ | — | — |

## Permissions Matrix

| Action | ADMIN | EDITOR | VIEWER |
|---|---|---|---|
| View everything | ✅ | ✅ | ✅ |
| Create / update | ✅ | ✅ | ❌ |
| Delete | ✅ | ❌ | ❌ |
| Settings, Users, Logs | ✅ | ❌ | ❌ |

*Note: role checks happen on the **backend** (RolesGuard) — the UI is just the first layer.*
