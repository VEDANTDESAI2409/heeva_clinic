# Volume 10 — SEO Documentation

---

## 1. Strategy

**Primary targets:** "doctor in surat", "physician in surat", "general physician vesu", "heeva clinic", "diabetes doctor surat", "bp treatment surat", "health checkup surat", "Dr. Meet Naik"
**Secondary:** long-tail service queries ("ECG test surat", "medical fitness certificate surat", "geriatric care surat")

Two engines: **Technical SEO** (this site — already implemented) + **Local SEO** (Google Business Profile — clinic action item).

## 2. Titles & Descriptions (implemented)

| Page | Title | Description |
|---|---|---|
| Home | HEEVA Clinic — Dr. Meet Naik \| Physician & Critical Care Specialist, Surat | Honest, evidence-based medical care… |
| Services | Our Services | list of 9 services + location |
| Service detail | {Service} \| HEEVA Clinic (DB `seoTitle`) | DB `seoDescription` |
| Doctor | Dr. Meet Naik — MBBS, MD (Emergency Medicine), IDCCM | education + credentials |
| Blog | Health Blog — Simple Advice, No Jargon | article listing |
| Blog article | {Title} \| HEEVA Clinic (DB) | excerpt |
| Contact / Book | static defaults | location + booking |

## 3. Structured Data (JSON-LD)

Add via `<script type="application/ld+json">` in `layout.tsx` (site-wide) — draft to activate:

```json
{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "HEEVA Clinic",
  "medicalSpecialty": "Internal Medicine",
  "physician": {
    "@type": "Physician",
    "name": "Dr. Meet Naik",
    "credential": "MBBS, MD (Emergency Medicine), IDCCM"
  },
  "address": { "@type": "PostalAddress", "addressLocality": "Surat", "addressRegion": "Gujarat", "addressCountry": "IN" },
  "telephone": "+91 98765 43210",
  "openingHours": "Mo-Sa 09:00-13:00,17:00-21:00",
  "priceRange": "₹"
}
```
Also add `BreadcrumbList` on services/blog detail and `Article` schema on blog posts.

## 4. Sitemap & Robots (already live)

- `GET /sitemap.xml` — all public routes, weekly change frequency, home priority 1.0
- `GET /robots.txt` — `Allow: /`, `Disallow: /admin` + `/api`, sitemap link
- **After domain go-live:** update `NEXT_PUBLIC_SITE_URL` and submit sitemap in Google Search Console

## 5. OG Tags

- `og:type=website`, `og:site_name=HEEVA Clinic`, `og:title/description` per page, `og:locale=en_IN`
- Add `og:image` (hero or logo) — drop a 1200×630 image at `public/images/og-cover.jpg` and reference it in `layout.tsx` metadata

## 6. Content SEO (blogs)

- Every post: H2/H3 structure, ≥600 words, keyword in title/slug/first paragraph
- Internal links to services + booking page
- Author = Dr. Meet Naik (E-E-A-T signal)
- Target: **2 posts/month** — topics from roadmap: diabetes, BP, thyroid, heart health, geriatric care, monsoon illnesses, dengue, fitness certificates

## 7. Medical SEO — Trust & Compliance

- No miracle claims; evidence-based language (matches brand values)
- Health content labeled as education, not diagnosis (Terms page covers disclaimer)
- Doctor credentials clearly displayed (E-E-A-T)
- Add "About the author" boxes (already on blog detail) + credentials on every medical article

## 8. Local SEO — Clinic Action Items

| Item | Action | Status |
|---|---|---|
| Google Business Profile | Create/claim "HEEVA Clinic" — category: Doctor / Physician | ⬜ Clinic |
| NAP consistency | Name/Address/Phone identical on site, GBP, Justdial, Practo | ⬜ Clinic |
| Reviews | Ask happy patients for Google reviews (link in WhatsApp follow-up) | ⬜ Clinic |
| Local citations | Practo, Justdial, Lybrate, Sulekha listings | ⬜ Clinic |
| Maps embed | Set `site.mapEmbed` in Admin → Settings → contact page map | ⬜ after GBP |
| Service area pages | Consider: "Physician in Vesu", "Diabetes Doctor in Adajan" landing pages | ⬜ Roadmap |

## 9. Technical Checklist

- [x] Per-page metadata · [x] sitemap.xml · [x] robots.txt · [x] semantic HTML · [x] clean URLs
- [x] Mobile responsive (Google mobile-first) · [x] fast fonts (next/font)
- [ ] JSON-LD (activate — §3) · [ ] og:image · [ ] GSC + Bing Webmaster submission
- [ ] Core Web Vitals audit post-deploy (LCP < 2.5s, CLS < 0.1)
