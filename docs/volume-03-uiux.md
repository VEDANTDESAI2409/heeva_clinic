# Volume 3 — UI/UX Documentation

**Design system location:** `frontend/tailwind.config.ts` (colors, fonts, shadows, animations) + `frontend/src/app/globals.css` (component classes) + `frontend/src/components/ui/` (primitives)

---

## 1. Page Map

```
Home ─── Hero ─── Trust stats ─── Services grid ─── Values ─── Doctor ─── Testimonials ─── FAQ ─── Blog preview ─── CTA band
  │
  ├── About          (Vision → Mission → Commitment → Values)
  ├── Services       (9 cards) → Services/[slug] (description + features + booking sidebar)
  ├── Doctor         (photo card + bio + education + philosophy)
  ├── Blog           (featured + grid) → Blog/[slug] (article + author box)
  ├── Contact        (info cards + map placeholder + form)
  ├── Book           (patient details + appointment details → success screen)
  └── Admin          (login → sidebar layout → 15 modules)
```

## 2. Home Page Sections (in order)

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Header | `site/Header.tsx` | Sticky, blur on scroll, top info strip, WhatsApp + Book CTAs, mobile hamburger |
| 2 | Hero | `home/Hero.tsx` | 2-col: copy + image. Animated underline on "listens", trust chips, floating card, 3 stat badges |
| 3 | Services | `home/ServicesSection.tsx` | 3×3 grid, icon tiles, hover lift + icon color flip |
| 4 | Values | `home/ValuesSection.tsx` | 6 value cards with numbered ghost numerals |
| 5 | Doctor | `home/DoctorSection.tsx` | Dark teal band, monogram card (until real photo), education + current role, CTAs |
| 6 | Testimonials | `home/TestimonialsSection.tsx` | Quote cards, stars, initials avatars |
| 7 | FAQ | `home/FaqSection.tsx` | Accordion (client state), first item open |
| 8 | Blog preview | `home/BlogSection.tsx` | 3 latest posts |
| 9 | CTA band | `home/CtaSection.tsx` | Gradient band, 3 actions (book/WhatsApp/call) |
| 10 | Footer | `site/Footer.tsx` | Emergency strip, 4 columns, timings, dark brand-950 |

## 3. Component Library

### UI primitives (`components/ui/`)
| Component | Purpose |
|---|---|
| `Button` | 5 variants (primary/secondary/accent/ghost/danger), 3 sizes, renders Link or button |
| `Section` / `SectionHeading` | Consistent vertical rhythm + eyebrow chip + title + subtitle |
| `Stars` | 5-star rating display |
| `Spinner` | Loading state |
| `ServiceIcon` | Maps backend icon names → lucide icons |

### Admin primitives (`components/admin/AdminUI.tsx`)
`PageHeader` · `StatCard` · `StatusBadge` (PENDING/CONFIRMED/…/NEW/Active) · `Modal` · `EmptyState` · `TableLoading` · `ErrorBox` · `FormField` · `Pagination`

## 4. Spacing & Layout System

| Token | Value | Usage |
|---|---|---|
| Section padding | `py-16 sm:py-24` | All page sections |
| Container | `max-w-7xl` + `px-4 sm:px-6 lg:px-8` | `.container-x` |
| Card grid gap | `gap-5` | Cards everywhere |
| Card padding | `p-6` (site) / `p-5` (admin) | |
| Border radius | `rounded-2xl` cards, `rounded-3xl` hero bands, `rounded-full` buttons/chips | |
| Shadows | `shadow-card` (rest) → `shadow-lift` (hover/CTA) | |

## 5. Typography Scale

| Element | Class | Size |
|---|---|---|
| Hero H1 | `font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold` | 36→60px |
| Section H2 | `font-display text-3xl sm:text-4xl font-extrabold` | 30→36px |
| Card H3 | `font-display text-lg font-bold` | 18px |
| Body | `text-sm/text-base leading-relaxed` | 14–16px |
| Eyebrow chip | `text-xs font-semibold` uppercase | 12px |
| Labels | `text-sm font-medium` | 14px |

## 6. Colors (official brand palette v2)

- **Primary navy `#002966` (brand-800)** — CTA buttons (`.btn-primary`), strong accents
- **Secondary teal `#019F99` (brand-600)** — links, icons, chips, highlights
- **Light Accent `#DDF7F2` (brand-100)** — soft fills, `bg-brand-100` highlights
- **Footer/dark sections `#001A41` (brand-950)** — footer, doctor band, admin sidebar, login screen
- **Amber `#F59E0B` (accent-500)** — stars, warnings, `.btn-accent` (dark text on amber)
- **Neutrals (ink/slate)** — Background `ink-50 #F5F9FA`, Border `ink-200`, Heading `ink-800`, Text `ink-600 #475569`
- Error `red-500` — semantic states
- Contrast rule: white text only on navy `brand-700+`; `.btn-accent` uses `ink-900` text on amber

## 7. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| Mobile (<640) | Single column, hamburger menu, full-width buttons, hero stacks |
| sm (640) | 2-col grids start |
| lg (1024) | 3-col grids, desktop nav, sidebar admin |
| xl (1280) | Max width 7xl, hero 2-col |

**Rules:** never horizontal scroll on mobile · touch targets ≥ 40px · tables in admin scroll horizontally (`overflow-x-auto`) · booking sidebar becomes sticky only ≥ lg

## 8. Animations

| Animation | Where | Spec |
|---|---|---|
| `fade-up` | Hero content | 500ms ease-out, once |
| `float` | Hero floating card | 5s ease-in-out infinite, ±8px |
| Hover lift | Cards | `-translate-y-1` + `shadow-lift`, 300ms |
| Icon flip | Service cards | tile bg → brand-600, text → white |
| Accordion chevron | FAQ | rotate-180 on open |
| Bar charts (admin) | Analytics | height transitions on data load |

## 9. Loading & Error States

| State | Pattern |
|---|---|
| Server data loading | `Spinner` (public) / `TableLoading` (admin) |
| API unreachable | Silent fallback to demo data (public site keeps working) |
| Error message | `ErrorBox` with Retry (admin) / inline red banner (forms) |
| Empty data | `EmptyState` message |
| Form submit | Button shows spinner, disabled; success → success screen / toast-like inline note |

## 10. Accessibility Checklist (per page)
✅ h1 unique per page ✅ labels on all inputs ✅ focus-visible rings ✅ aria-labels on icon-only buttons ✅ alt text on images ✅ contrast ≥ 4.5:1 ✅ semantic nav/main/footer ✅ keyboard-closeable modals (Esc + backdrop click)
