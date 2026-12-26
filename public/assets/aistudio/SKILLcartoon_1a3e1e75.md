---
name: local-trade-neobrutalist-compact
description: >
  Design system, responsive layout blueprint, WebP cartoon asset pipeline,
  streamlined estimator flow, Leaflet green-zone coverage map, and mobile-compact
  UX patterns for high-converting local tradesperson & mobile service websites
  (mobile mechanic, plumber, roofer, electrician, HVAC, locksmith, landscaper)
  in a bold neo-brutalist cartoon style.
---

# Local Trade Neo-Brutalist Website Style Guide

Use this guide whenever building a website for a local trade or mobile service business. Follow every color token, font pairing, utility class, section order, mobile density rule, interactive flow, and WebP asset guideline below so every generated site shares this exact look, feel, and conversion flow.

---

## 1. Visual Design System

### A. Color Tokens (Tailwind v4 `@theme` in `src/index.css`)
Keep the neutral canvas, ink, charcoal, and CTA yellow **fixed** across trades. Swap **only** the two primary brand tokens (`--color-brand-primary` and `--color-brand-dark`):

```css
@import "tailwindcss";

@theme {
  /* Swappable brand primary (pick ONE saturated trade color) */
  /* Mobile Mechanic: #d33a18 / #a62a10 | Plumbing: #0096ff / #0070cc | Roofing: #d94826 / #b53517 | Electric: #df201a / #b01813 | Lawn: #15803d / #14532d */
  --color-brand-primary: #d33a18;
  --color-brand-dark: #a62a10;

  /* Fixed core neo-brutalist palette */
  --color-accent-yellow: #ffd400;
  --color-accent-yellow-hover: #f2c600;
  --color-canvas-cream: #faf5ea;
  --color-canvas-cream-soft: #f3ecdc;
  --color-ink: #141414;
  --color-charcoal: #1c1c1c;

  /* Font families */
  --font-display: "Archivo Black", system-ui, sans-serif;
  --font-sans: "DM Sans", system-ui, sans-serif;
}
```

**Contrast rules:**
- Use `brand-primary` for hero, estimator, warranty banner, booking card, and pre-footer CTA backgrounds.
- Always pair `#ffd400` yellow surfaces with `#141414` ink text.
- Use `brand-dark` for colored text links/prices sitting on white cards.

### B. Typography (2-Font Pairing)
Load via Google Fonts in `index.html`:
- **Display / Headings / Prices / Wordmark:** `Archivo Black` (`400`)
- **Body / UI / Buttons / Inputs / Labels:** `DM Sans` (`400`–`800`)
- Apply `tabular-nums` on every price, estimate range, ZIP code, phone number, ETA, star rating, review count, and reference ID.

### C. Core Neo-Brutalist Utilities (`src/index.css`)

```css
@layer base {
  html {
    font-family: var(--font-sans);
    background-color: var(--color-canvas-cream);
    color: var(--color-ink);
  }

  h1,
  h2,
  h3,
  .font-display {
    font-family: var(--font-display);
  }
}

.nb-card {
  border: 3px solid var(--color-ink);
  box-shadow: 5px 5px 0px var(--color-ink);
}

.nb-card-lg {
  border: 3px solid var(--color-ink);
  box-shadow: 7px 7px 0px var(--color-ink);
}

.nb-btn {
  border: 2.5px solid var(--color-ink);
  box-shadow: 3px 3px 0px var(--color-ink);
  transition: transform 140ms cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 140ms cubic-bezier(0.16, 1, 0.3, 1),
    background-color 140ms ease;
}

.nb-btn:hover {
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0px var(--color-ink);
}

.nb-btn:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0px var(--color-ink);
}

.nb-btn:focus-visible {
  outline: 3px solid var(--color-ink);
  outline-offset: 2px;
}

.nb-badge-shadow {
  border: 2.5px solid var(--color-ink);
  box-shadow: 3px 3px 0px var(--color-ink);
}

/* White comic headline with thick ink outline (Hero, Warranty, Pre-footer) */
.hero-headline {
  color: #ffffff;
  paint-order: stroke fill;
  -webkit-text-stroke: 6px #141414;
  letter-spacing: 0.01em;
  text-shadow: 3px 3px 0 #141414;
}

@media (max-width: 639px) {
  .hero-headline {
    -webkit-text-stroke: 4.5px #141414;
    text-shadow: 2px 2px 0 #141414;
  }
}

/* Yellow comic heading inside brand-colored cards (Estimator & Booking) */
.yellow-comic-heading {
  color: #ffd400;
  paint-order: stroke fill;
  -webkit-text-stroke: 5px #141414;
  letter-spacing: 0.01em;
  text-shadow: 3px 3px 0 #141414;
}

/* Smooth yellow ticker marquee */
@keyframes marquee-scroll {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 26s linear infinite;
}

.marquee-wrapper:hover .marquee-track {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
  html { scroll-behavior: auto; }
}
```

