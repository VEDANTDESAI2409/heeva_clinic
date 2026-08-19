# Volume 4 — Database Documentation

**Source of truth:** `backend/prisma/schema.prisma`
**Dev database:** SQLite (`backend/prisma/dev.db`) · **Production:** PostgreSQL (swap `provider` + `DATABASE_URL`)

---

## 1. ER Diagram (Mermaid)

```mermaid
erDiagram
    AdminUser ||--o{ ActivityLog : "acts (actor)"
    Patient ||--o{ Appointment : "books"
    Service  ||--o{ Appointment : "for"
    AdminUser {
        string id PK
        string email UK
        string passwordHash
        string role "ADMIN|EDITOR|VIEWER"
        boolean isActive
        datetime lastLoginAt
    }
    Patient {
        string id PK
        string email UK
        string phone UK
        string firstName
        string lastName
        string gender "MALE|FEMALE|OTHER"
        string bloodGroup "A+..O-"
        string city
    }
    Service {
        string id PK
        string slug UK
        string name
        string icon
        string features "JSON array"
        int sortOrder
        boolean isActive
    }
    Appointment {
        string id PK
        string bookingRef UK "HEEVA-XXXXXX"
        string patientName "snapshot"
        string patientPhone "snapshot"
        string patientEmail "snapshot"
        string date "YYYY-MM-DD"
        string time "HH:MM"
        string status "PENDING CONFIRMED COMPLETED CANCELLED NO_SHOW"
        string source "WEBSITE PHONE WALK_IN WHATSAPP"
        string patientId FK "nullable, SetNull"
        string serviceId FK "nullable, SetNull"
    }
    Doctor {
        string id PK
        string slug UK
        string name
        string education "JSON array"
    }
    BlogPost {
        string id PK
        string slug UK
        string title
        string content "markdown"
        string tags "JSON array"
        boolean published
    }
    Testimonial { string id PK; string patientName; int rating; boolean isApproved; boolean isFeatured }
    Faq { string id PK; string question; string answer; string category; int sortOrder }
    ContactMessage { string id PK; string name; string email; boolean isRead; string status "NEW IN_PROGRESS RESOLVED CLOSED" }
    GalleryItem { string id PK; string title; string imageUrl; string category }
    Setting { string key PK; string value "JSON"; string group }
    ActivityLog { string id PK; string actor; string action; string entity; string entityId; string details "JSON"; string ip }
```

## 2. Tables

### admin_users
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | String(cuid) | PK | |
| name | String | | |
| email | String | **UNIQUE** | lowercased |
| passwordHash | String | | bcrypt |
| role | String | default "ADMIN" | ADMIN/EDITOR/VIEWER |
| isActive | Boolean | default true | |
| lastLoginAt | DateTime? | | |
| createdAt / updatedAt | DateTime | | |

### patients
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | String | PK | |
| firstName / lastName | String | | |
| email | String? | **UNIQUE with phone** (`@@unique([email, phone])`) | |
| phone | String | unique compound + **indexed** | |
| dob / gender / bloodGroup / address / city / notes | …? | | |
| createdAt / updatedAt | DateTime | | |

### services
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id / slug | String | slug **UNIQUE** | slug = URL path |
| name | String | | |
| shortDescription / description | String | | |
| icon | String | | lucide icon name |
| imageUrl | String? | | |
| features | String | | **JSON array** of strings |
| isActive | Boolean | default true, indexed with sortOrder | |
| sortOrder | Int | | |
| seoTitle / seoDescription | String? | | |

### appointments  ← **core table**
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | String | PK | |
| bookingRef | String | **UNIQUE** | `HEEVA-` + 6 chars |
| patientName / patientPhone / patientEmail | String/String/String? | | **snapshots** — booking stays self-contained |
| patientAge / patientGender | Int? / String? | | |
| patientId | String? | FK → patients.id, **onDelete: SetNull** | |
| serviceId | String? | FK → services.id, **onDelete: SetNull** | |
| serviceName | String? | | snapshot at booking time |
| date / time | String | indexed(date) | "YYYY-MM-DD" / "HH:MM" |
| type | String | default "VISIT" | VISIT / VIDEO_CONSULT |
| reason / notes / adminNotes | String? | | |
| status | String | default "PENDING", indexed | PENDING→CONFIRMED→COMPLETED·CANCELLED·NO_SHOW |
| source | String | default "WEBSITE" | WEBSITE/PHONE/WALK_IN/WHATSAPP |
| createdAt / updatedAt | DateTime | | |

### doctors
id · name · **slug(unique)** · title · specialty · bio · education(JSON) · experience(Int) · photoUrl? · isActive · sortOrder

### blog_posts
id · title · **slug(unique)** · excerpt · content(markdown) · coverImage? · author · tags(JSON) · published · publishedAt · seoTitle? · seoDescription? · indexed(published, publishedAt)

### testimonials
id · patientName · rating(Int 1–5) · content · service? · isApproved · isFeatured · indexed(isApproved, isFeatured)

### faqs
id · question · answer · category · sortOrder · isActive · indexed(isActive, sortOrder)

### contact_messages
id · name · email · phone? · subject · message · isRead · status(NEW/IN_PROGRESS/RESOLVED/CLOSED) · indexed(isRead, status)

### gallery_items
id · title · caption? · imageUrl · category(CLINIC/TEAM/EQUIPMENT/EVENTS) · sortOrder · isActive

### settings
**key(String, UNIQUE)** · value(String JSON) · group(SITE/SEO/EMAIL_TEMPLATE) · label? — powers all site config, editable in Admin → Settings

### activity_logs
id · actor · action(CREATE/UPDATE/DELETE/LOGIN/STATUS_CHANGE) · entity · entityId? · details(JSON) · ip? · indexed(entity, entityId) & (createdAt)

## 3. Design Decisions & Rationale

1. **Enums as strings, not Prisma enums** — Prisma enums are unsupported on SQLite; strings keep dev/prod parity. Allowed values are enforced at the DTO layer (class-validator).
2. **Snapshots over joins** — appointment stores patient/service names directly. If a patient is deleted or a service renamed, history stays intact. Relations remain for analytics/grouping.
3. **`email+phone` unique on patients** — prevents duplicate patient records when the same person books twice.
4. **JSON columns for lists** (features, education, tags, settings values) — avoids normalization overhead for data never queried relationally.
5. **Audit trail** — every mutation goes through `ActivityLogService.record(...)`, so the Activity Logs module has a complete, queryable history.

## 4. Prisma CLI Cheatsheet
```bash
cd backend
npx prisma migrate dev --name <name>   # create migration + apply (dev)
npx prisma migrate deploy              # apply migrations (prod)
npx prisma generate                    # regenerate client
npm run prisma:seed                    # seed all content
npm run db:reset                       # WIPE + migrate + re-seed
```
