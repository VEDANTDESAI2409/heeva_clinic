# Volume 12 — Testing Documentation

---

## 1. Manual Testing (public site)

| Area | Test | Expected |
|---|---|---|
| Home | Load, hero, all 10 sections | No console errors, images load, animations smooth |
| Services | Card links → detail, features list, sidebar booking link carries `?service=` | URL param pre-selects service |
| Doctor | Bio renders, education list | |
| Blog | List → detail, markdown renders (h2, lists, bold), tags | |
| Book | Valid submit → success screen + bookingRef | Backend row created; emails in console (dev) |
| Book | Past date → error; invalid phone → error | Inline red message, no submit |
| Contact | Submit → success state | Message in admin inbox |
| 404 | Random URL | Branded 404 |
| Mobile | All pages at 375px / 768px / 1024px | No horizontal scroll, hamburger works, CTAs visible |
| WhatsApp/Call | Buttons open wa.me / tel: | Correct numbers |

## 2. API Testing (curl / Postman / Swagger UI)

Covered in Volume 8 — the documented suite:
- Booking happy path + validation failures (bad phone, past date, bad email)
- Booking ref lookup (found/not found → 404)
- Auth: login ok, wrong password 401, no token 401, VIEWER blocked from delete 403
- Appointment PATCH status flow; CONFIRMED triggers email
- Full CRUD on every content module (services, blogs, FAQs, testimonials, gallery)
- Settings PUT + public GET reflect instantly
- Pagination edge cases (page 0 → clamped, limit >100 → clamped)
- Activity log entries created for each mutation

```bash
# Quick smoke script (backend running)
TOKEN=$(curl -s -X POST localhost:3001/api/v1/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"admin@heeva.in","password":"Heeva@2025"}' | jq -r .data.accessToken)
curl -s localhost:3001/api/v1/admin/dashboard/summary -H "Authorization: Bearer $TOKEN"
```

## 3. Responsive Testing
- Chrome DevTools device toolbar: 320, 375, 768, 1024, 1440
- Real devices: Android Chrome, iPhone Safari
- Verify: header collapse, card grids 1→2→3 cols, admin sidebar → drawer, tables scroll, sticky booking sidebar only ≥lg

## 4. Cross-Browser
| Browser | Notes |
|---|---|
| Chrome / Edge (latest) | primary target |
| Firefox | verify fonts + conic-gradient donut |
| Safari (macOS/iOS) | verify sticky header + date inputs |

## 5. Performance
- `npx next build` output: home First Load ~102 kB JS shared (good)
- Lighthouse (Chrome): target ≥ 90 Performance/SEO/Accessibility/Best Practices
- Images: hero `priority`, next/image automatic optimization
- API: `prisma` query audit — indexes exist on all filtered columns (Volume 4)

## 6. SEO Checks
- Google Search Console: sitemap submitted, no coverage errors
- Validate JSON-LD at validator.schema.org (after Volume 10 §3 activation)
- `robots.txt` blocks /admin + /api; sitemap includes all public pages

## 7. Security Testing
| Test | Expected |
|---|---|
| Unauthenticated admin API | 401 |
| VIEWER role on DELETE | 403 |
| SQL injection attempts in search `q` | No effect (Prisma parameterized) |
| XSS in blog content | Markdown-lite escapes HTML (`renderProse`) |
| Helmet headers | present (X-Frame-Options etc.) |
| Password hashing | bcrypt in DB, never plaintext |
| Mass assignment | whitelist pipe strips unknown fields |