### D. Border Radius Scale
- Outer major panels / estimator / booking / map card / comparison table: `rounded-3xl`
- Navbar / hero action cards / compact service cards / mobile review cards / FAQ items: `rounded-2xl`
- Buttons / inputs / service selectors / number badges: `rounded-xl`
- Quick tags / star rating bar pills / table check badges: `rounded-lg`
- Area display pills / pre-footer CTA pill: `rounded-full`

---

## 2. Exact Section Blueprint & Interaction Order

Build every section in this exact sequence:

### 1. Floating Top Navbar (`relative z-30` inside hero top padding)
- White `nb-card rounded-2xl` bar (`h-16 sm:h-[72px]`).
- Strictly 3 zones:
  1. Left: Circular `brand-primary` badge with transparent mascot icon + 1-word display wordmark (`whitespace-nowrap`).
  2. Center (`hidden md:flex`): 4 single-line links (`Services`, `Estimate`, `Reviews`, `FAQ`).
  3. Right: Single yellow `Quote` button (`nb-btn`) + mobile menu toggle (`md:hidden`).
- Mobile drawer renders directly below the bar as a white `nb-card rounded-2xl`.

### 2. Hero Section (`id="top"`, `bg-brand-primary`)
- Upper hero wrapped in `relative overflow-hidden`.
- **Foreground 12-column grid (`grid-cols-1 sm:grid-cols-12 items-center`):**
  - **Left (`sm:col-span-7`):**
    1. Single-line `<h1>` with `.hero-headline whitespace-nowrap` and `style={{ fontSize: 'clamp(1.85rem, 4.1vw, 3.65rem)' }}`.
    2. Concise 1–2 line bold white value proposition.
    3. **FIRST — White Emergency Quick-Call Card** (`nb-card mt-5 max-w-xl rounded-2xl bg-white px-4 py-3`): urgent prompt, clickable `tel:` link (`text-brand-dark tabular-nums`), and yellow `Call Now` button (`<a href="tel:...">`).
    4. **SECOND — Yellow ZIP Coverage Card** (`nb-card mt-3.5 max-w-xl rounded-2xl bg-accent-yellow p-3.5 sm:p-4`):
       - **Important mobile height fix:** use `w-full sm:flex-1` (never bare `flex-1` inside `flex-col`!) with `h-12 sm:h-[52px]` on **both** the ZIP `<input>` and dark `Check` button so mobile stacking never squashes the input box.
       - Inline status feedback showing matched neighborhood, ZIP, average ETA, and `"Pick service →"` jump button.
    5. **Compact single-line trust strip** (`flex-nowrap whitespace-nowrap text-[11px] sm:text-xs gap-x-2`): 3 proof points separated by `·` (e.g., `ASE Certified · 24-Month Warranty · Same-Day Van`).
    6. **Compact `Serving:` strip right underneath** (`mt-3 max-w-xl border-t-2 border-white/25 pt-2.5`): yellow `MapPin` + `Serving:` label, 6 clickable neighborhood chips that select that zone, populate the ZIP input, and show coverage/ETA feedback, plus a `+N more →` link jumping smoothly to `#service-area`.
  - **Right (`hidden sm:flex sm:col-span-5`):**
    - Hidden on mobile (`< 640px`).
    - **Dual-tier responsive artwork (all `.webp`, transparent background):**
      - Small/medium screens (`lg:hidden`): standalone transparent mascot (`style={{ width: 'clamp(165px, 23vw, 315px)' }}`).
      - Large monitor screens (`hidden lg:block`): wider hero scene combining mascot + trade vehicle (e.g., mobile van), sized `w-[112%] max-w-[540px] shrink-0 object-contain object-bottom lg:translate-x-2 xl:w-[126%] xl:max-w-[620px] xl:translate-x-4` so it fills desktop hero space cleanly without crowding the left column.
