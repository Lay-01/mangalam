# Mangalam — Refined Mobile Mockup Implementation Plan

**Scope:** Re-style all mobile (<768px) pages to match the four refined mockup boards. Desktop (≥768px) must stay visually and functionally identical. No route, URL, data-file, form-validation, or business-logic changes.

**Locked decisions (user-confirmed):**
1. **BottomNav removed below 768px** on every page (home already had none). The single sticky bottom action replaces it per page.
2. **Booking stays external**: `business.bookingUrl = 'https://thesocialdev.co.in/'` remains set, so every booking action (incl. the new sticky "Check Availability" and detail-page CTAs) opens that URL in a new tab exactly as today. The on-site bottom-sheet restyle in the brief is **deferred** until `bookingUrl` is cleared — do not touch Modal/BookingForm styling in this pass.
3. **Course list = text-only rows** with hairline dividers (like the Academy board), no thumbnails/icons.

---

## Ground truth from source audit (do not re-derive)

- **Routes** (`src/App.jsx`): `/`, `/services`, `/services/:slug`, `/courses`, `/courses/:slug`, `/about`, `/gallery`, `/contact`, `*` — all lazy, `ScrollManager` scrolls top on route change/hash OK. No router changes needed.
- **Services data**: 6 wedding (bridal, engagement, haldi, mehendi, sangeet, reception) + 7 other (party, photoshoot, corporate-event, hd, airbrush, hairstyling, saree-draping). Each has `image`, `imageAlt`, `imagePosition`, `tagline`, `description`, `included[]`, `gallery[]`. `otherServices` have Lucide `icon` but also have images — mobile rows use the image, not the icon.
- **Courses data**: 3 courses, all with real `image`/`imagePosition`, `shortDescription`, `overview`, 4-module `curriculum` each, `outcomes[]`. `duration/format/eligibility/fees` are **empty strings** → meta pills already hidden by `.filter(item => item.value)`; keep that logic untouched, never invent copy.
- **Category semantics**: `ServicesPage` reads `?category=wedding|other` via `useSearchParams`, default wedding; tabs write `{ replace: true }`. Detail links carry `?category=` back. Preserve exactly.
- **Booking**: `BookingContext.openBooking(preset)` opens `business.bookingUrl` in new tab when set (currently set). Course enquiry is an inline `#course-enquiry` form with `EnquiryForm presetCourseSlug` (already preselects + skips step 1). Sticky "Enquire for Admission" on course details must scroll to that section, **not** open the booking modal.
- **Gallery**: real filters are `All, Bridal, Engagement, Wedding Functions, Party & Events, Hairstyling, Students' Work` (board shows All/Bridal/Events/Hair as illustrative only — keep real labels). 9 images, `PAGE_SIZE = 6`, working lightbox (keyboard arrows/Escape, swipe, focus return). Keep all logic; only restyle.
- **Tokens already exist** (`tailwind.config.js`, `src/styles/index.css`): `ivory #FAF6F1`, `cream #FFFCF8`, `beige #F5E9DB`, `gold #EBC692` (+`hover`, `soft`), `espresso #42251C`, `body`, `muted`, `line #E8D9CA`, `error`; `font-display` = Playfair, `font-sans` = Inter; `.shell` = px-4 → 20px at ≥360px → 32px ≥sm; `.eyebrow`; `.input-field` (48px, 16px). **No new tokens needed.** Board gold panels/decorative dividers-with-flower-ornament are treated as visual language approximations, not new components to build literally.
- **Current mobile shell problems to fix** (cause of most of the delta):
  - `PageLayout` renders `Navbar` (which on mobile home is `max-md:hidden`, but on **interior pages** shows the logo+Book pill row) **and** `MobileHomeHeader` (home only). Interior mobile pages therefore have a full navbar, no menu button (Navbar has no hamburger below lg — only BottomNav's "More" opens the menu). **Once BottomNav is removed, interior pages lose menu access.** → must introduce one unified mobile header.
  - `MobileNavigation` is a right-side drawer (86%, max 360px) with boxed circle-icon trigger, Book Now + WhatsApp buttons, all-links vertical list. Board shows a **compact panel directly under the top bar** with `Menu`/`Close` text trigger, Services/Academy large, About/Gallery/Contact small row, hairline borders, **no** Book/WhatsApp buttons. This component needs a mobile restyle (it's gated `lg:hidden` today; new header is `<768px`).
  - `Main` has `pb-[62px]` on non-home (BottomNav clearance). When BottomNav goes, replace clearance with per-page sticky-action spacer only where a sticky bar exists.
- **Footer**: already compacted for mobile (`py-5`, `gap-5`, 11–13px) and hidden on mobile home via `max-md:hidden`; preserved on interior pages. Keep as-is; only verify it still renders on desktop home (it does — class is route-gated, not viewport-gated) and on all interior pages.

---

## Shared mobile shell (build first, every page depends on it)

### 1. `src/components/mobile/MobileHeader.jsx` (new) — one header for ALL routes `<768px`
Replaces `MobileHomeHeader` (delete it) and the mobile rendering of `Navbar`.

- Sticky, `bg-ivory/90 backdrop-blur`, `border-b border-line/60`, height `h-14` (56px) + `pt-[env(safe-area-inset-top)]` wrapper if needed to keep in-flow height consistent. z-index 80 (unchanged).
- Left: existing `Logo` component (lotus + wordmark) linking to `/`. Keep its current responsive sizes; ensure `min-h-[44px]` tap target via padding on the link.
- Right: a **text trigger** (not boxed icon): label `Menu` in Inter 15px/espresso + custom two unequal strokes (pure CSS spans: 20px wide, 2px tall, second shorter/right-aligned) — do **not** use Lucide `Menu` icon; board shows unequal strokes. Whole control ≥44×44px, `aria-expanded`, `aria-controls` to panel id, `aria-label="Open menu"`/`"Close menu"`.
- `md:hidden`. Owns the open/close state (single source of truth — pass `open`/`onOpenChange` to `MobileMenuPanel`).

### 2. `src/components/mobile/MobileMenuPanel.jsx` (new) — compact under-bar panel
Replaces the drawer body of `MobileNavigation` for `<768px`. **Decision: keep `MobileNavigation.jsx` file as the portal/animation host** but swap its aside to this panel, OR rebuild inside it — implementer picks the smaller diff; do not run two menu components.

- Panel: `absolute inset-x-0 top-full`, `bg-ivory`, `border-b border-line`, subtle `shadow-[0_18px_40px_rgba(66,37,28,0.10)]`, max height `calc(100dvh - 56px)` with internal scroll if needed. Trigger flips to `Close` + thin `X` (keep wordmark visible — the header stays put; only the trigger changes).
- Links (only these, in this order):
  - `Services` → `/services`, `Academy` → `/courses` — large: `font-display text-[28px] font-semibold text-espresso`, row ≥56px, chevron (`ChevronRight`, single-stroke `strokeWidth={1.5}`) right, gold active underline when route matches (`/services*` / `/courses*` prefixes, mirroring current Navbar logic).
  - Small row: `About`, `Gallery`, `Contact` — `text-[15px] font-medium`, hairline top border, active state gold text/underline.
  - **Remove** Home link, Book Now button, WhatsApp button from the panel (Home = logo; booking lives on context pages). Note: this differs from the earlier Two-Journey spec's six-link drawer — the new boards supersede it.
- Behaviour (all required): close on link tap, route change, Escape, backdrop tap (fixed `bg-espresso/40` behind panel, `z` below header so header stays interactive — or above page but below header; header must remain visible/clickable to close), body scroll lock while open, **focus return to trigger on close**, initial focus to first link or panel, `role="dialog"`/`aria-modal="false"` semantics appropriate for a non-modal panel + `aria-label="Site menu"`. Animate 180–220ms fade+translateY(-4px→0); respect reduced motion (global CSS already zeroes durations).
- Portal to `document.body` as today to avoid sticky clipping.

### 3. `Navbar.jsx` mobile suppression (minimal edit)
- Add `max-md:hidden` to the `<header>` on **all** routes (today it's only on `/`). Keep all desktop markup untouched. This removes the duplicate logo/Book row on interior mobile pages.
- `PageLayout.jsx`: render `<MobileHeader/>` on all routes (it self-hides ≥768px); delete `MobileHomeHeader` import; delete `BottomNav` render entirely (and delete `BottomNav.jsx` file or leave unreferenced — prefer delete to avoid dead code; `MobileNavigation` import inside it goes with it). Keep footer logic: `max-md:hidden` only when `pathname === '/'`. Main padding: drop the `pb-[62px]` default; pages that get a sticky action add their own bottom spacer (see §5).

### 4. Shared mobile primitives (new, `src/components/mobile/`)
- `MobileBackLink.jsx` — `← All Services` / `← All Courses` text link, `min-h-[44px]`, `ArrowLeft` (or plain `←` glyph — prefer Lucide `ArrowLeft`, 18px), deterministic `to` prop (never `history.back()`). Already exists inline in detail pages (`sm:hidden` variants) — extract and reuse so pages go single-source.
- `MobileStickyAction.jsx` — fixed bottom bar `<768px` only: `inset-x-0 bottom-0 z-[70]`, espresso (`bg-espresso`) full-width button, `padding-bottom: env(safe-area-inset-bottom)`, top border/shadow, ≥52px tall, single primary action passed as children/`onClick`. **Hidden on keyboard-open form screens** is handled by not rendering it on Contact/Courses-enquiry sections (see per-page rules). Expose `className` so callers can add `md:hidden` (bar component itself includes `md:hidden`).
- `MobileSectionHeading` — NOT needed; reuse existing `SectionHeading` + `.eyebrow`. Skip.
- Chevron token: `ChevronRight` size 20, `strokeWidth={1.5}`, `text-espresso/60`. Plus/minus for accordions: `Plus`/`Minus` Lucide at 18px — requires a mobile variant of `Accordion` (see §6) since desktop uses `ChevronDown` rotate.

### 5. Global mobile adjustments (`src/styles/index.css`, mobile-scoped only)
- `.shell`: change base padding 16px→20px below sm for the board's 20px gutters: replace `px-4 min-[360px]:px-5 sm:px-8` with `px-5 sm:px-8` (verify 320px: 20px×2 + 280px content OK; headings `text-[clamp(...)]` already shrink). **Check desktop impact**: ≥768px uses `sm:px-8 lg:px-12` — unchanged.
- No other global changes. Reduced-motion block already covers transitions.

---

## Per-route implementation (mobile blocks inserted as `md:hidden`, desktop wrapped `hidden md:block` where layout differs structurally; in-place responsive classes where only spacing/typography differs)

Pattern per page (mirrors existing homepage isolation):
- If structure differs → `<div className="md:hidden">…mobile…</div>` + wrap existing JSX in `<div className="hidden md:block">…existing…</div>`. Duplicate-ID risk: existing pages use `id` anchors (`#admission-enquiry`, `#courses-list`, heading ids) — mobile blocks must **not** re-use the same `id`s; give mobile headings `aria-labelledby` pointing at mobile-only ids or use `aria-label` on sections instead. Check each page below.
- If only typography/spacing → responsive class edits in place (lower risk, preferred for About/Contact/Gallery-detail).

### `/` — Home (`src/pages/mobile/MobileHomePage.jsx` rewrite + `HomePage.jsx` untouched wrapper)
Board 1 left: one wide bridal portrait (arch top, `heroBride`, `objectPosition center 22%`, aspect ≈ 4/5→ but full-width bleed under header with small side inset), heading `Beauty at Mangalam.` (Playfair ~40px, left-aligned, overlapping/below image per board — implement as text block directly under image, no text-on-photo), context line `Makeup Academy & Bridal Studio` (small, muted — this is new copy from board; acceptable as it's a label, not a claim), then two **full-width text rows** (not cards):
- `Book Makeup` (espresso text row, hairline borders, chevron) → `/services` — wait: board shows solid espresso button + outline button. Brief text says "two full-width text rows… one short context line and a chevron." Follow the **written brief** over the painted button look: rows with context lines:
  - Row 1: "Book Makeup" + context "Bridal, engagement, haldi & more" → `/services`
  - Row 2: "Explore Courses" + context "Professional training & certification pathways" → `/courses` (use verified copy only — "Hands-on training from fundamentals to bridal specialization" matches `courses.js` descriptions; avoid "certification" claim wording unless data supports — courses data has no certification field, so use "Professional courses in makeup, bridal & hairstyling" from ContactPage).
- Delete current welcome section + gold/cream journey cards (superseded). No footer/BottomNav already correct. Keep `Reveal` animations subtle (with `prefers-reduced-motion` global override).

### `/services` (`ServicesPage.jsx`)
- Mobile heading `Makeup Services` (board) + intro: reuse existing intro copy shortened on mobile ("Bridal and occasion makeup…" from board ≈ existing `description` in Seo; use page's existing paragraph text, don't invent). Keep eyebrow `Our Services` (mobile) — board omits eyebrow; brief says "Page heading, one short intro" — keep eyebrow off on mobile for fidelity.
- **Text tabs** `Wedding | Other Services` (underline style, gold active indicator, ≥44px) replacing pill `Tabs` on mobile only. Keep `category` search param semantics + `replace: true` switching. Implement mobile tabs as buttons with `role="tab"`/`aria-selected` (mirror existing Tabs a11y) inside the `md:hidden` block; desktop keeps `Tabs` component.
- **Compact thumbnail rows** for the active category: 88×88px (board ≈ 96px) rounded thumbnail left (`service.image`, `imagePosition` per service), title (Playfair 20px, 2 lines max) + chevron right, hairline dividers, whole row = `Link` to `/services/:slug?category=…`. Applies to **both** categories (wedding 6 rows, other 7 rows — other currently icon-circles on desktop; mobile uses their images per brief "compact thumbnail rows for every service"). 
- Sticky action: `Check Availability` (espresso bar) → `openBooking({ category })` (external redirect today). Reserve `pb` spacer = bar height + safe-area on the section.
- Below rows keep (scroll): booking process (3 steps — mobile: stacked compact), FAQs `Accordion`, contact actions (WhatsApp button — note: `whatsappNumber` empty → `buildWhatsAppLink` returns redirect URL? **Verify**: `sendEnquiry`/`WhatsAppButton` currently route through `bookingUrl` redirect per `whatsapp.js` — implementer must confirm WhatsAppButton still renders correctly with empty number and must not invent a number; hide if it renders a dead link), final gold CTA section (keep, mobile padding `py-12`).
- Remove mobile hero buttons row (Book a Consultation + WhatsApp) from the top on mobile — replaced by sticky bar + lower CTAs. Desktop keeps both.

### `/services/:slug` (`ServiceDetailsPage.jsx`)
- Mobile: `MobileBackLink` "All Services" → `/services?category={service.category}` (deterministic, works from direct/shared links). Title `font-display text-[34px]`. Eyebrow category label kept small under title or above (board: "BRIDAL STUDIO & MAKEUP SERVICES" style — use existing `categoryLabel`, don't invent). Wide photo (`aspect-[4/3]` mobile, `service.image`, eager/`fetchPriority=high` — keep). Summary = `service.description` (15px). `What's Included` = existing check-list (keep `Check` gold-soft circles — board shows plain text; brief says summary + What's Included follows photo; keep check affordance, it's existing and clear). Recent looks: `service.gallery` 2-col grid mobile (1-col if single). Related services: compact thumbnail rows (reuse ServicesPage mobile row component — extract `MobileServiceRow` in `components/mobile/` and use in both places).
- Sticky action: `Check Availability` → `openBooking({ category: service.category, serviceSlug: service.slug })` (preset preserved; external redirect today). Desktop keeps existing inline buttons + breadcrumb exactly.
- Mobile hides the `Breadcrumb` (already `hidden sm:block` on desktop-sm; on mobile show back-link only — ensure no duplicate visible back affordances at 768px boundary).

### `/courses` (`CoursesPage.jsx`)
- Mobile heading `Makeup Academy` + intro (existing hero paragraph). Wide image: `eyeDetail` (course-board shows eye-makeup application — `eyeDetail` is the existing course hero image; keep `center 28%`, aspect 16/10-ish mobile).
- **Three text rows** (locked decision): title (Playfair 19–20px) + chevron, hairline dividers, → `/courses/:slug`. No duration/format meta (data empty anyway).
- Scroll content kept below: learning areas (mobile: single column, compact), academy experience image block (mobile: full-bleed image + text below, simplify overlay card to stacked text to avoid text-over-photo illegibility at 320px), admission steps, enquiry form section (`#admission-enquiry` — mobile block must not duplicate the desktop `id`; use mobile id `admission-enquiry-mobile` and point mobile sticky/button hrefs at it, OR restructure so only one instance renders per breakpoint — preferred: render form section once, responsive classes only, keeping single `id`. **Recommend single render with responsive padding** to avoid id duplication and double form instances), course FAQs.
- Sticky action: `Enquire for Admission` → anchor scroll to `#admission-enquiry` (smooth, `scroll-mt` offset for 56px header — existing `scroll-mt-24` ok). NOT a booking-modal opener.

### `/courses/:slug` (`CourseDetailsPage.jsx`)
- Mobile: back link `All Courses` → `/courses`. Title, summary (`overview`), **curriculum immediately after summary** (move above outcomes on mobile — reorder via separate mobile block; desktop order unchanged). Curriculum = mobile accordion variant (see §6) with first module open by default (matches board: first expanded, rest collapsed). Meta grid: hidden (empty data) — keep `.filter` logic. Outcomes: compact check rows. Enquiry section: same single-render responsive approach, `presetCourseSlug={course.slug}` already preselects and starts at step 2. Related courses: text rows (same `MobileCourseRow` as courses list).
- Sticky action: `Enquire for Admission` → `#course-enquiry` anchor (account for header offset). No sticky bar while keyboard open near form — bar is page-bottom fixed; when user scrolls to form it may overlap inputs on short screens: mitigate by hiding bar when enquiry section is ≥50% in viewport (IntersectionObserver in `MobileStickyAction` consumer) OR simply accept fixed bar + add `scroll-pb` to page. **Plan choice: hide sticky bar once `#course-enquiry` intersecting** (small `useEffect` in CourseDetailsPage mobile block) — implementer to wire via `hidden` prop/class toggle.

### `/gallery` (`GalleryPage.jsx` — responsive in place, no structural split)
- Heading stays (`Beauty in Every Detail` + eyebrow on desktop; board shows `Gallery / OUR WORK` — brief says "Page title and compact category filters" and "Keep existing filter labels" → keep existing heading copy on mobile, just tighten size/spacing: `pt-8`, heading clamp already responsive).
- Filters: restyle to underline tabs on mobile (board: `All Bridal Events Hair` underline) — keep real `galleryFilters` labels, `aria-pressed`, horizontal scroll avoided: allow wrap (7 labels won't fit one row at 320px) → `flex flex-wrap` on mobile, gold underline active, `min-h-[44px]`. Desktop keeps pill buttons (`md:` classes).
- Grid: **2 columns at all mobile widths** (change `grid-cols-1 min-[400px]:grid-cols-2` → `grid-cols-2` mobile, keep `md:grid-cols-3 xl:grid-cols-4`), gap 12px mobile. Captions: currently always-visible gradient on touch — keep (board shows clean photos; brief: captions are visual examples, keep existing behaviour). Aspect `[4/5]` keep.
- Lightbox: restyle container to solid espresso (`bg-espresso` ≈ board dark; current `bg-espresso/95` close enough — set to `bg-espresso` mobile), caption below image readable (keep figcaption), prev/next/close ≥48px (already 48px), swipe + keyboard already implemented — no logic changes. Ensure lightbox `z-[100]` above sticky header (80) fine.
- Load-more + empty state unchanged.

### `/about` (`AboutPage.jsx` — responsive tightening only)
- Mobile: heading/intro first (existing copy), then **one** wide studio photo early (`sunburstMirror` hero moves after intro on mobile — currently grid puts text left/photo right stacked with photo second on mobile already? Grid is single-column on mobile: text block then photo — matches board order (intro → photo → approach). Good; just reduce `pt-14`→`pt-8`, heading size via existing clamp.
- Approach/philosophy: single column, `text-[15px]`. Values: 1-col on mobile (currently `sm:grid-cols-2` — at 320–639 single already; keep). Studio images: keep 3, 1-col mobile (`aspect-[4/3]`).
- Add understated text links to `/services` and `/courses` at intro end on mobile (board/brief requirement; plain underlined text links ≥44px hit area via padding) — new links, desktop unchanged (render mobile-only span or place inside intro with `md:hidden`).
- `ConversionCTA` at bottom: currently gold section visible on all sizes — on mobile it duplicates services CTA pattern; keep (brief: preserve existing content) but ensure padding compact (`py-12` mobile). No sticky bar on About.

### `/contact` (`ContactPage.jsx` — responsive tightening only)
- Mobile order per brief: heading → intro → **enquiry form immediately**, then configured details. Currently mobile order is: two journey buttons, studio details card, WhatsApp, **then** form (`lg:col-span-7` second on mobile due to grid order). Reorder on mobile only: use `flex flex-col` with `order-` classes — form `order-first` below `md`? But brief also says show studio details/WhatsApp links. Plan: mobile block = heading, intro, form, then details card, then WhatsApp (if rendered). Journey buttons (Book a Service / Join Academy) — keep below form on mobile or drop on mobile? Brief for Contact doesn't mention them; they duplicate Home rows. **Drop the two journey cards on mobile** (keep desktop), keep details + WhatsApp below form. Implement via `hidden md:block` on the button group + details group stays, form `order` classes. Simpler: two-column grid → on mobile use `flex flex-col` wrapper with form div `order-1 md:order-none`. Implementer verifies 320px order in screenshot.
- Form: keep `EnquiryForm mode="contact"` exactly (fields: name*, mobile optional, email optional, message*; validation/schemas untouched). Board shows email required — brief explicitly: "Treat mockup labels as visual examples where they differ" + "Preserve field requirements" → **do not change required-ness**. Labels already visible via `FormField`. Submit button full-width mobile ok.
- No sticky bar on Contact (form screen rule). Footer shows (interior page).

### `*` — NotFound (`NotFoundPage.jsx`)
- Mobile: keep big 404 but reduce (`text-[56px]` mobile), heading 26px, single primary `Back to Home` full-width (board/brief: short message + clear Home link). Secondary "Explore Services" button hidden on mobile (menu/other routes cover it) or kept stacked — brief says "a clear link to Home" singular → mobile shows Home only. Shared mobile header applies automatically via PageLayout shell. Desktop unchanged.

---

## 6. Accordion mobile variant (`src/components/ui/Accordion.jsx`)
- Add `variant` prop (`'default' | 'mobile'`) or a `mobile` boolean. Default (desktop) untouched: `ChevronDown` rotate, `min-h-[56px]`, divide-y border-y.
- Mobile variant: bordered rounded rows (`border border-line rounded-2xl bg-cream`, gap 12px), title left (Playfair 17px), `Plus`/`Minus` icon right (18px, espresso), open row gets `bg-beige/60` header tint, content 15px body, same `aria-expanded`/`aria-controls`/button semantics, first item open by default (existing `defaultOpenIndex=0` already). Curriculum + FAQ on mobile use variant; desktop unchanged. Animation via existing grid-rows technique (180ms).

## 7. Sticky action rules (global)
- One per page max, only on: `/services` (Check Availability), `/services/:slug` (Check Availability), `/courses` (Enquire for Admission), `/courses/:slug` (Enquire for Admission, self-hides near form). None on `/`, `/about`, `/gallery`, `/contact`, `*`.
- Bar height 56px + `env(safe-area-inset-bottom)`; page content gets matching bottom padding (`pb-[calc(56px+env(safe-area-inset-bottom))]` on mobile wrapper, `md:pb-0`).
- z-index 70 (below header 80, below menu backdrop/panel, below lightbox 100, below modal 90). Bar must not cover footer top on short pages — spacer handles it.
- Button label exactly: services `Check Availability`; courses `Enquire for Admission`. Style: espresso bg, cream text, Playfair 17px semibold, full-bleed (no side margins) per boards. Keyboard: on form sections (course enquiry) bar hides via IntersectionObserver as noted.

## 8. Image crops (per-photo `objectPosition`, reuse existing values where present)
| Usage | Image | Crop |
|---|---|---|
| Home hero | `heroBride` | `center 22%` (existing), arch-top via `rounded-t-[999px]`? Board portrait is arch-shaped top — use `rounded-t-full` + bottom square like desktop hero. Verify face at 320px width. |
| Services rows (thumb 88px) | each `service.image` | service's existing `imagePosition` |
| Service detail hero | `service.image` | existing `imagePosition`, `aspect-[4/3]` mobile |
| Courses hero + detail | `eyeDetail` / `course.image` | existing positions (`center 28%`/`center 30%`) |
| Gallery grid | each `galleryImages[].src` | `object-cover` default centre (existing) |
| About hero | `sunburstMirror` | `center 30%` (existing) |
All `loading="lazy"` below fold (existing), home/detail LCP `fetchPriority="high"` (existing). No new image files, no `srcset` work (none exists today).

## 9. Files to create
- `src/components/mobile/MobileHeader.jsx`
- `src/components/mobile/MobileMenuPanel.jsx` (or restyle inside `MobileNavigation.jsx` and delete `BottomNav.jsx` — implementer chooses smaller diff, must not leave two menu systems)
- `src/components/mobile/MobileStickyAction.jsx`
- `src/components/mobile/MobileBackLink.jsx`
- `src/components/mobile/MobileServiceRow.jsx` (shared by ServicesPage + ServiceDetails related)
- `src/components/mobile/MobileCourseRow.jsx` (shared by CoursesPage + CourseDetails related)
- Rewrite: `src/pages/mobile/MobileHomePage.jsx` (new home composition); delete `src/pages/mobile/MobileHomeHeader.jsx`.

## 10. Files to modify
- `src/components/layout/PageLayout.jsx` — render `MobileHeader` all routes; remove `BottomNav`; main padding logic.
- `src/components/layout/Navbar.jsx` — `max-md:hidden` header on all routes (one-line class addition; remove now-dead `isMobileHome` logo-span conditional carefully — logo wrapper span can stay harmless, but clean it).
- `src/components/layout/MobileNavigation.jsx` — only if chosen as panel host (trigger removal/restyle); else delete with BottomNav and ensure no imports remain (`grep -rn MobileNavigation src` clean).
- `src/components/ui/Accordion.jsx` — add mobile variant.
- `src/pages/ServicesPage.jsx`, `ServiceDetailsPage.jsx`, `CoursesPage.jsx`, `CourseDetailsPage.jsx` — mobile blocks + sticky bars.
- `src/pages/GalleryPage.jsx`, `AboutPage.jsx`, `ContactPage.jsx`, `NotFoundPage.jsx` — responsive class edits (+ Contact mobile reorder/button suppression, About mobile text links).
- `src/pages/HomePage.jsx` — **no change** (wrapper already `MobileHomePage` + `hidden md:contents`; `ConversionCTA className="hidden md:block"` already correct).
- `src/styles/index.css` — `.shell` gutter tweak (mobile only).
- **Do not touch**: `src/data/*`, `src/utils/*` (validation/whatsapp), `BookingForm/BookingModal/Modal/EnquiryForm` logic or styling, `App.jsx` routes, `tailwind.config.js`, `vite.config.js`, deployment workflow.

## 11. Risks / edge cases to handle during implementation
- **Duplicate IDs** if mobile+desktop blocks both render (hidden via CSS still duplicates in DOM — a11y/anchor bugs). Rule: any `id` (`#admission-enquiry`, `#course-enquiry`, heading ids referenced by `aria-labelledby`) exists in exactly one rendered copy **per route** — prefer single-render responsive sections for form blocks; for split blocks use distinct mobile ids (`-m` suffix) and update mobile hrefs/labelledby accordingly. Verify with `grep` per page before finishing.
- **Hidden-but-focusable**: `hidden md:contents`/`md:hidden` blocks remove from tab order when `display:none` (Tailwind `hidden` = `display:none`, safe). Never use `invisible`/`sr-only` for whole blocks.
- **Menu vs Navbar double-header**: after change, exactly one header visible per breakpoint. Verify at 767px and 768px (resize) — no flash of both, no gap.
- **Sticky bar covering footer/content**: spacer + safe-area; test last footer link reachable at 320×568 (small height).
- **Keyboard over sticky bar (course enquiry)**: IntersectionObserver hide; also bar is `position:fixed` — iOS Safari may overlay keyboard; hiding near form solves it.
- **320px overflow**: long service/course titles in rows (`Professional Makeup Artist Course` wraps 3 lines in existing cards) — rows use `min-w-0 flex-1` + `leading-snug`; test 320px for horizontal scroll (`overflow-x: clip` on body already helps but fix root cause).
- **Tabs semantics**: mobile text tabs keep `role=tablist/tab`, `aria-selected`, keyboard arrows optional (buttons tabbable is acceptable, matches existing Tabs which has no arrow-key handling).
- **GitHub Pages base**: irrelevant to this pass; don't break `basename` handling — no routing changes.

## 12. Acceptance checks (implementer must run + screenshot)
Widths: **320, 375, 390, 430** (+ 767 boundary) mobile; **768, 1440** desktop regression.
Per route verify against boards:
- `/`: arch bridal photo, `Beauty at Mangalam.`, two rows w/ context+chevron, **no footer, no BottomNav, no secondary nav, fits without scrolling on 375×667** (allow scroll on 320×568 if needed — heading may wrap; must still show both rows reachable).
- Header everywhere <768: logo→Home, Menu trigger (text+strokes), panel opens under bar, Close/X, Services/Academy large, About/Gallery/Contact row, active states, Escape/backdrop/route-change close, focus returns to trigger, background scroll locked.
- `/services`: both tabs switch rows (URL `?category=` updates, replace-style), all 6+7 rows link correctly, sticky Check Availability opens bookingUrl new tab, process/FAQs below.
- `/services/:slug`: back link lands on correct category tab, included list, gallery, related rows, sticky preset (new tab today).
- `/courses`: 3 text rows link correctly, sticky Enquire scrolls to form, form present below with steps.
- `/courses/:slug`: curriculum near top, first module open, plus/minus toggles, outcomes, sticky Enquire scrolls to preselected form (course preset shown), bar hides near form.
- `/gallery`: filters (real 7 labels) wrap, 2-col grid, count text, load-more, lightbox open/close/prev/next/swipe/Escape + caption.
- `/about`: intro→photo→approach order, mobile text links work, footer compact.
- `/contact`: form first on mobile, validation errors inline (submit empty → name/message errors), details/WhatsApp below (only configured items — currently phone/email/address/whatsapp **empty in `business.js`**, so details card + WhatsApp button correctly absent/hidden; do not fabricate), footer visible.
- `*`: short message + Home link mobile; desktop 404 unchanged.
- Desktop 768 + 1440 screenshots diffed against pre-change (hero, dual intent cards, Navbar dropdown, cards grids, footer) — must be identical.
- `npm run lint` clean; `npm run build` succeeds (`dist/index.html` + `dist/404.html` emitted).
- No horizontal scroll at 320px on any route; all tap targets ≥44px (spot-check tabs, rows, back links, sticky bar, filter chips).

## 13. Out of scope
- Clearing `business.bookingUrl` / restyling booking modal to bottom sheet (deferred until owner enables in-site form).
- Filling real phone/email/address/hours (owner data entry in `business.js`).
- Any desktop redesign, new routes, new data/copy beyond the two Home row context lines and About mobile links noted above.
- Deployment changes (workflow already pushed; this pass only edits source).

## 14. Implementation order for the executing agent
1. Shared shell: `MobileHeader` + panel behaviour + `PageLayout`/`Navbar` wiring + delete `BottomNav`/`MobileHomeHeader` references. Screenshot header+menu at 375px on `/` and `/services`.
2. Primitives: `MobileStickyAction`, `MobileBackLink`, `MobileServiceRow`, `MobileCourseRow`, Accordion mobile variant.
3. Home rewrite (`MobileHomePage`) — screenshot 320/375/430.
4. Services list + detail. Courses list + detail (incl. sticky hide-near-form).
5. Gallery, About, Contact, NotFound responsive passes.
6. `.shell` gutter tweak last (affects everything — re-screenshot).
7. Full acceptance sweep §12 + lint/build. Report screenshots per route/width.
