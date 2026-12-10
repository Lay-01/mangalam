# Mangalam — UI / Design Plan

**Brand:** Mangalam — Makeup Academy & Studio · **Stack context:** React JSX (see project plan)
**Status:** Planning only — design specification for the implementation phase. No code written yet.
**Reference spirit:** Apple / Airbnb / Stripe restraint + luxury Indian beauty editorial. Warm, sophisticated, minimal — never a generic salon template or dashboard.

## 1. Colour System (locked)

| Token | Hex | Usage |
|---|---|---|
| Primary (champagne gold) | `#EBC692` | Primary buttons, active nav/tab/filter, small highlights, final conversion band |
| Primary hover | `#DFB477` | Button hover only |
| Main background (warm ivory) | `#FAF6F1` | Page background |
| Surface (soft cream) | `#FFFCF8` | Cards/elevated sections |
| Secondary surface (warm beige) | `#F5E9DB` | Subtle section bands, hero arch backdrop |
| Primary text (espresso) | `#42251C` | Headings; text **on gold buttons** (dark-on-gold contrast) |
| Body text | `#514A45` | Paragraphs |
| Muted text | `#75665C` | Captions, secondary info |
| Border | `#E8D9CA` | Dividers, card/input borders |
| White | `#FFFFFF` | Supporting surfaces only |

Rules: gold ≈ 10% of any view, never gold text on ivory for body copy, no bright yellow/orange, no excessive gradients, no pink-heavy beauty palette, no black backgrounds, no glassmorphism, no heavy shadows. The supplied photos are strongly red/dark — the ivory UI must frame and calm them (consistent aspect-ratio crops, thin warm borders), not compete with them.

## 2. Typography

- Display/headings + wordmark: **Playfair Display** (editorial serif).
- Body, nav, buttons, forms: **Inter**.
- Fluid scale with `clamp()`; desktop targets: hero 64–76px, page H1 48–56px, section H2 36–44px, subhead 24–28px, card title 20–24px, body 16–18px, nav 14–16px, captions 12–14px. Example hero: `clamp(2.5rem, 2rem + 3vw, 4.5rem)`. Line-height ~1.15 headings / 1.6–1.7 body. No script/decorative fonts in body text; avoid tiny text on mobile.

## 3. Layout, Spacing, Shape

- 8-point spacing only (8/16/24/32/40/48/64/80/96/120px).
- Container max ~1280–1440px; horizontal padding 64–96px desktop, 32–48px tablet, 20–24px mobile.
- Section spacing 80–120px desktop, 48–64px mobile. Generous negative space; homepage must breathe across scroll, never compressed into one viewport.
- Radii: images 16–20px (hero may use arch-top `border-radius: 999px 999px 20px 20px` motif), buttons 12–16px, cards ≤20px. No oversized pill containers everywhere.

## 4. Icons & Imagery

- Lucide React only, stroke 1.5–1.75, used only where recognition improves (ArrowRight, GraduationCap, Sparkles, BookOpen, HeartHandshake, Phone, MessageCircle for WhatsApp affordance, ChevronDown, Menu/X, Instagram). No emojis, no random SVGs, no icon-per-card clutter.
- Lotus logo: one minimal inline SVG mark beside the serif wordmark + "MAKEUP ACADEMY & STUDIO" micro-subtitle.
- Photography: Indian bridal/editorial only; warm natural grade; fixed aspect ratios (hero 4:5, service/course cards 3:4 or 4:5, gallery 4:5) with per-image `object-position` so faces are never cropped out. Below-fold lazy; hero eager. Alt text describes the look (e.g. "Indian bride in red lehenga with gold jewellery and mehndi, eyes closed") — never "students training" for a bridal portrait.
- Image assignments and gaps: see project plan §7. Do not place two crops of the same shoot adjacent in a grid.

## 5. Navigation UI

- **Desktop (sticky):** ivory translucent→solid on scroll, subtle bottom border. Left: lotus + "Mangalam" + subtitle. Centre: Home · Services · Courses · About · Gallery (active = champagne pill/underline + espresso text, never colour alone). Right: phone icon/link (only if configured) + gold "Book Now →" button.
- **Services dropdown:** two labelled groups (Wedding Makeup: Bridal, Engagement, Haldi, Mehendi, Sangeet, Reception · Other: Party, Photoshoot, HD, Airbrush, Hairstyling, Saree Draping), soft-cream panel, grouped spacing, 200–300ms fade/slide, closes on outside click/Escape, full keyboard support.
- **Mobile:** logo + compact "Book Now" + hamburger (44px targets). Full-height drawer, large type rows, Services expandable, gold Book Now anchored at bottom. No crowded header, no horizontal overflow at 320px.