- **Full-width Yellow Marquee Strip** directly at the bottom of the hero (`border-y-[3px] border-ink bg-accent-yellow py-3`) looping 6 short service highlights separated by a trade icon.

### 3. Six Compact Services Grid (`id="services"`, `bg-canvas-cream`)
- Tight top padding (`pt-8 sm:pt-10`), centered **UPPERCASE** `h2` + short subtitle.
- **No checkmark bullet lists** on the service cards so 6 services stay tight and scannable.
- **Mobile-first 2-column grid:** `grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5`.
- Each card (`nb-card rounded-2xl bg-white p-2.5 sm:p-4`):
  - Flat cartoon `.webp` icon (`mix-blend-multiply`) inside `h-14 sm:h-24` container.
  - Title + `From $...` price: stacked vertically on mobile (`flex-col sm:flex-row sm:items-baseline sm:justify-between`), using short name on mobile (`sm:hidden`) and full name on tablet/desktop (`hidden sm:inline`).
  - Tagline & 2-line description hidden on tiny mobile screens (`hidden sm:block`) to minimize scroll height.
  - Full-width yellow `Estimate` button (`Estimate` on mobile, `Estimate {shortName}` on `sm+`) that selects the service and scrolls smoothly to `#estimator`.
  - Active card highlight: `ring-4 ring-accent-yellow ring-offset-2 ring-offset-canvas-cream`.

### 4. Streamlined Low-Friction Interactive Estimator (`id="estimator"`)
- Bold `nb-card-lg bg-brand-primary rounded-3xl p-5 sm:p-7 lg:p-8`.
- **Keep it friction-free:** NO quick-issue symptom chips and NO range slider.
- **3-column desktop split (`grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-0`):**
  - **Col 1 (`lg:col-span-5`):** `.yellow-comic-heading` (`What service do you need?`) + **2-column grid** (`grid-cols-2 gap-2`) of 6 service selector buttons showing short name + `$from+` (`bg-accent-yellow` when active, `bg-white` otherwise).
  - **Col 2 (`lg:col-span-4 lg:border-x-2 lg:border-white/25 lg:px-7`):** 3-way urgency toggle (`Standard`, `Same-Day`, `Emergency`) with timing note + optional free-text details input (e.g., year/make/model or job notes).
  - **Col 3 (`lg:col-span-3 lg:pl-7`):** Crisp white `nb-card rounded-3xl` live Estimate Box displaying huge `tabular-nums` `$total`, typical range (`$low – $high`), short selected summary, and yellow `Book Quote` button scrolling to `#booking` with fields pre-filled.

### 5. How It Works + Comparison Table + Warranty Banner
- **How It Works:** Centered uppercase `h2` with hairline-dot-hairline divider, 3 cards (`1. Check`, `2. Price`, `3. Book`) with unified hover pop (`group` wrapper around **both** overlapping yellow square corner badge `-top-4 -left-3` and white card so they move together while desktop `ArrowRight` connectors stay stationary) + centered yellow `Book Now` button.
- **Comparison Table:** White `nb-card-lg rounded-3xl overflow-hidden` table comparing `Typical [Trade]` vs `[Brand] Mobile` (5 concrete rows, yellow header row, `✓ Included` yellow badge pills on brand column, footer bar with yellow `Quote` button).
- **Warranty Banner:** Full-width `border-y-[3px] border-ink bg-brand-primary`, tilted yellow square award icon (`rotate-[-4deg]`), `.hero-headline` title, short guarantee line, and yellow `Quote` button.

### 6. Customer Reviews (`id="reviews"`, `bg-canvas-cream`)
- **Mobile-compact spacing:** `py-10 sm:py-20`, smaller yellow 5-star summary card on mobile (`px-4 py-2.5 sm:px-7 sm:py-4`, stars `h-5 w-5 sm:h-8 sm:w-8`) with overlapping live pill (`X.X Stars · N Reviews`).
- **Filter controls:** single horizontally scrollable strip on mobile (`flex-nowrap overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0`) with compact buttons (`px-2.5 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm`), plus full-width dark `Leave a Review` toggle on mobile (`w-full sm:w-auto`).
- Working review submission form (name, neighborhood, service dropdown, clickable 1–5 star rating buttons, headline, details) persisted in `localStorage` so counts & average update live.
- **Compact review cards (`grid-cols-1 gap-3 sm:gap-6 md:grid-cols-2`):** `rounded-2xl sm:rounded-3xl p-3.5 sm:p-6`, `line-clamp-2 sm:line-clamp-none` on review body text for fast mobile scanning.
- **Pagination cap (4 → 10 max):**
  - Show **4 reviews** initially (`INITIAL_VISIBLE_REVIEWS = 4`).
  - When more than 4 match the current filter, show a centered yellow **`View More Reviews (N)`** button expanding up to **10 reviews maximum** (`MAX_VISIBLE_REVIEWS = 10`).
  - Toggle label switches to **`Show Fewer Reviews`** when expanded. Reset `showMore = false` whenever the user changes filter tabs.

