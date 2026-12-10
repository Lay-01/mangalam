# Mangalam — Overall Project Plan

**Brand:** Mangalam — Makeup Academy & Studio (Indian bridal makeup + professional makeup courses)
**Status:** Planning only. No project code has been started.
**Working folder:** `D:\webcop\mangalambridal` (currently contains only `imgtouse/` with 9 JPGs)

## 1. Goal and Primary Users

A premium, editorial, luxury-beauty React website serving two visitor types:

1. **Clients** who want to book bridal/wedding/event makeup.
2. **Students** who want professional makeup courses and a beauty career.

Primary conversions (one clear action per section, no competing CTAs):
Book a Makeup Service · Explore Courses · Enquire on WhatsApp · Apply for Admission · Request a Consultation

Success = a visitor lands on any page and immediately knows whether to book a service or explore a course.

## 2. Key Decisions (locked)

| Decision | Choice | Reason |
|---|---|---|
| Language | **React JSX (JavaScript) — no TypeScript** | User decision; overrides spec §3. No `.ts/.tsx`, no `types/` folder, no `tsc` step. Data/component contracts documented via clear naming and JSDoc only where genuinely useful. |
| Tabs on Services page | Switch displayed category + persist in URL (`?category=wedding` / `?category=other`) | One consistent interaction pattern; survives back-navigation from detail pages (spec §7.2). |
| Enquiry backend | None in v1 — WhatsApp-based flow | Spec §14. Forms build a prefilled WhatsApp message to the configured business number. No fake "confirmed" states. If WhatsApp number is not configured, forms show an honest "contact channel not configured yet" state. |
| Testimonials | Hidden until real, consented testimonials exist | Spec §6.7 / §24. `testimonials.js` ships empty; the section component renders nothing when empty. |
| Secondary services | Lightweight icon/text list, not photo cards | Spec §7.4; avoids mislabelling bridal photos as e.g. "Party Makeup". |
| SEO approach | SPA + per-route metadata now; prerender as documented limitation | Spec §21 prefers prerendering. A pure Vite SPA cannot guarantee crawlable metadata; record prerender/SSG evaluation as a post-v1 hardening step, do not silently claim full SEO. |

## 3. Tech Stack (JSX)

- Vite + React (JavaScript/JSX)
- Tailwind CSS (design tokens from the UI plan)
- React Router (all routes below)
- Lucide React icons (stroke ~1.5–1.75)
- Framer Motion (subtle reveals only; respect `prefers-reduced-motion`)
- React Hook Form + Zod (+ `@hookform/resolvers`) for all forms
- Embla Carousel **only if** a later section genuinely needs a carousel — not in v1 plan

Minimum deps: `react-router-dom`, `lucide-react`, `framer-motion`, `react-hook-form`, `zod`, `@hookform/resolvers`. Verify installed versions at scaffold time; do not assume APIs.

## 4. Routes

| Route | Page |
|---|---|
| `/` | HomePage |
| `/services` | ServicesPage (tabs) |
| `/services/:slug` | ServiceDetailsPage (1 reusable template × 13 services) |
| `/courses` | CoursesPage |
| `/courses/:slug` | CourseDetailsPage (1 reusable template × 3 courses) |
| `/about` | AboutPage |
| `/gallery` | GalleryPage (filters + lightbox) |
| `/contact` | ContactPage |
| `*` | NotFoundPage (custom 404) |

`/privacy` and `/terms` routes are reserved but **not linked** until reviewed legal copy is provided (spec §15).

## 5. Architecture (JSX-adapted)