## 6. Page-by-Page UI Spec

### Home (`/`)
1. **Hero:** split editorial. Left — eyebrow "MAKEUP ACADEMY & BRIDAL STUDIO" (letterspaced, muted gold-brown), H1 "Makeup Expertise for Every Occasion", one-line support copy, gold "Book a Service →" + outlined "Explore Courses" (GraduationCap). Right — large bridal portrait in arch frame on Warm Beige. No stats/badges/floating cards.
2. **Highlights strip:** 4 items (Bridal & Event Makeup, Professional Training, Expert Guidance, Personalized Care) with outline icons and vertical hairline separators — not separate cards.
3. **Our Academy:** two columns; left rounded artist/look image (outcome crop until training photo supplied), right eyebrow "OUR ACADEMY", "Learn, Create, Build a Career", copy, "View Courses" text-link/button.
4. **Wedding services:** eyebrow "FOR YOUR SPECIAL DAY", "Beautiful Looks for Every Celebration", exactly 3 image-led previews (Bridal / Engagement / Wedding Function) with name + one line; single "Explore All Services".
5. **Featured courses:** "Turn Your Passion Into a Profession", max 3 large-image course cards, single "View All Courses".
6. **Portfolio preview:** "Beauty in Every Detail", curated 4–5 image editorial grid, "Explore Gallery".
7. **Testimonials:** "Stories from Our Community" — render 1–3 only if real entries exist; otherwise section absent.
8. **Conversion band:** full-width champagne-gold section, espresso H2 "Your Next Beautiful Chapter Starts Here", support line, espresso-outline + filled-espresso buttons: "Book a Consultation", "Explore Courses".

### Services (`/services`)
Spacious intro ("OUR SERVICES" / "Professional Makeup Services" / support line; optional faint brushstroke right, never over text). Two large tabs — "Wedding Functions" / "Other Makeup Services" — active tab solid `#EBC692` with espresso text, inactive soft-cream with border; switching swaps content and updates `?category=`. Wedding = image-led cards (photo, title, one line, small ArrowUpRight), max 3–4 per row. Other = refined icon/text list (different rhythm, no repeated heavy cards). Then: 3-step booking process (numbered or icon steps, minimal copy) → FAQ accordion (single-open, chevron rotate) → "Let's Create Your Perfect Look" CTA row (gold Book a Consultation + outlined WhatsApp).

### Service detail (`/services/:slug`)
Breadcrumb (Home / Services / <name>) → two-column editorial header (large image | title, intro, included checklist with Check icons) → look gallery strip → booking CTA panel (cream surface, gold button) → "You may also explore" related services (max 3 cards). Price/duration shown only if configured.

### Courses (`/courses` + `/:slug`)
Hero: eyebrow "MANGALAM ACADEMY", "Build a Career in Professional Makeup", training/look image right or below, gold "Enquire for Admission" + outlined "Explore Programs" (scrolls to course list). Three course cards: image, title, 1–2 line description, optional duration/format meta row, "View Course Details →". "More Than Just Makeup Training" — 6 items as a spacious icon list/grid with hairline dividers (not 6 heavy cards). Academy-experience image band. 3 admission steps. Enquiry form panel on Soft Cream with floating-simple labelled inputs. FAQ accordion.
Detail template: breadcrumb → title/overview/hero image → meta tiles only if verified (duration, format, eligibility, fees) → curriculum accordion modules → learning outcomes checklist → sticky/bottom enquiry CTA (mobile: full-width bar above safe-area, not covering content) → related courses.

### About (`/about`)
"ABOUT MANGALAM" / "Where Beauty Meets Passion" with arch-framed portrait right. Philosophy editorial block ("Celebrating Individual Beauty"). Four values (Personalized Artistry, Practical Education, Attention to Detail, Professional Care) as icon + title + one line. Team/founder cards only with real photos/names/bios. Studio imagery band. Dual CTA (Book a Consultation / Explore Courses).