### 7. Service Area Map (`id="service-area"`) + Static Area Badges + Book Your Job (`id="booking"`)
- **Real Leaflet + OpenStreetMap Map** (`scrollWheelZoom: false`, zero API key required):
  - Yellow header bar showing active neighborhood, city/state, ZIP, ETA, and `Open Map` external link.
  - **Shaded green coverage polygon ONLY** covering the metro area (`color: '#15803D'`, `weight: 3`, `fillColor: '#22C55E'`, `fillOpacity: 0.24`, `dashArray: '8 5'`). **No dot markers or pins.**
  - Compact bottom-left legend pill (`Covered [City] Area`).
  - Map pans smoothly when the user checks a new ZIP in the hero.
- **`Areas we serve` Static Pill Graphics:**
  - Directly under the map card: uppercase `Areas we serve` label in `brand-dark` followed by alternating yellow and white rounded pill badges (`nb-badge-shadow rounded-full px-4 py-2`).
  - **Rendered as non-clickable `<span>` elements** (keeps the bold neo-brutalist pill look without hover lift, cursor pointer, or pin-moving behavior).
- **`BOOK YOUR JOB` Card (`max-w-2xl mx-auto nb-card-lg bg-brand-primary rounded-3xl p-5 sm:p-8`):**
  - `.yellow-comic-heading` + dynamic summary line (`Selected: ...`).
  - **Optional service selector (`1. Choose Service (optional)`):** 2×3 grid (`grid-cols-2 sm:grid-cols-3`) of the 6 listed services **PLUS** a full-width **`Not sure / Other — Something not listed`** escape-hatch button. When selected:
    - Header reads: `Selected: Other / Not listed · Custom quote after check`
    - Notes placeholder prompts: `Describe what your car is doing (year, make, model)`
    - Submit button reads: `Send Quote Request · Custom Quote`
    - Confirmation receipt & saved list display `Quoted after inspection` / `Custom quote` instead of a numeric estimate.
  - **4 `SELECT WHEN` buttons:** `ASAP`, `THIS WEEK`, `NEXT WEEK`, `LATER`.
  - Validated inputs (Full Name, Phone, ZIP / Suburb, optional Notes pre-filled from estimator).
  - Instant white confirmation receipt card with generated reference ID and `Book Another Job` button.
  - Persisted **Your Recent Quote Requests** list in `localStorage` with clear note stating it is stored locally in the browser.

### 8. FAQ Accordion (`id="faq"`)
- `max-w-3xl`, 5 stacked white `nb-card rounded-2xl` items.
- Open item header turns `bg-accent-yellow border-b-[3px] border-ink` with `Minus` icon; closed items show `Plus`.

### 9. Pre-Footer CTA Band + Dark Charcoal Footer + Mobile Sticky Bar
- **Pre-footer band:** `border-t-[3px] border-ink bg-brand-primary py-10` with small transparent mascot `.webp`, `.hero-headline` hook, short line, and yellow `Quote` pill (`rounded-full`).
- **Footer (`bg-charcoal`):** circular mascot badge + cream wordmark pill, white certification badge with yellow border, 3 clean link columns (`Services`, `Estimator`, `Company`), copyright, hours, and clickable `tel:` link. Add `pb-24 md:pb-12` so content clears the mobile sticky bar.
- **Mobile-only compact sticky bar (`md:hidden fixed bottom-0 inset-x-0 z-40`):**
  - Two equal `h-11` buttons:
    - Left: **White `Call Now` `<a href="tel:...">`** link with `Phone` icon in `brand-dark` (1-tap calling from anywhere on mobile).
    - Right: **Yellow `Get quote`** button jumping to `#booking`.