```
src/
  assets/images/            (renamed copies + derivatives; originals in imgtouse/ untouched)
  components/
    layout/  Navbar.jsx  MobileNavigation.jsx  Footer.jsx  PageLayout.jsx
    ui/      Button.jsx  SectionHeading.jsx  Accordion.jsx  Tabs.jsx
             Modal.jsx  Input.jsx  Select.jsx  Breadcrumb.jsx  ImageCard.jsx
    shared/  ServiceCard.jsx  CourseCard.jsx  GalleryGrid.jsx
             BookingForm.jsx  EnquiryForm.jsx  WhatsAppButton.jsx
    sections/ home/ services/ courses/ about/ gallery/
  pages/     HomePage.jsx ServicesPage.jsx ServiceDetailsPage.jsx CoursesPage.jsx
             CourseDetailsPage.jsx AboutPage.jsx GalleryPage.jsx
             GalleryPage.jsx ContactPage.jsx NotFoundPage.jsx
  data/      services.js courses.js gallery.js business.js navigation.js testimonials.js faqs.js
  hooks/     useBookingModal.js  useLightbox.js (only if not kept inside component... keep simple)
  utils/     whatsapp.js (message builder) validation.js
  styles/    index.css (Tailwind + tokens + fonts + reduced-motion)
  App.jsx  main.jsx
```

Rules: reusable components only (no per-page duplicated markup); all copy/contact/pricing data in `src/data/`; no business claim (price, duration, rating, certification, testimonial) hardcoded in JSX or invented.

### Data shapes (JS objects)

- `services.js`: `{ slug, title, category: 'wedding'|'other', tagline, description, included[], image, alt, gallery[] }` — 6 wedding (Bridal, Engagement, Haldi, Mehendi, Sangeet, Reception) + 7 other (Party, Photoshoot, Corporate & Event, HD, Airbrush, Hairstyling, Saree Draping).
- `courses.js`: `{ slug, title, shortDescription, overview, image, alt, duration?, format?, eligibility?, fees?, curriculum[{title, topics[]}], outcomes[] }` — `?` fields rendered only when verified values exist.
- `gallery.js`: `{ src, alt, category }` with categories: Bridal, Engagement, Wedding Functions, Party & Events, Hairstyling, Students' Work.
- `business.js`: `{ phone, whatsappNumber, email, address, hours, instagram }` — all TBD placeholders until owner supplies real values. Components must degrade gracefully when empty.
- `testimonials.js`: `[]` initially. `faqs.js`: questions listed in spec §7.6/§9.7 with answers only when verified; unresolved answers stay out of the UI.

## 6. Forms, Booking, Validation

- **Global booking modal** (opened by "Book Now" / "Book a Service" / detail-page CTAs, service prefilled from context): full name, mobile, email (optional), service category → preferred service (dependent select), preferred event date (min = today), event location (optional), requirements (optional).
- **Course enquiry form:** name, Indian mobile, email, preferred course, optional message → "Request a Callback".
- **Contact form:** name, mobile/email, message.
- Validation (Zod + RHF): names accept realistic Indian/international names; Indian mobile regex `^(\+91[\s-]?)?[6-9]\d{9}$`; email validated when present; no past event dates; required selects enforced; submit button disabled while submitting; inline concise errors with `aria-describedby`; fields never cleared on validation failure.
- Submit behaviour: build WhatsApp deep link `https://wa.me/<number>?text=<encoded enquiry>` and open it; show success copy only after that hand-off. No backend, auth, database, payments, or admin in v1.

## 7. Image Asset Plan (`imgtouse/` → `src/assets/images/`)

Copy and semantically rename on implementation (verify each file visually during copy), then produce responsive derivatives (WebP preferred, widths ~400/800/1200/1600, fixed aspect ratios to prevent CLS). Mapping by audited content:

| Source file | Content | Assigned role |
|---|---|---|
| `aayush-gop-rawat-VPwSJhu5uhs-unsplash.jpg` | Bridal profile close-up, gold jewellery | Hero (arch crop) candidate; Bridal card |
| `alok-verma-ohENjR9w0bk-unsplash.jpg` | Red lehenga, beige background, mehndi | Hero candidate (palette-friendly); Bridal card |
| `bella-pon-fruitsia-y9HsMX3-mUY-unsplash.jpg` | South Indian saree, temple jewellery | Wedding Functions / Saree Draping; Engagement preview |
| `bulbul-ahmed-60xSSwxiyao-unsplash.jpg` | Full lehenga by oval mirror (dark) | Bridal card; Sangeet detail |
| `bulbul-ahmed-arn2mcDxcEk-unsplash.jpg` | Full lehenga before jaali arch | Reception/Wedding Function card; Services intro |
| `gurpreet-singh-N9hRh86R4T0-unsplash.jpg` | Extreme eye-makeup close-up | HD Makeup detail; Professional Makeup course card |
| `gurpreet-singh-Po-nggQqplE-unsplash.jpg` | Smiling portrait, nath, henna | Engagement preview; Gallery |
| `pexels-debabrata-ghosh-2155360273-33684775.jpg` | Bengali bridal look (white/red saree, alta) | Wedding Functions; Gallery |
| `pexels-satnam-film-3346240-25811159.jpg` | Bride in sunburst mirror | About philosophy; Gallery editorial |