### Gallery (`/gallery`)
Header ("OUR PORTFOLIO" / "Beauty in Every Detail"). Filter pills row — selected pill `#EBC692`, others bordered cream; horizontally scrollable on mobile without page overflow. Grid: 4 cols ≥1280px, 3 cols ~1024px, 2 cols tablet/mobile, 1 col <360px; images edge-to-edge with 16–24px gaps, no card chrome. Hover: subtle scale 1.03 + caption fade. Click → lightbox (dark warm overlay `#42251C` at 92% opacity is acceptable *inside the lightbox only*): prev/next chevrons, counter, close X, keyboard ←/→/Esc, touch swipe, focus trapped and returned. "Load More" reveals next batch; empty filter (e.g. Students' Work) shows a polite empty state.

### Contact (`/contact`)
Two columns: contact details list (Phone, WhatsApp button, Email, Studio address, Hours — each rendered only if configured, with Lucide icons) + form (name, mobile, email optional, message). Directions button links to Google Maps search URL built from configured address; no embedded map iframe in v1.

### Footer (global)
Warm Beige `#F5E9DB` band, 4 columns: Brand (logo + 2-line intro), Explore (Home/Services/Courses/About/Gallery), Services (Bridal Makeup, Wedding Functions, Professional Makeup, Academy Courses), Get in Touch (config-driven phone/email/address/Instagram/WhatsApp). Bottom hairline row: © year Mangalam · Privacy/Terms only when legal copy exists. No giant decorative logo, no link farm.

### Booking modal (global)
Centred Soft-Cream panel (max-w ~560px, radius 20px), espresso heading "Book Your Makeup", dependent Category→Service selects, date input (`min` = today), helper text under fields, gold submit "Send Enquiry on WhatsApp", ghost cancel. Mobile: bottom-sheet style, full-width fields, 16px input text (prevents iOS zoom). Focus first field on open; Escape/backdrop closes; focus returns to trigger.

## 7. Component Visual States

- **Button:** primary (gold `#EBC692`, espresso text, hover `#DFB477` + 1px lift, active press, focus-visible 2px espresso outline offset 2px, disabled 50% + not-allowed), secondary (transparent, 1px `#42251C` border, hover beige fill), text-link (espresso underline offset animated). Min height 48px desktop / 44px mobile; padding 14×28px; transition 150–200ms.
- **Inputs:** cream fill, border `#E8D9CA`, focus border gold-dark + ring, error = border `#B3261E` **plus** red helper text and `aria-invalid` (never colour alone), labels always visible above fields (no placeholder-only labels).
- **Cards:** image top (radius 16–20px), title Playfair 20–24px, one-line Inter muted copy, single arrow affordance; hover: image scale 1.03, arrow nudges right. No badges/ratings/pill spam.
- **Accordion:** hairline-separated rows, Playfair question 18–20px, chevron rotate 180°, height animation 250ms, one open at a time per group.
- **Tabs/filters:** pill group on beige track; active gold/espresso; `aria-selected`/`aria-pressed` + visible focus ring.

## 8. Motion Spec

Allowed only: fade/slide-up section reveals (opacity + `translateY(12px)`, 300–500ms, once, `whileInView`), image hover scale, dropdown/modal/lightbox/accordion transitions, button hovers. Forbidden: parallax, bouncing, infinite animations, animated gradients, custom cursors, scroll hijacking. Wrap app in `MotionConfig reducedMotion="user"` and CSS `@media (prefers-reduced-motion)` kill-switches. Transform/opacity only.

## 9. Responsive Behaviour Summary

- ≤1024px: hero stacks (text then arch image, image max-height constrained), grids 3→2 cols, nav drawer replaces centre links.
- ≤640px: single-column cards, highlights strip becomes 2×2 or stacked list, filter pills scroll horizontally, section padding 48–64px, headings via clamp floor (never below body readability), CTA buttons full-width in hero/conversion.
- Test widths: 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920. No horizontal scrollbars anywhere; images use `object-fit: cover` with tuned positions.

## 10. Accessibility UI Requirements (WCAG 2.2 AA target)

Semantic landmarks (`header/nav/main/footer`), one H1 per page, logical heading order, skip-to-content link (gold pill appears on focus), descriptive alt text, visible focus rings on every interactive element, labelled inputs with `aria-describedby` errors announced politely (`role="alert"` summary on submit), keyboard-operable tabs/accordion/dropdown/lightbox, modal focus trap, touch targets ≥44×44px, contrast: espresso-on-gold and body-on-ivory must pass AA; muted `#75665C` used only for large/secondary text where it passes.

## 11. Copy Tone

Warm, confident, editorial, Indian-context (lehenga, mehndi, mangalsutra-safe phrasing avoided; no invented claims). Approved headings/copy are fixed in the spec (hero, section titles, CTA labels in §6 above) — implementers must use them verbatim where specified and keep any filler copy minimal, generic-but-true, and flagged in `data/` files for owner replacement. Zero fabricated testimonials, ratings, statistics, certifications, prices, or timelines.

## 12. Explicit UI Anti-Patterns (reject in review)

Dashboard/SaaS look · card-filling every section · repeated identical grids · pill/badge spam · stats counters · hero clutter · pink gradients & glassmorphism · heavy shadows · gold everywhere · stock-photo feel · emoji · multiple competing CTA buttons in one section · services/courses facts without verified data.