---

## 3. SEO-First WebP Asset Pipeline

Every raster image shipped in `src/assets/images/` **must be `.webp`** with raw `.png` / `.jpg` intermediates deleted after conversion.

1. **Generate cohesive cartoon illustrations in parallel batches** (thick uniform `#141414` black outlines, flat cel-shading, zero gradients, no text):
   - **Standalone Mascot (`1:1`)**: Friendly 1930s rubber-hose character matching the trade on solid flat `brand-primary` background.
   - **Large-Screen Hero Scene (`16:9` crop or paired mascot + vehicle)**: Same mascot standing beside a retro trade van/truck on solid flat `brand-primary` background.
   - **6 Service Icons (`4:3`)**: Isolated single-object icons with generous padding on pure solid `#FFFFFF` background (rendered with `mix-blend-multiply` on white cards).
2. **Create truly transparent cutouts for mascot & hero scene** (preserving small interior same-color details like a red tongue via tight ImageMagick `-region` masking when needed):
   ```bash
   convert raw_mascot.jpg -fuzz 14% -fill magenta -opaque "#D33A18" \
     -fill "#D33A18" -region WxH+X+Y -opaque magenta +region \
     -fuzz 0% -transparent magenta -trim +repage \
     -quality 88 -define webp:alpha-quality=100 -define webp:method=6 \
     mascot_transparent.webp
   ```
   - Always composite and visually inspect the cutout over a contrasting color (e.g., teal) **and** over `brand-primary` to confirm zero stray pixels, zero cut-off outlines, and clean alpha edges.
3. **Trim & convert all 6 white service icons to WebP:**
   ```bash
   convert raw_icon.jpg -fuzz 6% -trim +repage -bordercolor white -border 24x24 \
     -quality 88 -define webp:method=6 \
     icon_service_clean.webp
   ```
4. **Clean up:** Delete intermediate `.jpg`/`.png` copies so only active `.webp` files live in `src/assets/images/` and get copied into `dist/src/assets/images/`. Total image payload for mascot + hero scene + 6 icons should stay around **200–350 KB**.

---

## 4. Pre-Flight Quality Checklist

- [ ] Every card, button, badge, and table uses thick `#141414` borders and hard offset shadows (no soft gray SaaS shadows).
- [ ] Hero `<h1>` stays cleanly on **1 single line** across viewports (`whitespace-nowrap` + calibrated `clamp()`).
- [ ] Hero card order is **Emergency Quick-Call Card FIRST**, **Yellow ZIP Card SECOND**, followed by trust strip and clickable `Serving:` areas strip.
- [ ] ZIP input uses `w-full sm:flex-1` and `h-12 sm:h-[52px]` so mobile `flex-col` never collapses its height.
- [ ] Hero right column shows standalone mascot on `sm`/`md`, mascot + trade vehicle scene on `lg+`, and hides on `< 640px`.
- [ ] All 6 service cards sit in a **2-column mobile grid** without checkmark lists; long descriptions hide on mobile (`hidden sm:block`).
- [ ] Estimator has **no quick-issue chips and no range slider**—only 2-col service buttons, 3-way urgency toggle, notes input, and live Estimate Box.
- [ ] Reviews are compact on mobile (single scrollable filter strip, 2-line clamped bodies), show **4 initially**, and expand via **`View More Reviews`** up to **10 max**.
- [ ] Service area map uses **Leaflet + OpenStreetMap** with a **single expanded translucent green coverage polygon and NO dots/markers**.
- [ ] Under the map, **Areas we serve** uses **alternating yellow/white neo-brutalist pill graphics rendered as non-clickable `<span>` elements**.
- [ ] Booking card includes a **`Not sure / Other — Something not listed`** option for custom quotes.
- [ ] Mobile bottom sticky bar has **Call Now** (`tel:`) on the left and **Get quote** on the right.
- [ ] Every active image asset is `.webp` with unused `.png`/`.jpg` sources removed, `referrerPolicy="no-referrer"`, and descriptive `alt` text.
- [ ] Reviews and quote requests persist in `localStorage` with a clear local-storage note; all phone numbers use `tel:` links; all prices/ZIPs/counts use `tabular-nums`.
- [ ] Respects `prefers-reduced-motion` and passes `npm run build` + `tsc --noEmit` cleanly.