**Known asset gaps (do not fabricate):** artist-at-work, classroom/training, students, founder/studio, distinct Haldi look, party/photoshoot makeup, hairstyling process, draping process. Academy/Courses visuals use outcome/detail crops with accurate alt text and are marked replaceable in data. "Students' Work" gallery filter shows an empty state until real photos arrive. Avoid placing near-identical crops of the same shoot side-by-side in the gallery.

## 8. Implementation Phases (ordered task list)

1. **Foundation:** scaffold Vite JSX app → install deps → Tailwind tokens/fonts/global CSS → UI primitives (Button, headings, Accordion, Tabs, Modal, Input/Select, Breadcrumb) → Navbar (desktop dropdown + mobile drawer) → Footer → PageLayout with skip link → global booking modal shell.
2. **Homepage:** hero, highlights strip, academy section, wedding previews (3), featured courses (3), portfolio strip (5), testimonials (conditional), gold conversion band.
3. **Services:** intro, category tabs (URL-persisted), wedding card grid, other-services list, booking-process steps, FAQ accordion, consultation CTA → service detail template (breadcrumb, hero, included list, related looks, related services).
4. **Courses:** hero, 3 course cards, learning-experience row, academy experience, admission steps, enquiry form, FAQ → course detail template (accordion curriculum, outcomes, related courses, mobile enquiry CTA).
5. **Supporting pages:** About (story, philosophy, 4 values; team only with real data), Gallery (filters, lightbox, Load More, lazy loading), Contact (config-driven details, WhatsApp, form, directions link), custom 404. Add `robots.txt`, `sitemap.xml`, per-route meta/OG/JSON-LD (Organization/BeautySalon + Course + Breadcrumb where data is verified).
6. **QA + build:** see §9. Fix all console errors, broken images/routes, horizontal overflow.

## 9. Validation Plan (acceptance checks)

- `npm run build` succeeds; lint passes using whatever script the scaffold actually provides (verify, don't assume). No TS step exists in this stack.
- Every route and in-page link resolves; every image loads with meaningful `alt`; no remote/hotlinked image URLs.
- Viewports checked: 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 — no horizontal scroll, hero stacks cleanly, touch targets ≥ 44px.
- Keyboard-only pass: nav, dropdown (Escape closes), tabs, accordions, modal focus trap + return, lightbox arrows/Escape.
- Form pass: invalid mobile/email/past-date/empty-service cases show inline errors and preserve input; valid submission opens WhatsApp with correct prefilled text.
- Reduced-motion respected; focus-visible indicators visible; colour contrast checked for gold-button/espresso-text and body text on ivory.
- Report real Lighthouse results if measured; targets (Perf 90+, A11y/BP/SEO 95+) are goals, not claims.

## 10. Open Business Inputs (non-blocking; placeholders until supplied)

WhatsApp/phone number · email · studio address · business hours · Instagram URL · course durations/format/fees/eligibility/kit/certificate policies · FAQ answers · testimonials (verbatim + permission) · founder/team names, roles, bios, photos · academy/classroom/training photos · distinct Haldi, party, photoshoot, hairstyling, draping photos · legal page copy.

## 11. Out of Scope for v1

Backend/API, database, authentication, admin dashboard, online payments, appointment confirmation system, blog, multi-language, paid APIs. Integration points are prepared via `data/` + `utils/whatsapp.js` only.

## 12. Risks / Limitations to Report at Delivery

- SPA metadata limits crawlable SEO until prerendering/SSG is added.
- Limited photo set (9 bridal looks) — several sections need placeholder-labelled imagery until the owner supplies the missing assets listed in §7/§10.
- WhatsApp-only enquiries depend on the owner configuring a real number in `business.js`.
