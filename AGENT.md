# AGENT.md — Shepherd View Properties Nig. Ltd.

> Single source of truth for building the Shepherd View Properties website.
> Any coding agent working in this repository MUST read this file fully before writing code, and MUST update it when a decision changes.

**Status of this document:** Specification only. No application code is implied to exist yet beyond what the repository audit (Section 2) records.

---

## 0. How to use this document

1. Complete **Section 2 (Repository Audit)** first. Record real findings; never guess versions.
2. Build in the order given in **Section 22 (Implementation Order)**.
3. Every rule marked **MUST / MUST NOT** is a hard requirement. **SHOULD** is a strong default.
4. When company information is missing, use the placeholder system in **Section 6.4** and list the gap in **Section 24 (Outstanding Content Register)**. Never invent facts.
5. Do not implement anything listed under **Section 21 (Explicit Restrictions)**.

---

## 1. Project Overview

| Item | Value |
|---|---|
| Company | Shepherd View Properties Nig. Ltd. |
| Location | Abuja, Federal Capital Territory, Nigeria |
| Tagline | "Where Dreams Find a Home" |
| Project type | Premium multi-page real estate company website |
| Phase | Phase 1 — frontend only, static typed data, no backend |

### 1.1 Purpose
A digital showroom and marketing platform presenting the company, its services, property listings, developments, team and credibility. It helps visitors:

- Discover available properties
- Explore residential and commercial developments
- Browse land and investment opportunities
- Learn about the company and its services
- View individual property details
- Contact the company
- Request physical property inspections
- Arrange consultations
- Visit the physical office to proceed with purchases

### 1.2 CRITICAL BUSINESS RULE
This is **NOT** an online property purchasing platform. There MUST be:

- No shopping cart
- No checkout
- No online property purchase
- No payment gateway or payment collection
- No customer accounts or authentication
- No online transaction processing

All purchases and final transactions happen at the company's physical outlet through established offline processes. The site's job is **discovery, presentation, trust, inquiries and physical engagement**.

### 1.3 Business objectives
1. Build trust and authority for an established Abuja real estate company.
2. Convert visitors into WhatsApp conversations, calls, inspection requests and office visits.
3. Present listings clearly enough that serious buyers/renters self-qualify before contacting.
4. Rank well for Abuja real estate searches (technical SEO baseline).
5. Make content updates easy through centralized static data, and make a future backend swap painless.

### 1.4 Target audiences
| Audience | Needs |
|---|---|
| Home buyers (residential) | Browse by location/price/bedrooms, see photos, arrange inspections |
| Renters / leasing tenants | Filter for rent/lease, see availability, contact quickly |
| Land buyers | Plot size, location, price, documentation questions (FAQs) |
| Investors (local and diaspora) | Investment listings, consultation booking, WhatsApp-first contact |
| Commercial clients | Office/retail/commercial specs, location, lease terms |
| Property owners | Property management inquiry |
| Mobile-first Nigerian users | Fast loading on mid-range phones and variable networks; WhatsApp as the primary channel |

---

## 2. Repository Audit (complete before coding)

I could not inspect the repository when this file was authored. The implementing agent MUST fill in this table from the real project, **without modifying application code**, then resolve conflicts per 2.2.

### 2.1 Audit checklist
| Check | How | Recorded result |
|---|---|---|
| Node / package manager | `node -v`, lockfile present (`pnpm-lock.yaml` / `package-lock.json` / `yarn.lock` / `bun.lock`) | Node v26.14.0; npm 12.2.3; `package-lock.json` |
| Next.js version | `package.json` | 16.5.0 |
| React version | `package.json` | 19.3.1 (`react-dom` 19.3.1) |
| TypeScript version + strict mode | `package.json`, `tsconfig.json` | TypeScript ^5; `strict: true` |
| Tailwind version + config style | `package.json`, `globals.css`, `postcss.config.*` | Tailwind 4.3.3; CSS-first `@theme` in `app/globals.css` |
| shadcn/ui initialised? | `components.json`, `src/components/ui` | Yes; root-level `components.json`, Base Rhea style, `components/ui/button.tsx` |
| Installed UI deps | lucide-react, motion/framer-motion, react-hook-form, zod, `@hookform/resolvers` | `lucide-react` ^1.88.0; Motion, GSAP and Embla not yet installed; form/validation deps absent |
| Source root | `src/` or project root | Project root (`app/`, `components/`, `lib/`) |
| Path alias | `tsconfig.json` `paths` (expected `@/*`) | `@/*` → `./*` |
| ESLint / Prettier config | config files | `eslint.config.mjs` present; no Prettier config found |
| Existing `AGENT.md` / `AGENTS.md` / README conventions | root | Both agent files and `README.md` present |
| Logo files | `public/brand/*` or similar | No standalone logo file found; the available PNG is the full-page visual reference, not a clean logo asset |
| Other assets | `public/**` | Starter Next.js SVGs and `Luxury Nigerian Real Estate Hero.png` (full-page UI reference) |
| Motion import path | `motion/react` vs `framer-motion` (see 2.2) | Neither installed; install `motion` and import from `motion/react` |
| Hosting target | Vercel / VPS / other (affects image config and `output` mode) | Not supplied |

### 2.1a Facts already confirmed by the project owner
- Project was created with the **latest** Next.js, React, TypeScript and Tailwind CSS versions (exact numbers still to be recorded in the table above from `package.json`).
- **shadcn/ui is installed and initialised** (`components.json` exists). Do not re-run `shadcn init`. Add only the primitives listed in Section 4 using `npx shadcn@latest add <component>`, and check the generated files against the Tailwind v4 setup already in the repo.
- The company logo has been supplied (see 3.2). Place it at `public/brand/shepherd-view-logo.jpeg` (keep the original untouched; do not overwrite it with edited versions).

### 2.2 Conflict resolution rules
- **Existing working dependencies win.** Do not replace or upgrade a working dependency just to match this document.
- **Motion:** use whichever package is installed. If none, install `motion` and import from `motion/react`. Do not install both.
- **Folder structure:** if the project uses `src/`, use the structure in Section 5. If it does not, mirror the same structure at the project root and record the decision here.
- **Tailwind v4:** configure tokens in CSS (`@theme`), not a legacy `tailwind.config.js`, unless the repo already uses the JS config and migrating would break things. Record the decision.
- **Version mismatch (e.g. Next 15 present):** keep the installed version, note it here, and flag any spec items that depend on a newer API.
- **Logo format:** the supplied logo is a square JPEG on a white background (not transparent). Never edit, recolour or recreate it. Handling rules are in 3.2. If a transparent SVG/PNG is later supplied, swap it in via the single `Logo` component only.
- **Missing standalone logo:** the repository contains only the supplied full-page mockup, not the standalone logo described above. Keep the header identity typographic until an approved standalone logo is added; do not crop or redraw the logo from the mockup.
- **Hero imagery:** use clearly marked architectural placeholder SVGs under `public/images/hero/` until the owner supplies real photography. Do not present placeholder imagery as an actual property or completed development.
- **Current setup:** Next.js 16.5.0, React 19.3.1, Tailwind CSS 4.3.3, strict TypeScript, root-level App Router, and `@/*` path alias. Read the installed Next.js App Router guides before implementation; use small Client Components only where interaction requires them.
- Record every resolved conflict in this section as: `Conflict → Decision → Reason`.

---

## 3. Brand Identity

### 3.1 Colour tokens (initial, approximate)
| Token | Hex | Use |
|---|---|---|
| `navy` | `#062559` | Authority, headings on light, footer, strong contrast panels |
| `orange` | `#DE6C1F` | Primary CTAs, active nav indicator, small highlights, selected accents |
| `white` | `#FFFFFF` | Clean backgrounds |
| `ivory` | `#F4F3EF` | Warm alternate backgrounds, breathing space |

Derive tints/shades (e.g. navy-900/800/700, orange-600/500/100, ivory-200) as tokens in one place. Validate WCAG AA contrast for every text/background pairing, particularly white-on-orange (use the darker orange or navy text if it fails at small sizes).

**Logo colour sample (from the supplied JPEG, approximate, JPEG compression shifts values):**
| Element | Sampled | Note |
|---|---|---|
| Logo navy | ≈ `#0A2A68` | Close to the brief's `#062559`; keep `#062559` as the token |
| Logo orange | ≈ `#F7700A` | Noticeably brighter/more saturated than the brief's `#DE6C1F` |
| Logo text black (tagline, RC number) | ≈ `#202020` | Do not use as a brand colour |
| Background | white (`#FEFEFE`) | JPEG, no transparency |

_Decision:_ keep the brief's tokens (`#062559`, `#DE6C1F`) for the UI because they are slightly deeper and perform better for contrast. Expose the logo's brighter orange as `orange-logo` (`#F7700A`) for decorative-only use (thin rules, icons beside the logo, small accents) where it will visually match the logo. If the company supplies official brand hex values, they replace these.

**Verified contrast ratios (WCAG 2.2):**
| Foreground / Background | Ratio | Verdict |
|---|---|---|
| White on navy `#062559` | 14.8:1 | Pass (all sizes) |
| Navy on ivory `#F4F3EF` | 13.4:1 | Pass (all sizes) |
| White on orange `#DE6C1F` | **3.35:1** | **Fails AA for normal text**; passes only for large text (≥ 24px, or ≥ 18.66px bold) |
| Orange `#DE6C1F` on navy | 4.43:1 | Just under AA for normal text; use for large text/graphics only |
| Orange `#DE6C1F` on ivory | **3.02:1** | Not for body or small text; graphics/large text only |
| White on `orange-700` `#B8530F` | 4.9:1 | Pass |

**CTA rule resulting from the above:** primary buttons use `orange-700` (`#B8530F`) fill with white text at normal sizes, with `#DE6C1F` as the hover/accent or for large-text buttons (≥ 18.66px bold). Do **not** put small white text on `#DE6C1F`. Do **not** use `#DE6C1F` for small text on white or ivory (use `orange-700` for orange text, e.g. eyebrow labels). Re-verify with a contrast checker before finalising.

**Usage rules**
- Orange is selective. It MUST NOT be used as a large background field.
- Do not make every section navy or orange. Alternate white / ivory / photography / navy deliberately.
- Once the real logo is supplied, re-sample colours from it and update the tokens here.

### 3.2 Logo
**Supplied asset (reviewed):** a ~720×716 px JPEG, essentially square, on a white background.

**What the artwork contains:**
- A crown above a bold navy serif "S" merged with an orange/navy roofline and skyline (with an orange window), swooshes beneath it
- Wordmark "SHEPHERD VIEW" in navy serif capitals, "PROPERTIES NIG LTD" in spaced navy sans-serif between orange rules
- Tagline "…Where Dreams Find a Home" in dark italic type (note the **leading ellipsis**, and that it is part of the artwork)
- "**RC: 8939520**" printed top-right in bold dark type (a CAC registration number shown on the logo; see 20.10)

**Rules**
- Treat it as the source of truth. MUST NOT redesign, distort, recolour, recreate, trace or crop important elements. Cropping out the "RC" line or the tagline counts as altering it; use the full image as supplied unless the company supplies approved alternate lockups.
- File location: `public/brand/shepherd-view-logo.jpeg`. Import through the single `Logo` component with explicit `width`/`height` (720×716), `priority` where above the fold, alt text `"Shepherd View Properties Nig Ltd logo"`.
- **White background:** because the JPEG is opaque white, it MUST always sit on a white or near-white surface (`#FFFFFF`). Never place it directly on the navy footer, hero photograph or a tinted/ivory surface without a white plate (it will show as a visible white box with JPEG fringing).
  - Transparent hero header: do **not** overlay the logo on the photo. Either (a) use a white rounded-rectangle "badge" plate containing the logo (subtle shadow, 4–6px radius), or (b) keep the header solid white on all pages including home. _Recommended default: (b) solid white header on every page, with the hero sitting below it_; the transparent-over-hero treatment in 7.2 is optional and only allowed using option (a).
  - Footer: place the logo on a white plate or white panel inside the navy footer.
  - Ivory sections: use white plate/no logo; do not place directly on `#F4F3EF` (the logo's white will look dirty).
- **Legibility:** the tagline and RC text inside the artwork are small and will not be readable at header size; that is acceptable. The header shows the logo at about 56–64px high on mobile and 72–80px high on desktop. The tagline and RC number are also rendered as live text (hero, footer) per the brief. The footer uses the logo at 160px wide or more.
- **Header height consequence:** because the logo is square, the header (7.2) is taller than a typical wordmark header: 72px mobile / 96px desktop, and shrinks to 64px / 72px on scroll (logo scales with it).
- **Favicon / app icons / OG:** do NOT derive icons by cropping or tracing the logo ad hoc. Request an icon-only mark and a transparent SVG/PNG from the company (see Section 24). Interim: use the full logo centred on white, padded, for the OG image (1200×630, white background), and a maintainers' note that a proper icon is pending.
- **Quality:** a 720px JPEG will look soft on large or high-DPI displays. Do not render it larger than 360px wide (about 2× its pixel dimensions on retina); ask for a higher-resolution file or SVG for production.

### 3.3 Design direction: Luxury Editorial
Inspiration: high-end architectural publications and premium property agencies.

**Do:** large architectural photography, sophisticated typography, generous whitespace, strong hierarchy, carefully composed asymmetric grids, elegant section transitions, refined cards, beautiful galleries, subtle motion, confident copy, consistent spacing.

**Avoid:** generic SaaS layouts, excessive gradients, glassmorphism, heavily rounded cards, cartoonish icons, colourful backgrounds, gratuitous animation, repetitive identical section layouts, crowded UI, oversized UI elements.

### 3.4 Typography
- **Display (headings):** Fraunces or Cormorant Garamond via `next/font/google`. Choose one, record it here, use it consistently. _Decision: TBD during implementation._
- **Body / UI:** Manrope or Geist via `next/font`. _Decision: TBD._
- Load with `display: swap`, subset `latin`, expose as CSS variables (`--font-display`, `--font-body`).
- Suggested type scale (fluid with `clamp()`):

| Role | Mobile | Desktop | Notes |
|---|---|---|---|
| Display / hero H1 | 40–44px | 72–88px | Tight leading (1.02–1.1), display font |
| H2 section | 30–34px | 48–56px | Display font |
| H3 | 22–24px | 28–32px | Display or body font, be consistent |
| Eyebrow label | 12px | 13px | Uppercase, letter-spacing 0.14–0.2em, orange or navy |
| Body | 16px | 17–18px | Leading 1.6–1.7 |
| Small / meta | 13–14px | 14px | |

- Max reading width for body copy: ~65ch.
- Prices use tabular numerals.

### 3.5 Spacing, shape, elevation
- 4px base spacing scale. Section vertical padding: 72–96px mobile, 120–160px desktop.
- Container: max-width 1280px content, with full-bleed allowed for photography.
- Corner radius: small and restrained (0–6px for cards and images; pill only for small badges/chips). No oversized rounded cards.
- Elevation: prefer hairline borders and tonal separation over heavy shadows. One soft shadow token for hover states.

### 3.6 Photography rules
- Realistic architectural/property imagery: Nigerian luxury homes, duplexes, apartments, estates, commercial buildings, land developments, interiors, construction.
- No unrelated stock photography.
- Consistent aspect ratios: property cards **4:3**; hero **16:9 / full-bleed with art-directed mobile crop**; team portraits **4:5**; project cards **3:2**; gallery supports mixed ratios.
- Every image: `next/image`, correct `sizes`, descriptive alt text, `loading="lazy"` except the hero/LCP image (`priority`).
- **Honesty rule:** Do not present generic/stock photography as the company's completed developments or actual listings. Demo imagery MUST be flagged (see 6.4).
- Never reuse the same image across multiple property records.

---

## 4. Technology Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16, App Router |
| UI library | React 19 |
| Language | TypeScript 5, `strict: true` (plus `noUncheckedIndexedAccess` recommended) |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (only needed primitives: Accordion, Dialog/Sheet, Select, Checkbox, Slider, Tabs, Badge, Button, Input, Textarea, Label, Form helpers, Breadcrumb, Pagination, Skeleton) |
| Icons | lucide-react |
| Motion (UI state animation) | Motion (`motion/react`) / Framer Motion — whichever is installed |
| GSAP (scroll-driven, timeline and 3D animation) | `gsap` + `@gsap/react` (`useGSAP` hook); plugins `ScrollTrigger` (and others only if justified in the Decision Log). Install with `npm i gsap @gsap/react`. Verify the current licence terms on gsap.com at install time and record the result in the Decision Log |
| Forms | React Hook Form + `@hookform/resolvers` |
| Validation | Zod |
| Images | `next/image` |
| Fonts | `next/font` |

**Rendering policy:** Server Components by default. Add `"use client"` only for: mobile nav, header scroll state, property search/filter UI, gallery/lightbox, accordions with search, forms, floating WhatsApp button (only if it needs state), and motion wrappers. Push the client boundary as deep (small) as possible. Pages, data loading, metadata and static sections stay on the server.

**Dependency policy:** no new dependency without a written reason in Section 25 (Decision Log). GSAP is approved by the project owner for 3D and scroll-driven animation (see Section 12.2); `three`, `@react-three/fiber`, WebGL or any other 3D/animation library is NOT approved. No state libraries (use URL state + local state). No UI kit besides shadcn/ui.

---

## 5. Architecture

### 5.1 Directory structure (adapt after audit, keep boundaries)

```
src/
  app/
    (marketing)/
      layout.tsx                 # header, footer, WhatsApp button
      page.tsx                   # Home
      properties/
        page.tsx                 # Catalogue
        [slug]/page.tsx          # Property details
        loading.tsx
        not-found.tsx
      projects/
        page.tsx
        [slug]/page.tsx          # Project details
      about/page.tsx
      services/page.tsx
      team/page.tsx
      testimonials/page.tsx
      faqs/page.tsx
      contact/page.tsx
    layout.tsx                   # root: fonts, metadata base, html lang="en-NG"
    not-found.tsx                # custom 404
    error.tsx                    # error boundary
    sitemap.ts
    robots.ts
    globals.css                  # Tailwind v4 @theme tokens
  components/
    ui/                          # shadcn primitives (generated, lightly themed)
    layout/                      # Header, MobileNav, Footer, Breadcrumbs, PageHero, Section
    shared/                      # Logo, SectionHeading, CTA blocks, WhatsAppButton, Reveal, EmptyState, DemoBadge
  features/
    properties/
      components/                # PropertyCard, PropertyGrid, PropertyFilters, ActiveFilters, SortSelect, Pagination, PropertyGallery, Lightbox, PropertyOverview, AmenitiesList, FloorPlans, NearbyFacilities, SimilarProperties, StatusBadge
      data/                      # accessors: getProperties, getPropertyBySlug, ...
      types/
      utils/                     # filter/sort/paginate, url-params, formatters
    projects/
    estates/                     # Estate grouping, estate cards, estate detail data/accessors
    inquiries/                   # InquiryForm, schemas, whatsapp builders
    testimonials/
    team/
    faqs/
    services/
  lib/
    config/                      # site.ts (company, contact), seo.ts
    constants/                   # nav.ts, enums, labels
    utils/                       # cn, formatNaira, slugify, dates
    validations/                 # shared zod primitives (phone, email)
  data/                          # static datasets (the "database")
    properties.ts
    projects.ts
    estates.ts                    # parent estate/development records
    services.ts
    team.ts
    testimonials.ts
    faqs.ts
  types/                         # cross-feature types (Image, Money, etc.)
public/
  brand/  images/  properties/  projects/  team/  services/  brochures/  videos/
```

### 5.2 Boundary rules
- **Data → Accessors → UI.** Components NEVER import from `data/*.ts` directly. They go through feature accessors (`getFeaturedProperties()`, `getPropertyBySlug()`), which are the seam a future API will replace.
- Accessors are `async` from day one (return Promises) even though data is static, so the future swap is non-breaking.
- Business info (name, tagline, phone, WhatsApp, email, address, hours, socials, map URL) lives ONLY in `lib/config/site.ts`.
- Navigation lives ONLY in `lib/constants/nav.ts`.
- Labels for enums (e.g. `PropertyPurpose.ForSale → "For Sale"`) live ONLY in `lib/constants`.
- No hardcoded content strings scattered across components apart from genuine UI microcopy.
- Features may import from `components/ui`, `components/shared`, `lib`, `types`. Features MUST NOT import from each other's internals (use public accessors/types only).
- Keep page files thin: compose sections; no data shaping in JSX.

### 5.3 Naming conventions
- Files: `kebab-case.tsx` for components (`property-card.tsx`), `camelCase` exports as PascalCase components.
- Types/interfaces: PascalCase; no `I` prefix. Unions as string literal unions or `as const` objects.
- Zod schemas: `fooSchema`; inferred types: `FooInput`.
- Boolean props/fields: `isX` / `hasX` except where the data model specifies otherwise (`featured`).
- Barrel files (`index.ts`) only at feature public-API level.

---

## 6. Data Strategy

### 6.1 Principles
- All content is strongly typed static TypeScript. No fake APIs, no API routes, no JSON endpoints.
- Every record has a stable unique `id`, unique `slug`, and (properties) unique `referenceId`.
- Dev-time integrity check (script or Vitest-less `assert` in a `validateData.ts` executed during build via a simple module-scope check or `scripts/`) MUST verify: unique ids/slugs/referenceIds; price present and > 0 for published properties; images non-empty with alt text; `publishedAt <= updatedAt`; every `similar`/`related` reference resolves; land listings have `landSize`.
- Prices are stored as integer Naira (`price: number`, `currency: "NGN"`), never as strings.

### 6.2 Core shared types

```ts
// types/media.ts
export interface ImageAsset {
  src: string;            // /properties/<slug>/01.webp or remote host configured in next.config
  alt: string;            // descriptive, required
  width: number;
  height: number;
  caption?: string;
  isPrimary?: boolean;
  isIllustrative?: boolean; // true for stock/demo imagery
  credit?: string;
}

export interface VideoAsset {
  url: string;            // supplied hosting URL (YouTube/Vimeo/self-hosted)
  provider: "youtube" | "vimeo" | "file";
  title: string;
  poster?: ImageAsset;
}

export interface DocumentAsset {
  url: string;            // /brochures/<file>.pdf
  title: string;
  sizeBytes?: number;
}
```

### 6.3 Property model

```ts
export type PropertyType = "residential" | "commercial" | "land";
export type PropertyPurpose = "for-sale" | "for-rent" | "for-lease" | "investment";
export type PropertyAvailability =
  | "available" | "sold" | "rented" | "under-construction" | "coming-soon";
export type PropertyTag = "luxury" | "new" | "waterfront" | "gated-estate" | "title-verified";
// "luxury" is a TAG, never a type. Add tags only when supported by supplied facts.

export interface Location {
  address?: string;        // street / plot address if supplied
  neighbourhood: string;   // e.g. district name as supplied
  city: string;            // "Abuja"
  state: string;           // "FCT"
  country: "Nigeria";
  mapUrl?: string;         // Google Maps share link (supplied)
}

export interface Coordinates { lat: number; lng: number; } // ONLY if supplied. Never invented.

export interface NearbyFacility {
  category: "school" | "hospital" | "shopping" | "airport" | "recreation" | "road" | "other";
  name: string;
  distanceKm?: number;
  travelTimeMinutes?: number;
}

export interface Amenity { id: string; label: string; icon: AmenityIconKey; }

export interface FloorPlan { title: string; image: ImageAsset; level?: string; }

interface PropertyBase {
  id: string;
  referenceId: string;            // e.g. SVP-0001 (format below)
  slug: string;
  title: string;
  description: string;            // may be long-form; paragraphs separated by \n\n
  summary: string;                // <= 160 chars, used in cards and meta
  purpose: PropertyPurpose;
  tags: PropertyTag[];
  price: number;                  // exact, NGN integer; REQUIRED
  currency: "NGN";
  pricePeriod?: "year" | "month" | "quarter"; // for rent/lease only
  location: Location;
  coordinates?: Coordinates;
  availability: PropertyAvailability;
  featured: boolean;
  amenities: Amenity[];
  images: ImageAsset[];           // >= 1, exactly one isPrimary (or first)
  videos?: VideoAsset[];
  floorPlans?: FloorPlan[];
  brochure?: DocumentAsset;
  nearbyFacilities?: NearbyFacility[];
  condition?: "new" | "newly-built" | "renovated" | "good" | "needs-renovation";
  isDemo: boolean;                // true until verified by the company
  publishedAt: string;            // ISO 8601
  updatedAt: string;              // ISO 8601
}

export interface ResidentialAttributes {
  bedrooms: number;
  bathrooms: number;
  toilets?: number;
  parkingSpaces?: number;
  floors?: number;
  landSize?: AreaMeasure;
  buildingSize?: AreaMeasure;
  furnishingStatus?: "furnished" | "semi-furnished" | "unfurnished";
  residentialKind?: "detached-duplex" | "semi-detached" | "terrace" | "bungalow" | "apartment" | "penthouse" | "mansion";
}

export interface CommercialAttributes {
  commercialKind?: "office" | "retail" | "warehouse" | "mixed-use" | "hospitality" | "other";
  buildingSize?: AreaMeasure;
  landSize?: AreaMeasure;
  floors?: number;
  parkingSpaces?: number;
  toilets?: number;
  unitsAvailable?: number;
  furnishingStatus?: "furnished" | "semi-furnished" | "shell";
  powerSupply?: string;
}

export interface LandAttributes {
  landSize: AreaMeasure;          // REQUIRED for land
  landUse?: "residential" | "commercial" | "mixed" | "agricultural";
  titleDocument?: string;         // only if supplied (e.g. as stated by company)
  isFenced?: boolean;
  isServiced?: boolean;
}

export interface AreaMeasure { value: number; unit: "sqm" | "plots" | "hectares" | "acres"; }

export type Property =
  | (PropertyBase & { type: "residential"; attributes: ResidentialAttributes })
  | (PropertyBase & { type: "commercial"; attributes: CommercialAttributes })
  | (PropertyBase & { type: "land"; attributes: LandAttributes });
```

The discriminated union on `type` is MANDATORY: UI sections (bedrooms/bathrooms, land size, commercial specs) render by narrowing on `type`, never by checking for `undefined` alone.

**Required top-level fields from the original brief** (`id, referenceId, slug, title, description, type, purpose, tags, price, currency, location, address, availability, featured, bedrooms, bathrooms, toilets, parkingSpaces, landSize, buildingSize, floors, condition, furnishingStatus, amenities, images, videos, floorPlans, brochure, coordinates, nearbyFacilities, publishedAt, updatedAt`) are all covered above: `address` lives in `location.address`; `bedrooms…furnishingStatus` live in the typed `attributes` object so each type only carries relevant fields.

**Reference ID format:** `SVP-<TYPE-CODE>-<4 digits>` where TYPE-CODE is `RES | COM | LND`. Unique, immutable, never reused. Demo records use `SVP-DEMO-####` until verified.

### 6.4 Demo vs verified content (placeholder system)
- Every record type has `isDemo: boolean`. Demo content MUST be visually and semantically identifiable during development:
  - A small `DemoBadge` ("Demo content") appears on demo property cards, detail pages, project cards, team cards and testimonials **in development builds**, controlled by `site.showDemoLabels` (default `true`).
  - Demo text is prefixed in data with nothing hidden — the flag is the source of truth.
- A build-time check MUST fail the production build if `site.showDemoLabels === false` while any `isDemo: true` record is still published. This prevents shipping fake content as real.
- Missing company info uses typed placeholders from `site.ts`:
  - `PLACEHOLDER.phone = "+234 XXX XXX XXXX"` etc., each with `isPlaceholder: true`.
  - Components that render contact data MUST detect placeholders and: render the text with a visible "To be confirmed" treatment in dev, and **disable or hide** dependent actions (e.g. `tel:`/WhatsApp links) rather than linking to a fake number. A WhatsApp button pointing to a placeholder number MUST be disabled with a tooltip/aria-description "Contact number not yet configured".
- Team, testimonials, projects and statistics MUST NOT contain invented real-sounding people, quotes or completed developments. Until supplied, render the section's empty/pending state (Section 11) or hide the section on the homepage, and keep the dedicated page showing a "Content coming soon" state.
- Demo properties are allowed ONLY to exercise the catalogue/filters during development; they use illustrative images (`isIllustrative: true`), obviously demonstrative titles, and `isDemo: true`. Provide at least **18 demo properties** covering every type × purpose × availability combination so each filter is testable, including at least 2 land, 3 commercial, 2 rent, 1 lease, 1 investment, 1 sold, 1 rented, 1 under-construction, 1 coming-soon.

### 6.5 Other models

```ts
export interface Project {
  id: string; slug: string; title: string; summary: string; description: string;
  status: "completed" | "ongoing" | "upcoming";
  category: "residential" | "commercial" | "mixed-use" | "land-development";
  location: Location;
  completionDate?: string;       // ISO, completed projects
  expectedCompletion?: string;   // ISO, ongoing/upcoming
  images: ImageAsset[];          // >= 1
  specifications?: { label: string; value: string }[];
  relatedPropertyIds?: string[];
  featured: boolean;
  isDemo: boolean;               // illustrative projects MUST be true
}

export interface Service {
  id: string; slug: string;      // anchor: /services#<slug>
  title: string; summary: string; description: string;
  image: ImageAsset; benefits: string[];
  inquiryType: InquiryType;      // maps CTA to correct form/WhatsApp template
  icon?: ServiceIconKey;
}

export interface TeamMember {
  id: string; slug: string; name: string; position: string;
  photo: ImageAsset; bio: string; background?: string; expertise: string[];
  social?: { platform: "linkedin" | "x" | "instagram" | "facebook"; url: string }[];
  email?: string; phone?: string;
  featured: boolean; order: number; isDemo: boolean;
}

export interface Testimonial {
  id: string; customerName: string; photo?: ImageAsset; quote: string;
  relatedService?: string; relatedPropertyId?: string;
  date?: string; approved: boolean;  // MUST be true to render
  featured: boolean; isDemo: boolean;
}

export interface Faq {
  id: string; question: string; answer: string;
  category: FaqCategory; order: number;
}
export type FaqCategory =
  | "buying" | "renting-leasing" | "land" | "inspection"
  | "property-management" | "investment" | "general";

export interface CompanyStat { id: string; label: string; value: number; suffix?: string; verified: boolean; }

### 6.6 Estate / development grouping and property relationship

**Core content hierarchy:**

```text
Homepage
└── Estate / Development section (one section per estate)
    ├── Estate summary: name, location, short description, image, status
    ├── Property listing card 1 → /properties/[property-slug]
    ├── Property listing card 2 → /properties/[property-slug]
    └── View all properties in this estate → /properties?estate=[estate-slug]

Estate / development detail page: /projects/[estate-slug]
└── Estate overview, location, gallery, available property types/listings
    └── Each listing opens its own /properties/[property-slug] detail page
```

- An **estate/development** is the parent grouping and is not itself a saleable property listing.
- A **property listing** is an individual offering within that estate: for example, a 3-bedroom terrace duplex or a 500 sqm plot/house allocation.
- The homepage MUST show estates/developments as distinct groups. Under each group, show the individual listings associated with that estate. Do not flatten all listings into one undifferentiated homepage grid.
- Every listing MUST have its own stable ID, unique slug, reference ID and detail route. The "View Details" link on a card MUST open that exact listing, never a generic estate page.
- The estate title, image or "Explore Estate" link may open `/projects/[estate-slug]`. The listing card's "View Details" opens `/properties/[property-slug]`.
- The estate detail page may show all of its child listings. Each child listing still has its own independent property detail page.
- A listing belongs to one estate via `estateId`. Do not duplicate estate descriptions and location data across every property record; resolve the parent estate through an accessor.
- The catalogue at `/properties` remains a cross-estate catalogue. Add an `estate` URL filter whose options are derived from estate records. Estate-specific listing links should preserve the estate filter.
- Estate grouping must work on desktop and mobile. Use an editorial estate heading/intro followed by a responsive property grid; do not create a separate full-page section for every individual listing.

#### Estate model

Add `data/estates.ts`, `features/estates/types/estate.ts` (or the existing shared project types if the repository structure requires it), and `features/estates/data/` accessors. The Estate model should be:

```ts
export interface Estate {
  id: string;
  slug: string;
  name: string;
  location: Location;
  summary: string;
  description?: string;
  heroImage?: ImageAsset;
  images: ImageAsset[];
  status?: "available" | "ongoing" | "upcoming" | "completed";
  highlights: string[];
  propertyIds: string[];
  flyerClaims?: string[];       // verbatim/faithful claims from supplied marketing material
  verificationStatus: "unverified" | "partially-verified" | "verified";
  isPublished: boolean;
  isDemo: boolean;
  sourceNote?: string;
  updatedAt: string;
}
```

Extend `PropertyBase` with:

```ts
estateId?: string;              // parent estate/development, when applicable
isPublished: boolean;            // false until the listing content is approved for the live site
verificationStatus: "unverified" | "partially-verified" | "verified";
previousPrice?: number;          // only where a previous price is explicitly shown on source material
priceBasis?: "land-allocation" | "completed-property" | "development-package" | "unspecified";
sourceNote?: string;             // internal editorial note; never render as public copy
```

These additions do not replace `isDemo`. `isDemo` means invented/illustrative test data. Flyer-derived information is **source-backed but unverified**, not invented demo content: keep `isDemo: false`, `isPublished: false`, and `verificationStatus: "unverified"` until the company confirms it. Do not let an unverified record appear in production just because `isDemo` is false.

#### Data accessors and validation

Provide async accessors:
- `getPublishedEstates()`
- `getEstateBySlug(slug)`
- `getFeaturedEstates()`
- `getPropertiesByEstateId(estateId, { publishedOnly: true })`
- `getEstateWithProperties(slug)`
- `getPublishedProperties()` — MUST exclude `isPublished: false`, demo records in production, and any record that fails required-field validation.

Integrity validation MUST check:
- Every `estateId` on a property resolves to an estate.
- Every `propertyIds` entry on an estate resolves to a property belonging to that estate.
- Estate IDs/slugs and property IDs/slugs/reference IDs are unique.
- Estate pages do not publish child listings that are unpublished or unverified.
- Estate `propertyIds` and property `estateId` relationships agree.
- A property may exist without an estate only when it is genuinely an independent listing.
- No empty or fabricated property specifications are added to make a card look complete.

#### Homepage estate presentation

- Add an **Estates & Developments** section after the featured property/search area (the exact position may be adjusted to preserve the approved homepage composition).
- Render one grouped block per published estate: estate name, location, concise approved summary, optional estate image, child property cards, and a "Explore [Estate]" link to `/projects/[estate-slug]`.
- Each child card displays the standard PropertyCard information and links directly to its own `/properties/[slug]` page.
- If an estate has many listings, show a sensible initial subset (e.g. 3–4) and a "View all properties in this estate" link to `/properties?estate=[slug]`. Do not silently omit listings from the estate detail page.
- Hide an estate group if it has no published child listings unless the company has approved a standalone estate-development presentation.
- Do not invent estate photos. Use clearly marked illustrative images during development and replace them with approved estate/property photographs before publication.

#### Flyer-derived content rules

The initial estate and listing dataset in Section 6.7 was transcribed from the owner's supplied property flyer(s) and the subsequent property-listing discussion. It is a **working content inventory**, not confirmation that every price is current, that every offering is a completed building, or that every advertised area is the size of a finished building.

**Homepage-only owner authorization (2026-12-07):** The owner explicitly authorized all 40 Section 6.7 entries to appear in the homepage estate tabs as flyer-derived preview cards. Every card MUST prominently say "Unverified flyer information." Describe prices as amounts shown on the flyer and areas as figures shown with their basis unconfirmed. This exception does not publish records to the property catalogue or detail routes, establish availability, confirm price basis, imply a completed building, or verify legal/title claims. Keep those restrictions in force everywhere else.

**Estate-filtered route authorization (2026-12-18):** The owner approved estate cards linking to `/properties?estate=[estate-slug]` and requested that this route show only listings associated with the selected estate. This filtered route may show the matching flyer-derived listing categories, but every card and the results page MUST clearly identify the information as "Unverified flyer information"; amounts must remain labeled as shown in the source and areas as figures shown with their basis unconfirmed. This approval does not authorize an unfiltered catalogue of these draft records: `/properties` without a valid estate slug shows estate choices, not all listing records. Availability, price basis, exact specifications, construction status, title claims, and terms remain unconfirmed.

- Until approved photographs are supplied, cards may use distinct, replaceable local image paths. Missing image files MUST show a visible "Photo pending" fallback rather than a broken image; do not use unrelated stock images or represent the fallback as actual property photography.

- Store flyer prices as `advertisedPrice`/draft source data until the company confirms what the price purchases. Do not assume that a flyer price is the price of a completed house.
- The existing `price` field is the public listing price. Do not publish it until its basis, currency, applicable unit/plot, payment terms and validity have been confirmed.
- Where the flyer shows promotional and previous prices, keep both as source values; display a struck-through previous price only after the company confirms the promotion is still valid and the comparison is accurate.
- Do not calculate discounts, instalments, total costs or price-per-square-metre from the flyer.
- A bedroom count, BQ, unit count or plot size must retain the exact wording/uncertainty shown in the source. Do not turn "4/5-bedroom" into a definite 4-bedroom or 5-bedroom listing.
- Do not describe land allocation/development packages as completed houses. Do not claim that a building exists, is finished, has utilities, roads, fencing, security or amenities unless verified.
- Flyer claims such as "FCDA Approved" or "FCDA C of O" are claims from the marketing material, not independently verified legal findings. Do not publish them as confirmed title status until the company supplies supporting documentation and approves the wording.
- Keep an internal `sourceNote` and `verificationStatus`; do not render internal notes to visitors.
- Before publishing any record, confirm: price basis, availability, exact unit/plot size, whether the structure is completed or proposed, title/documentation wording, payment schedule and duration, promotion validity, images, and the exact estate address.
- If a fact is missing, omit the public field and add it to Section 24. Never fill it with a plausible guess.

### 6.7 Initial estate and property inventory (flyer-derived; NOT approved for publication)

The following is the working inventory grouped exactly by estate/development. Prices and specifications below are transcribed from the supplied flyer information discussed with the owner. Under the owner's homepage-only authorization in Section 6.6, the 40 entries may be shown as clearly unverified preview cards on the homepage. They MUST remain unpublished in the property catalogue and detail routes until verified. Use these as draft records linked by `estateId`; do not create one estate record for every property type.

**1. Avalon City Phase 2**
- Location: Ketti Village, after Chief Palace, Ketti, Abuja.
- 3-Bedroom Semi-Detached Bungalow — 250 sqm — advertised promo ₦3,600,000; previous price shown ₦7,600,000.
- 4-Bedroom Fully Detached Bungalow — 350 sqm — advertised promo ₦4,600,000; previous price shown ₦9,200,000.
- 4/5-Bedroom Fully Detached Penthouse — 500 sqm — advertised promo ₦6,600,000; previous price shown ₦13,200,000.
- 6/9-Unit Block of Flats — 800 sqm — advertised promo ₦13,000,000; previous price shown ₦26,000,000.
- Confirm whether each area is plot/allocation size, what the price covers, the exact flat count, construction status, title and promotion validity.

**2. City View Residence**
- Location: Guzape II, Abuja.
- 4-Bedroom Semi-Detached Duplex — 250 sqm — advertised ₦11,000,000.
- 4/5-Bedroom Fully Detached Duplex — 500 sqm — advertised ₦22,000,000.
- Flyer claims: 50% Mega Promo for the first 20 plots; 30% initial deposit; "FCDA C of O fully paid".
- Confirm price basis, whether the first-20-plots offer remains available, deposit/payment terms and supporting documentation for the title wording.

**3. Citylux Estate**
- Location: Pyakasa, behind Diamond Estate, Abuja.
- 3-Bedroom Terrace Duplex — 250 sqm — advertised ₦4,000,000.
- 3-Bedroom Penthouse Bungalow — 400 sqm — advertised ₦7,500,000.
- 4-Bedroom Fully Detached Duplex with BQ — 500 sqm — advertised ₦9,500,000.
- Flyer describes a "Special Ember Mega Promo". Confirm price basis, promotion validity, building status, title and exact specifications.

**4. Dreamcity Maitama 2**
- Location: Garu Shere Road, Mpape, behind Police Estate, Maitama 2, Abuja.
- 4-Bedroom Terrace Duplex — 250 sqm — advertised promo ₦3,000,000; previous price shown ₦6,000,000.
- 4-Bedroom Semi-Detached Penthouse Duplex — 300 sqm — advertised promo ₦4,500,000; previous price shown ₦9,000,000.
- 4/5-Bedroom Fully Detached Duplex with BQ — 500 sqm — advertised promo ₦6,000,000; previous price shown ₦12,000,000.
- Flyer claims "FCDA Approved". Confirm what approval refers to, supporting documentation, price basis and promo validity.

**5. Homesphere**
- Location: Karsana, Abuja.
- 4-Bedroom Terrace Duplex with BQ — 270 sqm — advertised ₦15,000,000.
- 4-Bedroom Semi-Detached Duplex with BQ — 350 sqm — advertised ₦23,000,000.
- 4-Bedroom Fully Detached Duplex with BQ — 400 sqm — advertised ₦28,000,000.
- 3-Bedroom 4-Unit Block of Flats — 1,000 sqm — advertised ₦60,000,000.
- Flyer claims "FCDA Approved". Confirm whether bedroom count is per flat, exact number of units, whether price is for land/allocation or completed building, and title/approval wording.

**6. Paradise Valley Kuje**
- Location: City Centre, Pegi, Kuje, Abuja; after Handmaid School.
- 2-Bedroom Fully Detached Bungalow — 250 sqm — outright price shown ₦2,500,000; instalment price shown ₦5,500,000.
- 3-Bedroom Fully Detached Bungalow with BQ — 500 sqm — outright price shown ₦5,000,000; instalment price shown ₦7,000,000.
- 4/5-Bedroom Fully Detached Duplex with BQ — 600 sqm — outright price shown ₦6,000,000; instalment price shown ₦8,000,000.
- 6-Unit Block of 2-Bedroom Flats — 1,000 sqm — outright price shown ₦10,000,000; instalment price shown ₦12,000,000.
- Confirm whether prices cover land/allocation, construction or a development package; confirm instalment duration, schedule and exact unit details.

**7. Skyline Exclusive City**
- Location: Gousa District, Idu, Abuja.
- 2-Bedroom Terrace Duplex — 150 sqm — advertised ₦5,400,000.
- 3-Bedroom Terrace Duplex — 250 sqm — advertised ₦9,000,000.
- 4-Bedroom Terrace Duplex — 300 sqm — advertised ₦10,800,000.
- 4-Bedroom Fully Detached Duplex — 400 sqm — advertised ₦14,500,000.
- 5-Bedroom Fully Detached Duplex — 500 sqm — advertised ₦18,000,000.
- 1- and 2-Bedroom Apartments — 700 sqm figure shown — advertised ₦36,000,000.
- Flyer describes a "Special Ember Mega Promo". Confirm what the 700 sqm refers to and whether ₦36,000,000 is for the whole development, a block or individual apartment units.

**8. Smart City Asokoro Extension**
- Location: Behind NAF Valley Estate, Asokoro, Abuja.
- 3-Bedroom Terrace Duplex with BQ — 250 sqm — promo price shown ₦8,500,000; another price shown ₦18,000,000.
- 4-Bedroom Fully Detached Duplex — 400 sqm — promo price shown ₦13,500,000; another price shown ₦20,000,000.
- 4-Bedroom Fully Detached Duplex with BQ — 500 sqm — promo price shown ₦17,000,000; another price shown ₦35,000,000.
- Flyer claims "FCDA Approved". Confirm which price is current, what each price covers, promotion validity and approval documentation.

**9. Paradise Valley Kuje Phase 2**
- Location: City Centre, Kuje, Abuja; before Navy Barracks.
- 2-Bedroom Terrace Duplex — 180 sqm — advertised ₦950,000.
- 2-Bedroom Fully Detached Bungalow — 250 sqm — advertised ₦1,950,000.
- 3-Bedroom Fully Detached Bungalow with BQ — 500 sqm — advertised ₦4,450,000.
- 4/5-Bedroom Fully Detached Duplex with BQ — 600 sqm — advertised ₦5,450,000.
- Flyer claims "FCDA C of O". Confirm whether prices are for land/allocation or completed properties and obtain approval for any title claim.

**10. Dreamlux Estate Zuba**
- Location: Zuba, Abuja; behind College of Education.
- 4-Bedroom Terrace Duplex — 250 sqm — advertised ₦2,000,000.
- 4-Bedroom Fully Detached Bungalow — 500 sqm — advertised ₦5,000,000.
- 4/5-Bedroom Fully Detached Duplex with BQ — 600 sqm — advertised ₦7,000,000.
- Flyer describes a "Special Ember Mega Promo". Confirm price basis, promotion validity, building status, title and exact specifications.

**11. Royal Haven Estate**
- Location: Kurudu, Abuja; before Army Estate, Phase 5.
- 3-Bedroom Terrace Duplex — 180 sqm — advertised ₦1,500,000.
- 3-Bedroom Semi-Detached Bungalow — 350 sqm — advertised ₦3,300,000.
- 4-Bedroom Fully Detached Bungalow Penthouse — 500 sqm — advertised ₦6,000,000.
- 4/5-Bedroom Fully Detached Duplex with BQ — 600 sqm — advertised ₦7,000,000.
- Flyer advertises a special discount for the first 25 plots. Confirm the offer's validity, price basis, building status, title and exact terms.

**Implementation note:** This inventory contains 11 estate/development groups and 40 advertised property categories. It does not establish that 40 completed physical buildings are currently available. Treat each line as a flyer-derived draft category until the company confirms whether it represents a plot allocation, a building plan/package, a completed unit, a multi-unit development or another offering. Only the homepage preview exception in Section 6.6 applies before verification.

// Only stats with verified === true render.

export interface SiteConfig {
  name: "Shepherd View Properties Nig. Ltd.";
  rcNumber: "8939520";            // printed on supplied logo; confirm public display (20.10)
  shortName: "Shepherd View Properties";
  tagline: "Where Dreams Find a Home";
  url: string;                    // canonical base URL, from env NEXT_PUBLIC_SITE_URL
  contact: { phones: ContactValue[]; whatsapp: ContactValue; email: ContactValue; };
  office: { addressLines: string[]; city: "Abuja"; state: "FCT"; mapUrl?: string; mapEmbedUrl?: string; };
  hours: { days: string; open: string; close: string }[]; // supplied or placeholder
  socials: { platform: string; url: string }[];
  showDemoLabels: boolean;
}
export interface ContactValue { value: string; isPlaceholder: boolean; }
```

---

## 7. Global Layout & Navigation

### 7.1 Navigation (single source: `lib/constants/nav.ts`)
Order: **Home · Properties · Projects · About Us · Services · Our Team · Testimonials · FAQs · Contact** + prominent CTA button ("Make an Inquiry" → `/contact` or opens inquiry dialog). The owner-requested reference includes FAQs in the primary navigation, superseding the earlier uncrowded-header choice.

### 7.2 Header
- Desktop: logo left, nav centre/right, CTA right. Active link shows an **orange** underline/indicator (`aria-current="page"`).
- Home page: the header overlays the first hero viewport with a transparent background and white navigation, matching the supplied reference. Because no standalone logo asset is present in the repository, keep the typographic brand lockup on a small white plate. The header scrolls with the hero; other pages use a solid white header. This owner-requested treatment overrides the earlier default solid header for the home page.
- Sticky. Height 96px desktop / 72px mobile at top, condensing to 72px / 64px on scroll (the logo is square; see 3.2).
- Header text contrast MUST remain AA in both states. The logo always sits on white (3.2). Do not recolour the logo.

### 7.3 Mobile navigation
- Hamburger → right-side Sheet (shadcn `Sheet`) with focus trap, Escape to close, scroll lock, `aria-expanded`, `aria-controls`, 44×44px minimum targets.
- Contains all nav links, primary CTA, phone and WhatsApp quick actions.
- Closes on route change.

### 7.4 Footer
Logo (original, on a white plate), tagline (live text), Quick Links, Property Categories (Residential / Commercial / Land / Luxury → pre-filtered `/properties` URLs), Contact (phone, email, WhatsApp), Office location, Social links, Copyright (`© {currentYear} Shepherd View Properties Nig. Ltd.`; year computed at build time) and the CAC registration line **RC 8939520** (see 20.10). Navy background, ivory text. Placeholder-aware (7.5).

Until property-category filters and official contact/social details are available, link only to working routes and the configured WhatsApp number; do not emit category links that the destination does not handle. Unknown phone, email, street-address and social details may appear as "To be confirmed" in development, but are omitted in production. The shared footer uses the confirmed Abuja/FCT region and stays in the root layout.

### 7.5 Floating WhatsApp button
- Fixed bottom-right (`bottom: max(16px, env(safe-area-inset-bottom))`), 48–56px, subtle, with `aria-label="Chat with Shepherd View Properties on WhatsApp"`.
- Opens `https://wa.me/<digits>?text=<encoded>` in a new tab (`rel="noopener noreferrer"`) using the configured number and a generic greeting template.
- On property detail pages, the generic button is replaced/augmented by the property-specific inquiry (avoid two competing WhatsApp CTAs overlapping the mobile sticky action bar — see 8.3).
- Hidden on `/contact`? No: keep, but hide it while the contact form card is in view so it cannot cover form controls; it also stays hidden while a lightbox/mobile nav is open.
- Disabled/hidden if the number is a placeholder (see 6.4).

### 7.6 Breadcrumbs
Required on `/properties/[slug]`, `/projects/[slug]`, and optional-but-recommended on other inner pages. Use `BreadcrumbList` JSON-LD alongside the visual breadcrumb.

### 7.7 Global states
Custom 404 (`not-found.tsx`) with search/links to Properties and Contact; `error.tsx` with retry; `loading.tsx` skeletons for catalogue and detail routes; empty states for filters, FAQs search and sections with no data. No inert buttons anywhere.

---

## 8. Page Specifications

### 8.1 Home — `/`

Sections, in order:

1. **Header** (7.2).
2. **Immersive hero (approved "Option A")** — full-width architectural photograph dominating the first viewport (`min-h-[100svh]` on desktop, ~`88svh` mobile), `priority` image, subtle navy overlay for contrast (target ≥ 4.5:1 for text). Contains: H1 headline, company intro line, tagline "Where Dreams Find a Home", **Explore Properties** (orange, → `/properties`), **Contact Us** (outline/ghost, → `/contact`), and the search panel (section 3). Hero copy MUST NOT make unverifiable claims. Keep the approved hero copy unchanged while background carousel images fade.
3. **Property search** — see 8.2.1 for logic. Fields: keyword, type, purpose, location, price range (min/max). Submits to `/properties?<params>`. On mobile, collapses to keyword + "Filters" expansion inside the hero or immediately beneath it; it must remain thumb-reachable.
4. **Featured properties** — up to 6 properties where `featured && availability !== "sold"` (configurable). `PropertyCard` grid, "View all properties" link. Shows: image, name, exact price, location, type, purpose, availability, bedrooms/bathrooms (residential only), View Details.
5. **Browse by category** — four editorial image tiles: Residential (`?type=residential`), Commercial (`?type=commercial`), Land & Plots (`?type=land`), Luxury (`?tag=luxury`). Use an asymmetric grid, not four identical squares. Counts shown only if computed from data.
6. **About the company** — short intro, mission, vision, values summary, CTA → `/about`. Copy from approved content; placeholders flagged otherwise. No invented history or achievements.
7. **Why choose Shepherd View Properties** — 4–5 selling points on professional guidance, property discovery, customer relationships, investment opportunities, property management expertise. No unverified certifications, guarantees, or statistics.
8. **Featured developments / portfolio** — verified projects follow Section 8.4. For the owner-requested homepage portfolio showcase, estate records from the existing homepage accessor may be used in the supplied one-featured-plus-four-card layout. These remain estate/property previews, not verified project records: label flyer information as unverified, do not claim completed/ongoing status, and link each card to its matching filtered property route. Use `/listings/2-Bedroom-Fully-Detached-Bungalow.jpg` for the featured image with a visible fallback; other estate listing images remain labeled illustrative. Use `/project.jpg` as the full-section decorative background with a light brand-colored overlay to retain text contrast.
9. **Services overview** — compact list/grid of the eight services with icon (Lucide, line style, restrained), title, one-liner, link to `/services#<slug>`.
10. **Company statistics** — configurable counters from `CompanyStat[]`, **only `verified: true`**. Section hidden if none. Count-up animation optional and reduced-motion aware.
11. **Testimonials** — approved (`approved: true`, non-demo in prod) quotes; carousel or editorial quote layout; link to `/testimonials`. Hidden if none.
12. **Meet the team** — 3–4 `featured` members; link to `/team`. Hidden if none.
13. **FAQs** — 5–6 top FAQs in accordion; link to `/faqs`.
14. **Final CTA** — navy panel; three actions: Explore Properties (`/properties`), Browse all Estates (`/#explore-estates`), and discuss a physical inspection via the configured WhatsApp contact. Do not imply an inspection is scheduled. Replace the WhatsApp action with a direct inquiry flow when a contact/inspection route is available.
15. **Footer** (7.4).

**Hide-if-empty rule:** sections 8, 10, 11, 12 render nothing on the home page when they have no publishable content; this is not a defect.

### 8.2 Properties catalogue — `/properties`

Server component reads `searchParams`, validates them with Zod (`propertySearchParamsSchema`, tolerant: invalid values are dropped, never throw), filters/sorts/paginates on the server for the initial render, and passes the result to the client filter UI. The URL is the single source of truth for filter state.

When no valid estate is selected, `/properties` shows a visual estate chooser instead of an unfiltered listing grid. Each estate card uses a representative flyer-listed property image, labels it as illustrative, and links to that estate's filtered results; keep the accompanying unverified-information disclosure visible.

#### 8.2.1 Filter model & URL contract

| Param | Type | Values / notes |
|---|---|---|
| `q` | string | Keyword; matches title, location (neighbourhood/address/city), referenceId (case-insensitive, trimmed, diacritic-insensitive). Reference IDs match exactly or by prefix. |
| `type` | enum[] | `residential,commercial,land` (comma-separated multi) |
| `purpose` | enum[] | `for-sale,for-rent,for-lease,investment` |
| `tag` | enum[] | e.g. `luxury` |
| `location` | string[] | Neighbourhood slugs, comma-separated; options derived from data |
| `estate` | string | Estate/development slug; filters to listings belonging to that estate |
| `minPrice` / `maxPrice` | int | NGN; if min > max they are swapped silently |
| `bedrooms` | int | Minimum bedrooms (`1`–`6`, `6` means 6+). Applies to residential only; non-residential excluded **only when this filter is active** |
| `bathrooms` | int | Minimum bathrooms, same rule |
| `status` | enum[] | availability values |
| `featured` | `1` | Featured only |
| `sort` | enum | `newest` (default), `price-asc`, `price-desc` |
| `page` | int | 1-based; default 1 |
| `showClosed` | `1` | Include sold/rented (see visibility rule) |

Rules:
- Unknown params ignored. Empty params omitted from the URL. `page` resets to 1 whenever any filter/sort changes.
- Filters combine with **AND** across different filters and **OR** within one multi-select filter.
- Price filtering for rent/lease compares the stored price as-is; the UI MUST label the period (e.g. "/year"). The price range inputs show a helper "Prices as listed (sale price or rent per period)". Do not convert periods.
- **Sold/rented visibility:** controlled by `site.catalogue.showClosedListings` (default `true`: shown last in default sort, with clear badges and no inquiry/inspection actions). When the config is `false`, they are hidden unless `showClosed=1` is in the URL. Default ordering pushes `available`/`coming-soon`/`under-construction` before `sold`/`rented`.
- **Sort:** `newest` by `publishedAt` desc; price sorts by `price` asc/desc; ties broken by `publishedAt` desc then `id`.
- **Pagination:** page size 12. Use URL-based pagination (`?page=2`) with accessible `Pagination` links (SEO-friendly and shareable). Do not use infinite scroll.
- **Result count:** "Showing 13–24 of 47 properties" (`aria-live="polite"` region).
- **Active filter chips:** one removable chip per active filter value, plus "Clear all". Each chip is a button with `aria-label="Remove filter: …"`.
- **Empty state:** illustration-free, editorial message, suggests clearing filters, plus WhatsApp/contact CTA ("Tell us what you're looking for").
- **Debounce** keyword input (300ms) and use `router.replace` (not `push`) for typing; use `push` for discrete filter selection. Wrap in `useTransition` and show a subtle pending state.
- Responsive: desktop = sticky left filter column (≥1024px) or top filter bar with advanced drawer; mobile = "Filters (n)" button opening a bottom Sheet with Apply/Clear; sort remains visible.
- Location options and bedroom/bathroom options are **derived from data**, never hardcoded.

Pure functions in `features/properties/utils/`:
`parseSearchParams`, `filterProperties`, `sortProperties`, `paginate`, `buildQueryString`, `getActiveFilters`, `getFilterOptions`. These MUST be unit-testable and free of React.

#### 8.2.2 Property card (`PropertyCard`)
Props: `property: Property`, `priority?: boolean`, `layout?: "grid" | "compact"`.
Shows: 4:3 primary image (`sizes` tuned per grid), type, purpose, availability `StatusBadge`, featured indicator (small orange mark, text label for screen readers), title (2-line clamp), location, exact price formatted via `formatNaira` (with period suffix for rent/lease), bedrooms/bathrooms (residential) or land size (land) or building size (commercial), reference ID in small text, **View Details** link (the whole card is a single link target via stretched-link pattern; no nested interactive elements).
Hover: image slow scale (≤1.04), underline on title, arrow nudge; disabled under `prefers-reduced-motion`. Sold/rented cards use desaturated image treatment (CSS filter, subtle) and a clear badge; View Details remains available but no inquiry CTA appears on the card.

**Status badge styles (must be distinguishable by text + icon, not colour alone):**
| Status | Treatment |
|---|---|
| Available | Navy-outline with check icon |
| Sold | Solid dark grey/charcoal "Sold" |
| Rented | Solid dark grey "Rented" |
| Under Construction | Orange-tint with hard-hat/construction icon |
| Coming Soon | Ivory with clock icon |

### 8.3 Property details — `/properties/[slug]`

- `generateStaticParams` from all published slugs; `dynamicParams = false` → unknown slugs hit `not-found`.
- `generateMetadata` per property (title, description from `summary`, canonical, OG image = primary image, price in description where appropriate).
- Sections in order:
  1. **Breadcrumb**: Home → Properties → {title}
  2. **Heading block**: title, location, reference ID, purpose, availability badge, exact price (large, display font, tabular numerals, period suffix for rent/lease)
  3. **Gallery**: primary large image + thumbnail strip/grid; opens **Lightbox** (Dialog) with previous/next, thumbnails, close, `←/→/Esc` keyboard, focus trap + return focus, swipe on touch, counter "3 / 12", image captions. Preload adjacent images only. Works with 1 image (hides controls).
  4. **Overview** (spec grid) rendered by narrowing on `type`:
     - Residential: type, purpose, bedrooms, bathrooms, toilets, parking, land size, building size, floors, condition, furnishing.
     - Commercial: type/kind, purpose, building size, land size, floors, parking, toilets, units, condition, furnishing, power.
     - Land: type, purpose, land size, land use, fenced/serviced where supplied, document info as stated.
     Any missing optional value is **omitted** (no "N/A", no empty rows).
  5. **Description** (paragraph split, "Read more" only if > ~900 chars)
  6. **Amenities & features** (icon grid from `amenities[]`, configurable; hide if empty)
  7. **Floor plans** (hide if none): thumbnails → enlarged view in Dialog with zoom (CSS scale/pan; keyboard accessible)
  8. **Video walkthrough** (hide if none): privacy-friendly embed (`youtube-nocookie`), click-to-load facade with poster to protect LCP, accessible title
  9. **Location**: address, neighbourhood, city, state and a link to the supplied map URL if present. Never invent or imply exact property coordinates.
  10. **Estate listing area map** — for the owner-requested flyer-derived property details, place a large React Leaflet/OpenStreetMap map after the property details and before the estate's other listing cards. Use the estate's supplied `locationShown`; static OSM administrative-area matches may show an explicitly approximate district marker, never an exact property pin. If no reliable district match exists, show the broad Abuja map without a marker and provide an OpenStreetMap location-search link. Preserve tile attribution; do not geocode on every page view.
  11. **Nearby facilities** (hide if none): grouped by category with icons and supplied distances
  12. **Brochure download** (hide if no `brochure`): `<a href download>` with file name and size; MUST NOT render a disabled/broken button when absent
  13. **Inquiry section** (only when `availability` allows — see below): WhatsApp (property-prefilled), Call, **Request Physical Inspection** (opens inquiry form with type=inspection, property fields prefilled), general inquiry form
  14. **Similar properties**: up to 3–4; same `type` first, then same `purpose`, then same neighbourhood/city; exclude self and (by default) sold/rented; fall back gracefully; hide if none
- **Mobile**: sticky bottom action bar (Call · WhatsApp · Inspect) shown only for inquirable statuses; floating global WhatsApp is suppressed on this page to avoid duplication.
- **Inquiry availability matrix:**

| Availability | WhatsApp inquiry | Inspection request | Notes |
|---|---|---|---|
| Available | Yes | Yes | |
| Under Construction | Yes ("Register interest") | Site-visit wording only if company confirms | Label changes to "Enquire about this development" |
| Coming Soon | Yes ("Register interest") | No | |
| Sold | No | No | Show "This property has been sold" + CTA to similar properties and a general "Tell us what you need" link |
| Rented | No | No | Same, with "has been rented" |

- **Structured data:** Emit `RealEstateListing` JSON-LD (plus `BreadcrumbList`, `Offer` with `price`/`priceCurrency` for available properties) **only from verified data**; skip `isDemo` records' structured data in production; omit any field that is not supplied. Do not include `geo` unless coordinates were supplied.

### 8.4 Projects — `/projects` and `/projects/[slug]`
- Listing: filter chips for status (All / Completed / Ongoing / Upcoming) and category; cards show image (3:2), title, location, status badge, summary. Filter state in the URL (`?status=`).
- Detail: hero image, status, category, location, completion or expected date, description, specifications table, gallery + lightbox (reuse component), related properties (resolved from `relatedPropertyIds` via the properties accessor), CTA to inquire.
- Illustrative/demo projects: `isDemo: true`, labelled "Illustrative concept" and never shown as completed company work in production. If no verified projects exist, show a considered "Our developments — details coming soon" state with a contact CTA.

#### 8.4.1 Estate grouping on homepage and estate detail pages

- Treat the 11 estate names in Section 6.7 as parent estate/development records, subject to content verification.
- On the homepage, display each publishable estate as a named group with its location and its own child property cards. Do not show a single flat grid that loses the estate relationship.
- The estate card/heading may link to `/projects/[estate-slug]`; each child property card MUST link to its own `/properties/[property-slug]`.
- `/projects/[estate-slug]` is the estate/development overview page. It contains the estate intro, location, approved highlights, image gallery where supplied, and all publishable child listings.
- `/properties/[property-slug]` is the individual listing detail page and remains the destination for "View Details".
- If the existing `Project` type is reused for estate pages, preserve the separate `Estate` parent/child data relationship. Do not duplicate every property listing as a separate project.
- Estate-specific listing links use `/properties?estate=[estate-slug]`. The filter must be parsed, validated and represented in active-filter chips just like other catalogue filters.
- Do not publish any estate or listing whose verification/publication flags do not permit publication.

### 8.5 About — `/about`
Company introduction, story, mission, vision, core values, approach, why customers choose the company, professional imagery, CTA. All text from `features/…/content` or `lib/content/about.ts`; unsupplied items are tagged with the placeholder component (visible "Content to be supplied" in dev) and recorded in Section 24. **Do not write a fabricated founding year, founder story, awards, or numbers.**

### 8.6 Services — `/services`
One dedicated section per service with anchor id = service slug, alternating editorial layouts (image left/right, not identical blocks). Required services:
1. Residential Property Sales
2. Commercial Property Sales
3. Land & Plot Sales
4. Luxury Property Services
5. Property Development
6. Building & Construction
7. Property Management
8. Real Estate Investment Opportunities

Each: title, description, image, benefits list, inquiry CTA. CTA mapping:
| Service | Inquiry type | Behaviour |
|---|---|---|
| Residential / Commercial / Land / Luxury | `property` or `general` | Opens inquiry dialog prefilled with service name, or links to `/properties?type=…` secondary CTA |
| Property Development / Building & Construction | `general` | WhatsApp template naming the service |
| Property Management | `management` | Management inquiry form |
| Real Estate Investment | `investment` | Investment consultation form |

Service benefit copy must avoid unverifiable guarantees. Sticky in-page anchor nav (desktop) for jumping between services.

### 8.7 Team — `/team`
Consistent 4:5 portraits, name, position, short bio; click opens a profile Dialog (or dedicated section) with full bio, background, expertise, optional social/contact. Ordered by `order`. If no verified members: "Meet the team — profiles coming soon" state. **Never invent names, qualifications or positions.**

### 8.8 Testimonials — `/testimonials`
Cards with name, optional approved photo, quote, related service/property (linked), date. Only `approved: true` render in production. If none: considered empty state with CTA to contact. **No sample testimonials presented as real.**

### 8.9 FAQs — `/faqs`
- Search input (client-side, matches question + answer, highlights not required), category tabs/filter, shadcn `Accordion` (single or multiple, keyboard accessible, `aria-expanded`), result count, "no results" state with Contact CTA, and a bottom "Still have questions?" CTA (WhatsApp + contact).
- Category deep-linking via `?category=` and hash anchors to individual questions (`#faq-id`) that auto-open the target.
- FAQ answers must be supplied/approved by the company; seed with clearly general, non-binding, non-legal wording flagged `needs approval`. **Do not state legal/documentation specifics about land titles or process as company policy unless supplied.**
- Emit `FAQPage` JSON-LD only for approved, non-demo FAQs.

### 8.10 Contact — `/contact`
Use the owner-supplied "Modern Real Estate Contact Hero" image as the visual direction: full-width illustrative property photograph with a soft light overlay; contact introduction and configured contact details on the left; message form in a clean white card on the right. Stack the form first on mobile. Show office address, phones, email, WhatsApp, hours, socials, and Maps only when configured; development placeholders are labelled "to be confirmed" and never become fake actions. Current contact page artwork uses `/hero-image-3.png`, identified as illustrative. The form supports all five inquiry types, validates locally, and prepares a WhatsApp message; it MUST NOT imply submission/storage or inspection booking. Below the hero, use React Leaflet and OpenStreetMap tiles to display the city-level Abuja region only; do not place a company pin or imply an exact office location until verified address/coordinates are supplied. Include visible OpenStreetMap attribution and disable scroll-wheel zoom so page scrolling remains usable. No backend/server action.

---

## 9. Inquiry & Contact System

### 9.1 Inquiry types

```ts
export type InquiryType = "general" | "property" | "inspection" | "investment" | "management";
```

### 9.2 Fields per type
| Field | general | property | inspection | investment | management |
|---|---|---|---|---|---|
| fullName | req | req | req | req | req |
| email | opt | opt | opt | opt | opt |
| phone | req | req | req | req | req |
| inquiryType | auto | auto | auto | auto | auto |
| propertyReferenceId | – | auto-filled | auto-filled | – | – |
| propertyName | – | auto-filled | auto-filled | – | – |
| preferredDate | – | – | req | – | – |
| preferredTime | – | – | req | – | – |
| message | req (min 10) | opt | opt | req (min 10) | req (min 10) |

_Email is optional because the channel is WhatsApp-first; if supplied it must be valid. Reconfirm with the company._

### 9.3 Validation (Zod + React Hook Form)
- `discriminatedUnion("inquiryType", [...])` schemas in `features/inquiries/schemas.ts`; one form component adapts fields by type.
- Phone: accept Nigerian formats (`0803…`, `+234803…`, `234803…`), normalise to E.164 for display; also allow valid international numbers for diaspora clients (`+` followed by 8–15 digits).
- Preferred date: today or later, within 90 days; not a Sunday if the company declares Sunday closed (configurable via `site.hours`).
- Preferred time: from a select limited to configured operating hours.
- Trim strings, max lengths (name 80, message 1000), strip control characters.
- Honeypot field is unnecessary (no server). No CAPTCHA.
- Accessible: visible `<label>` for every control, `aria-invalid`, `aria-describedby` linking errors, error summary focus on failed submit, `autocomplete` attributes (`name`, `tel`, `email`), `inputMode="tel"`.
- Mobile: single column, 16px+ input font (prevents iOS zoom), 48px control height.

### 9.4 Submission behaviour (no backend)
1. Validate locally on submit.
2. Build a WhatsApp message with `buildWhatsAppMessage(values, context)` (pure function, unit-testable, one template per type, see 9.5).
3. Show a **confirmation step** (inline panel or dialog) that states clearly: "Your message is ready. Continue to WhatsApp to send it to Shepherd View Properties." with the full message preview, a primary **Continue to WhatsApp** button (opens `https://wa.me/<number>?text=<encodeURIComponent(message)>` in a new tab), a **Copy message** button, and fallbacks: **Call** (`tel:`) and **Email** (`mailto:` with subject/body) when configured.
4. **MUST NOT** show "Message sent/received/submitted" or any claim that the inquiry was stored. Use "Opened in WhatsApp", and remind users to press send there.
5. Loading feedback: the button shows a short "Preparing your message…" state; the form does not claim completion.
6. After handing off, form resets only on user action ("Start a new inquiry"); preserve values if the user returns.
7. If the WhatsApp number is a placeholder, disable the WhatsApp step, show the email/phone fallbacks if configured, otherwise a "Contact details not yet configured" notice (dev only).

### 9.5 Message templates (English, plain text, no emojis required)

```
General:
Hello Shepherd View Properties, my name is {name}. {message}
Phone: {phone}{email? "\nEmail: " + email}

Property inquiry:
Hello Shepherd View Properties, I'm interested in "{propertyName}" (Ref: {referenceId}) – {url}.
Name: {name}
Phone: {phone}
{message}

Inspection request:
Hello Shepherd View Properties, I would like to request a physical inspection of "{propertyName}" (Ref: {referenceId}).
Preferred date: {date}
Preferred time: {time}
Name: {name}
Phone: {phone}
{message?}

Investment consultation:
Hello Shepherd View Properties, I'd like to book an investment consultation.
Name: {name}
Phone: {phone}
Details: {message}

Property management:
Hello Shepherd View Properties, I'd like to enquire about property management services.
Name: {name}
Phone: {phone}
Details: {message}
```
- Property URLs use `site.url`. Message length is capped (~1,500 chars encoded); truncate `message` with an ellipsis if necessary.
- Floating/quick WhatsApp links (no form) use short context-aware greetings (e.g. property pages mention the property and reference).

### 9.6 Entry points
Header CTA, hero, property card (no inquiry on cards), property detail (WhatsApp, inspection, general), service CTAs (typed), final CTA, footer, contact page, FAQ CTA, 404 page. All use the same `useInquiry` / `InquiryDialog` primitives and `buildWhatsAppLink` utility.

---

## 10. Responsive Requirements

Breakpoints (Tailwind defaults): `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`. Test widths: **320, 360, 390, 430, 768, 834, 1024, 1280, 1440, 1920+**.

| Area | Mobile | Tablet | Desktop |
|---|---|---|---|
| Hero | Art-directed crop, stacked search (keyword + expandable filters), buttons full-width | Two-row search | Search panel overlapping hero bottom edge |
| Navigation | Sheet drawer | Drawer or compact bar | Full bar |
| Property grid | 1 column (cards full-width, 4:3) | 2 columns | 3 columns (4 only if ≥1536 and filters are a top bar) |
| Filters | Bottom Sheet | Sheet or collapsible bar | Sticky sidebar |
| Gallery | Swipeable carousel with counter + "view all" | Mosaic | Mosaic with thumbnails |
| Detail layout | Single column + sticky action bar | Single column, two-up spec grid | 2/3 content + 1/3 sticky inquiry card |
| Forms | Single column, large targets | Single/two column | Two column where logical |
| Footer | Stacked accordions or stacked lists | Two columns | Four columns |

Rules: no horizontal scrolling at any width; min tap target 44×44; respect safe-area insets; use `svh/dvh` for full-height sections; test with large text settings (200% zoom). Mobile layouts are **designed**, not shrunken desktop.

---

## 11. Empty, Loading & Error States

| Case | Behaviour |
|---|---|
| Properties: no results | Message + Clear filters + contact CTA |
| Properties: loading (transition) | Skeleton cards (matching 4:3 ratio) to prevent layout shift |
| Property slug not found | `not-found.tsx` with links to catalogue and contact |
| Section with no verified content | Home: section hidden. Dedicated page: "Coming soon" editorial state with CTA |
| FAQ search no results | Message + Contact CTA |
| Image failure | Neutral ivory placeholder with building glyph; alt retained |
| Route error | `error.tsx` with retry + contact |
| Map unavailable | Show address text and Google Maps link only |

---

## 12. Animation Guidelines

The site uses two animation libraries with strictly separate jobs. Animation must always feel premium, purposeful and restrained (Luxury Editorial), never a showcase of effects.

### 12.1 Division of responsibility

| Concern | Library |
|---|---|
| UI state transitions: Dialog/Sheet/lightbox open-close, accordion height, mobile nav, filter chip enter/exit, route/section fade-ins, hover/press feedback, `whileInView` reveals | **Motion** (`motion/react` or installed equivalent) |
| Scroll-linked animation, multi-step timelines, pinned/scrubbed sections, stat count-ups, and **3D (perspective/rotation/depth) effects** | **GSAP** (`gsap`, `@gsap/react`, `ScrollTrigger`) |

Rules:
- **Never animate the same element with both libraries.** Pick one per element.
- Keep both in small client-only wrappers, never at page level; pages stay Server Components.
- Motion wrappers: `Reveal`, `StaggerGroup`, `PageTransition`. GSAP wrappers: see 12.2.

### 12.2 GSAP and 3D animation

"3D" here means **CSS 3D transforms driven by GSAP** (`perspective`, `rotationX/Y`, `z`/`translateZ`, `transformStyle: preserve-3d`). Do NOT use WebGL, canvas 3D, `three.js` or `react-three-fiber`.

**Approved 3D/GSAP uses (and no others without a Decision Log entry):**
1. **Hero depth:** subtle layered depth on the hero photograph and headline (scroll-linked `y`/`z`/slight `rotationX`, max ~4°), with the image always filling the viewport.
2. **Image reveals:** gentle 3D "unveil" of architectural images on scroll (e.g. `rotationX` from ~8° to 0 with opacity), once only.
3. **Browse-by-category tiles and featured developments:** pointer-tilt on hover (max ±6°, `perspective` ~1000px), desktop fine-pointer devices only.
4. **Property card hover:** optional very light tilt/lift (max ±3°) on fine-pointer devices. The `PropertyCard` MUST remain fully usable and legible without it; tilt must not affect text sharpness or click targets.
5. **Scroll storytelling sections** (About page, Why Choose Us): one pinned or scrubbed sequence at most per page, with depth between layered images.
6. **Stat count-ups** (verified stats only), using GSAP `ScrollTrigger`.
7. **Services page:** staggered image/text reveal using alternating 3D entry directions, once.

**Where 3D MUST NOT be used:** the property catalogue grid on mobile, property detail gallery/lightbox, forms, navigation, filters, FAQs accordions, the inquiry flow, or anywhere it would reduce legibility, delay interaction, or interfere with reading prices and property facts. Prices and legal/contact text are never animated in 3D.

**Technical rules:**
- Use `useGSAP` from `@gsap/react` with a `scope` ref. All tweens/ScrollTriggers are created inside it so cleanup is automatic. No global selectors.
- Register plugins once (`gsap.registerPlugin(ScrollTrigger, useGSAP)`) in a single client module (`lib/animation/gsap.ts`) imported only by GSAP wrappers.
- Wrap logic in `gsap.matchMedia()` with these conditions:
  - `(prefers-reduced-motion: reduce)` → **no 3D, no scrub, no pin**; set final states instantly (content fully visible).
  - `(hover: hover) and (pointer: fine)` → enables pointer-tilt effects.
  - `(min-width: 1024px)` → enables pinned/scrubbed sequences and heavier depth effects. Mobile gets simple opacity/translate reveals only.
- 3D wrappers set `perspective` on the parent and `transform-style: preserve-3d` where needed; use `will-change: transform` only during animation, then remove. Animate only `transform` and `opacity`.
- **SSR/no-JS safety:** content is visible by default in the server HTML. Hide-then-reveal initial states are applied by GSAP after hydration (`gsap.set`/`from`), never via permanent CSS `opacity: 0`. Use `gsap.context`/`useGSAP` so a failed script leaves content readable. Avoid hydration mismatches (no random values at render).
- **LCP protection:** do not delay or fade the hero image or H1 beyond ~300ms, and do not apply GSAP to the LCP element until after it has painted (start in `requestAnimationFrame` after first paint). The hero photograph is visible immediately; depth effects begin on scroll.
- **Layout stability:** ScrollTrigger pin spacers must not cause CLS. Call `ScrollTrigger.refresh()` after images load/fonts settle (use `next/image` with explicit dimensions) and on route change. Kill all triggers on unmount (handled by `useGSAP`).
- **Next.js App Router:** GSAP wrappers are `"use client"`, lazy-loaded with `next/dynamic` (`ssr: false` only where required) so they do not ship in routes that do not use them. Check the route-level bundle after adding GSAP; if home exceeds the performance budget, reduce usage rather than relaxing the target.
- Respect browser history/anchors: ScrollTrigger must not break in-page anchor navigation (`/services#slug`, `/faqs#id`) or restore-scroll behaviour. Avoid scroll-hijacking and smooth-scroll libraries; native scrolling stays native.
- Durations 0.6–1.2s for reveals, easing `power3.out`/`expo.out` (or `power2.inOut` for scrub), stagger ≤ 0.08s. Rotation limits as stated above; never exceed 10°.
- **Accessibility:** animated 3D content remains in DOM order; no information is conveyed only through motion; focus indicators are never clipped by transforms; tilt effects never apply to focused elements.

**Component inventory additions (GSAP):** `GsapReveal3D` (image/text reveal), `TiltCard` (pointer tilt wrapper, desktop only), `HeroDepth` (scroll-linked hero layers), `ScrollStory` (single pinned/scrubbed sequence), `CountUp` (verified stats). All live in `components/animation/` and are the only files that import `gsap`.

### 12.3 General motion rules (apply to both libraries)

- Allowed (Motion): hero text entrance (fade + 12–24px rise, 500–700ms, `ease-out`), section entrance on scroll (`whileInView`, `once: true`, `amount: 0.2`), nav indicator slide, Dialog/Sheet transitions (150–250ms), lightbox crossfade, accordion height, CTA press feedback.
- Allowed (both): subtle image reveals, card hover (image scale ≤1.04, 400–600ms).
- Durations 150–700ms for UI feedback; easing `[0.22, 1, 0.36, 1]` (or similar) consistently. Stagger ≤ 80ms.
- **`prefers-reduced-motion`:** wrap Motion with `MotionConfig reducedMotion="user"` and GSAP with `matchMedia` (12.2). Reduced motion removes translate/scale/3D and keeps opacity-only or instant states. Count-ups render final values immediately.
- Animate only `opacity` and `transform` (GPU-friendly). No layout-shifting animations. No animation on LCP image/text that delays visibility beyond ~300ms; hero text must be visible without JS (SSR visible, enhance after hydration where possible).
- No parallax-heavy effects on mobile; no autoplaying carousels without pause control.
- Maximum one "hero-level" animated moment per viewport; animation density stays low. If an effect does not clearly improve comprehension or perceived quality, remove it.

---

## 13. SEO Requirements

- Root `metadata`: `metadataBase` from `NEXT_PUBLIC_SITE_URL`, title template `%s | Shepherd View Properties`, default description, `lang="en-NG"`, OG/Twitter defaults, theme-color navy, icons from the supplied logo.
- Every page exports unique `metadata` / `generateMetadata` with title, description (≤160 chars), `alternates.canonical`, `openGraph` (title, description, url, siteName, locale `en_NG`, image 1200×630), `twitter` (`summary_large_image`).
- OG images: use supplied photography; do not generate fake ones. Provide a default branded OG image once the logo exists.
- `app/sitemap.ts`: all static routes, all property slugs (excluding drafts), all project slugs; `lastModified` from `updatedAt`.
- `app/robots.ts`: allow all, reference sitemap; `disallow` nothing sensitive (there are no private routes). Block indexing of demo content in non-production via `robots: { index: false }` when `NEXT_PUBLIC_SITE_ENV !== "production"` or when `isDemo` content is published.
- Structured data (JSON-LD, rendered via a safe `<script type="application/ld+json">` component with serialization that escapes `<`):
  - `RealEstateAgent`/`Organization` on home and contact — **only with supplied name, address, phone, URL, logo**; omit unknown fields.
  - `BreadcrumbList` on inner pages.
  - `RealEstateListing`/`Offer` on property details (verified data only).
  - `FAQPage` on `/faqs` (approved FAQs only).
- Semantic HTML: one `<h1>` per page, ordered headings, landmarks (`header`, `nav`, `main`, `footer`, `section` with headings), descriptive link text (no "click here").
- Internal linking: property ↔ similar, categories ↔ catalogue, services ↔ inquiry, projects ↔ properties, footer links.
- Filtered catalogue URLs: canonical points to the unfiltered `/properties` for query-param combinations beyond `page`, except `type`/`purpose` landing filters which MAY be self-canonical; paginated pages self-canonical.
- Clean slugs: lowercase, hyphenated, derived from title + neighbourhood, immutable once published.

---

## 14. Accessibility Standards (WCAG 2.2 AA)

- Semantic landmarks and a "Skip to main content" link.
- Full keyboard operability: nav, drawer, filters, accordions, gallery, lightbox, forms; logical tab order; no keyboard traps outside intentional modal focus traps.
- Visible focus ring (2px+ orange or navy offset ring, ≥3:1 contrast) on every interactive element — never `outline: none` without replacement.
- Dialogs/Sheets: `role="dialog"`/`aria-modal`, labelled, focus moved in and restored, Esc closes.
- Gallery/lightbox: buttons labelled ("Previous image", "Next image", "Close"), live announcement of position, images have meaningful alt.
- Forms: labels, instructions, error association, error summary, no placeholder-as-label, autocomplete tokens.
- Colour contrast: text ≥ 4.5:1 (large text ≥ 3:1); status is never colour-only.
- Target size ≥ 24×24 CSS px minimum, aim for 44×44.
- Reduced-motion and `prefers-contrast` respected where practical.
- Icons: decorative icons `aria-hidden`; icon-only buttons have `aria-label`.
- External links opening new tabs announce it (visually hidden "opens in new tab").
- Result-count and filter changes announced via `aria-live="polite"`.
- Page `<title>` updates per route; route changes manage focus (focus main heading on navigation if needed).
- Tables (spec lists) use `dl`/`dt`/`dd` or proper `th` scope.

---

## 15. Performance Targets

Lighthouse (mobile, production build): **Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 90**. Core Web Vitals targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.

Measures:
- Hero is the only `priority` image; supply `sizes` on every `next/image`; use AVIF/WebP, source images ≤ 2400px wide, quality ~75–80.
- Property images pre-sized (width/height required) to avoid CLS; blur placeholders for large images (generated at build or static `blurDataURL`).
- Fonts via `next/font`, max 2 families, limited weights, `display: swap`, preloaded.
- Lazy-load below-the-fold sections' heavy client components with `next/dynamic` (lightbox, video facade, map embeds, floor-plan viewer).
- Client bundle discipline: avoid shipping Motion to pages that don't need it; keep route-level JS lean; no moment/lodash-style heavy libs; import icons individually.
- Static generation for all marketing routes and detail pages (`generateStaticParams`).
- Videos: never autoplay with audio; use click-to-load embeds; self-hosted video (if any) uses `preload="none"` and a poster.
- Third-party scripts: none by default (analytics deferred until approved).
- Remote image hosts allow-listed in `next.config` only if actually used (e.g. Cloudflare R2/CDN host if the project adopts it — record in decision log).
- Verify with `next build` output and Lighthouse CI/manual runs; record scores in Section 26.

---

## 16. Security & Technical Constraints

- No backend: no databases, no auth, no admin dashboards, no API routes for property management, no payment gateways, no checkout, no server-side form persistence, no fake submission APIs.
- Public integrations only: WhatsApp (`wa.me`), `tel:`, `mailto:`, Google Maps links/embeds, supplied video URLs.
- No secrets in the repo or client bundle. Only non-secret `NEXT_PUBLIC_*` variables (e.g. `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_ENV`). Provide `.env.example`.
- Sanitise all user-entered text before inserting it into a WhatsApp/mailto URL (`encodeURIComponent`); never use `dangerouslySetInnerHTML` except for escaped JSON-LD.
- External links: `rel="noopener noreferrer"`.
- Security headers via `next.config` (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, a sensible CSP allowing YouTube/Vimeo/Google Maps frames if used) — verify they don't break embeds.
- Do not store or log personal data from forms anywhere.

---

## 17. Development Conventions

- TypeScript `strict: true`; **no `any`** (use `unknown` + narrowing); no non-null assertions without a comment; exhaustive `switch` with `never` checks on unions.
- Prefer composition and small focused components (< ~150 lines); pages compose sections only.
- Tailwind: use design tokens (`bg-navy`, `text-orange`, etc. defined in `@theme`); avoid arbitrary values where a token exists; avoid inline `style` except for dynamic CSS variables; use `cn()` (clsx + tailwind-merge) for class composition.
- Server Components by default; client components named by purpose and kept small.
- No duplicated business data; import from `site.ts` and accessors.
- Imports via alias (`@/…`), no deep relative chains (`../../../`).
- Accessibility and responsive behaviour are part of "done" for every component.
- Components handle missing optional data gracefully (no `undefined` text, no empty headings).
- Linting: ESLint (`next/core-web-vitals`, `typescript-eslint`) must pass with zero warnings; Prettier formatting (use the repo's existing config if present).
- Commit hygiene: small, scoped commits; never commit secrets or large unoptimised images.
- Do not modify generated shadcn components beyond theming unless documented.
- Testing: at minimum unit tests for `filterProperties`, `sortProperties`, `parseSearchParams`, `buildWhatsAppMessage`, `formatNaira`, and the data integrity validator (use Vitest only if it is already installed or approved in the decision log); otherwise ensure these are pure and verified via scripted checks.
- Currency formatting: `Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })`; never display a decimal for whole-naira prices, never abbreviate (e.g. "₦85M") for the exact price (abbreviation is allowed only in compact filter helper labels).
- Dates: ISO strings in data, formatted with `Intl.DateTimeFormat("en-NG")` at render.

---

## 18. Component Inventory (minimum)

**Layout:** `Header`, `MobileNav`, `Footer`, `Breadcrumbs`, `PageHero`, `Section`, `Container`, `SkipLink`.
**Animation (`components/animation/`):** `Reveal`, `StaggerGroup`, `PageTransition` (Motion); `GsapReveal3D`, `TiltCard`, `HeroDepth`, `ScrollStory`, `CountUp` (GSAP, see 12.2).
**Shared:** `Logo`, `SectionHeading`, `Reveal`, `StatusBadge`, `DemoBadge`, `EmptyState`, `Placeholder`, `WhatsAppButton`, `CallButton`, `CTABand`, `JsonLd`, `Price`.
**Properties:** `PropertySearchBar` (hero), `PropertyFilters`, `FilterSheet`, `ActiveFilterChips`, `SortSelect`, `ResultCount`, `PropertyGrid`, `PropertyCard`, `PropertyPagination`, `PropertyGallery`, `Lightbox`, `PropertyHeading`, `PropertySpecs` (type-specific renderers), `AmenitiesList`, `FloorPlanViewer`, `VideoEmbed`, `LocationBlock`, `NearbyFacilitiesList`, `BrochureLink`, `PropertyInquiryPanel`, `StickyInquiryBar`, `SimilarProperties`.
**Projects:** `ProjectCard`, `ProjectFilters`, `ProjectGallery`, `ProjectSpecs`.
**Inquiries:** `InquiryForm`, `InquiryDialog`, `InquiryConfirmation`, `useInquiry`, `buildWhatsAppMessage`, `buildWhatsAppLink`, `buildMailtoLink`.
**Content:** `ServiceSection`, `ServiceCard`, `TeamCard`, `TeamProfileDialog`, `TestimonialCard`, `StatsBar`, `FaqAccordion`, `FaqSearch`, `ValueCard`.

Every component documents (in a short TSDoc) its props, states (default/hover/focus/disabled/loading/empty) and accessibility behaviour.

---

## 19. Static Data & Future Backend Readiness

- Accessor layer (`getProperties(query)`, `getPropertyBySlug(slug)`, `getFeaturedProperties(n)`, `getSimilarProperties(p, n)`, `getProjects()`, `getTeam()`, etc.) is the **only** way UI reads data. Signatures are async and return typed results so a future `fetch`/database implementation swaps in without changing callers.
- Query parameters are parsed into a typed `PropertyQuery` object that could later be sent to an API unchanged.
- Types are the contract: if a backend is added, derive its DTOs from these types (or generate Zod schemas from them).
- Future (NOT now): admin dashboard, property management UI, backend listings, database, inquiry management, availability updates, staff/testimonial/project management. Do not add routes, stubs or UI for these.
- Environment flags (`NEXT_PUBLIC_SITE_ENV`, `site.showDemoLabels`, `site.catalogue.showClosedListings`) are the only switches that differ between dev and production behaviour.

---

## 20. Content Rules (Honesty Policy)

1. Never fabricate: company history, achievements, certifications, statistics, staff names/qualifications, testimonials, completed projects, addresses, phone numbers, prices, coordinates.
2. Prices are exact and supplied. Listings without a verified price MUST NOT be published as complete (set `published: false`/exclude from accessors; the validator fails the build otherwise).
3. Demo content is flagged (`isDemo`), labelled in development, and blocked from production builds (6.4).
4. Stock photography is never captioned or described as a company project.
5. Statistics render only when `verified: true`.
6. Testimonials render only when `approved: true`.
7. Marketing copy uses factual, non-superlative language until claims are substantiated ("best", "No. 1", "guaranteed returns", "100% genuine titles" are prohibited unless the company supplies and approves the claim).
8. Legal/financial statements (title types, returns on investment, payment plans) MUST come from the company; otherwise omit them.
9. Investment content must not promise returns; include a neutral note that listings are subject to inspection and company confirmation where the company approves such wording.
10. **RC number:** the supplied logo prints "RC: 8939520" (a Corporate Affairs Commission registration number). It is company-supplied via the logo, so it may be shown in the footer and Contact page as "RC 8939520" and stored in `site.ts` as `company.rcNumber`. Do not add any other registration, licence, regulator (e.g. ESVARBON), or membership claims unless the company supplies them. Confirm with the company that the RC number is correct and intended for public display.

---

## 21. Explicit Restrictions

The implementation MUST NOT include:
- Shopping cart, checkout, online purchase, payment gateway/collection, transaction processing
- Authentication, user accounts, saved-property accounts, admin dashboards
- Databases, ORMs, API routes, server actions that persist data, fake submission endpoints
- Form success messages implying receipt/storage
- Decorative or non-functional filters, buttons or links
- Duplicated business data across components
- `any` types
- Glassmorphism, heavy gradients, oversized rounded cards, cartoon icons
- Unverified claims, invented company data, invented coordinates
- Unnecessary dependencies or replacement of working existing dependencies
- Autoplaying media with sound; layout-shifting animations
- WebGL/`three.js`/react-three-fiber or any 3D library other than GSAP-driven CSS 3D transforms
- Scroll-hijacking, smooth-scroll libraries, or 3D effects in the areas excluded by 12.2
- Animating one element with both Motion and GSAP
- Placeholder links (`href="#"`) shipped as final

---

## 22. Implementation Order

1. **Audit & foundations:** complete Section 2; confirm tokens, fonts, `@theme`, shadcn primitives, `cn`, `site.ts`, `nav.ts`, types, `.env.example`.
2. **Data layer:** types → demo datasets (flagged) → accessors → integrity validator.
3. **Layout shell:** header, mobile nav, footer, WhatsApp button, breadcrumbs, 404/error/loading.
4. **Utilities:** `formatNaira`, query parsing/filtering/sorting/pagination, WhatsApp builders (+ tests).
5. **Property features:** card, grid, filters, catalogue page, detail page (gallery, lightbox, specs, etc.), similar properties.
6. **Inquiry system:** schemas, form, confirmation flow, dialogs, wire all CTAs.
7. **Home page** sections.
8. **Remaining pages:** services, projects (+detail), about, team, testimonials, FAQs, contact.
9. **SEO:** metadata, sitemap, robots, JSON-LD.
10. **Polish:** motion pass, responsive pass, accessibility audit, performance audit, content placeholder audit.
11. **Acceptance review** against Section 23.

---

## 23. Acceptance Criteria

The project is complete only when ALL are true:

**Pages & routing**
- [ ] All ten main pages exist and work: `/`, `/properties`, `/properties/[slug]`, `/projects`, `/about`, `/services`, `/team`, `/testimonials`, `/faqs`, `/contact` (plus `/projects/[slug]` and custom 404)
- [ ] Global and mobile navigation work; active states correct; breadcrumbs correct

**Properties**
- [ ] Estates/developments render as parent groups with their own child property listings on the homepage
- [ ] Each estate detail page shows its own overview and associated listings
- [ ] Each child listing's View Details link opens that exact listing's unique `/properties/[slug]` page
- [ ] Estate filter works in the catalogue and preserves the estate slug in the URL
- [ ] Estate/property relationships pass integrity validation; unpublished or unverified records are not exposed
- [ ] Catalogue renders structured listings from typed static data
- [ ] Keyword search works by name, location and reference ID
- [ ] Every filter works (type, purpose, location, min/max price, bedrooms, bathrooms, status, featured) and combinations behave per 8.2.1
- [ ] Sorting works (newest, lowest price, highest price)
- [ ] Filters sync to URL; shared URL reproduces the same results; Clear all works; chips and result count correct
- [ ] Pagination works; empty state works; mobile filter sheet works
- [ ] Availability statuses display correctly and are distinguishable; sold/rented have no misleading inquiry/inspection actions
- [ ] Detail pages show all available information; omitted optional data leaves no empty UI
- [ ] Land listings show no bedroom/bathroom UI; commercial specs render correctly
- [ ] Gallery + lightbox work with keyboard and touch; videos and floor plans work when supplied; brochure downloads work when supplied and are absent otherwise
- [ ] Maps/links use verified location data only; no invented coordinates
- [ ] Similar properties work

**Content & services**
- [ ] All eight services complete with working inquiry CTAs
- [ ] Team structured correctly; testimonials displayed correctly (approved only); FAQs support search, category filter and accordion
- [ ] Projects show statuses correctly; illustrative content is never presented as real

**Inquiries**
- [ ] Contact and inquiry forms validate correctly (all five types)
- [ ] WhatsApp handoff works with correct prefilled messages; inspection requests generate appropriate messages
- [ ] No false success states; fallbacks to call/email available
- [ ] Floating WhatsApp button works on mobile and desktop and uses the configured number

**Quality**
- [ ] Fully responsive across the test widths in Section 10; no horizontal scroll
- [ ] SEO metadata, canonical, OG, sitemap, robots and JSON-LD implemented per Section 13
- [ ] Accessibility requirements met (Section 14); axe/Lighthouse accessibility ≥ 95
- [ ] Lighthouse: Performance ≥ 90, Best Practices ≥ 95, SEO ≥ 90 on key pages (home, catalogue, detail)
- [ ] Images optimised with proper alt text, sizes and lazy loading
- [ ] `prefers-reduced-motion` respected by both Motion and GSAP (no 3D, scrub or pin; content fully visible)
- [ ] GSAP is imported only from `components/animation/`; all tweens/triggers are scoped via `useGSAP` and clean up on unmount
- [ ] GSAP 3D effects work only where permitted in 12.2; mobile uses simple reveals; no CLS from ScrollTrigger pins; in-page anchors still work
- [ ] Page content is readable with JavaScript disabled or GSAP failing to load
- [ ] TypeScript strict passes with zero `any`; ESLint zero warnings; production build succeeds
- [ ] Demo-content guard prevents shipping demo data as real
- [ ] No fake company claims; no online purchase or payment functionality; no backend
- [ ] Every control, link, form, filter, accordion, gallery and navigation element performs its advertised action

---

## 24. Outstanding Content Register

Track every missing item here. Remove a line only when the company has supplied and approved the content.

| # | Item | Needed for | Status |
|---|---|---|---|
| 1 | Standalone company logo: not present in the repository; only the full-page UI reference is available. Needed: approved logo lockup, transparent SVG/PNG, an icon-only mark (favicon/app icon), and a white/reversed version for dark backgrounds | Header, footer, favicon, OG | Pending; use text-only identity until supplied |
| 2 | Official brand hex values (logo sampled ≈ navy `#0A2A68`, orange `#F7700A`; brief tokens `#062559` / `#DE6C1F` in use) | Design tokens | Pending confirmation |
| 3 | Office address and Google Maps link/embed | Contact, footer, structured data | Pending |
| 4 | Phone number(s) | Contact, footer, CTAs | Pending |
| 5 | WhatsApp number (international format) | All inquiry flows | Supplied; configured in `lib/config/site.ts` |
| 6 | Business email | Contact, mailto fallback | Pending |
| 7 | Operating hours (incl. Sundays/holidays) | Contact, inspection time options | Pending |
| 8 | Social media URLs | Footer, contact | Pending |
| 9 | Company introduction, story, mission, vision, values | About, home | Pending |
| 10 | Approved selling points ("Why choose us") | Home, About | Pending |
| 11 | Verified company statistics | Home stats | Pending |
| 12 | Service descriptions, benefits and imagery (8 services) | Services page | Pending |
| 13 | Verify the 11 flyer-derived estates and 40 advertised property categories in Section 6.7: price basis, current price, availability, unit/plot size, building status, title/approval wording, payment terms, promo validity, images and exact address | Estate groups, catalogue/detail | Flyer inventory transcribed; company verification pending |
| 14 | Approved estate/development descriptions, photos, highlights, development status and estate-to-listing relationships | Estate/project pages and homepage groups | Pending |
| 15 | Team member details and photos | Team | Pending |
| 16 | Approved testimonials (+ photo consent) | Testimonials | Pending |
| 17 | FAQ answers approved by the company | FAQs | Pending |
| 18 | Decision: keep sold/rented listings visible? | Catalogue config | Pending |
| 19 | Decision: is email required on forms? | Inquiry forms | Pending |
| 20 | Hero headline/intro copy approval | Home | Pending |
| 21 | Confirmation of "Option A" hero reference artwork/layout | Home hero | Reference image received; owner requested it be used as the UI build reference |
| 22 | Production domain / `NEXT_PUBLIC_SITE_URL` | SEO | Pending |
| 23 | Brochure PDFs, floor plans, videos (per property) | Detail pages | Pending |
| 24 | Whether company wants analytics (and which) | Performance/SEO | Pending |
| 25 | Confirmation that RC 8939520 should be shown publicly (printed on the logo) | Footer, Contact | Pending confirmation |
| 26 | Confirmation of tagline styling: logo shows "…Where Dreams Find a Home" (leading ellipsis); brief uses "Where Dreams Find a Home". Live text uses the brief's version unless told otherwise | Hero, footer, metadata | Pending |
| 27 | Real hero photography (2–3 approved architectural/property images); temporary hero art is illustrative and must be replaced before representing actual listings | Home hero carousel | Pending; use clearly identified placeholders |
| 28 | Approved project imagery and status details beyond the owner-selected featured bungalow photo | Homepage portfolio section | Pending; keep estate flyer details unverified |
| 29 | Approved contact hero photograph, exact office address/map pin, phone, email, hours, and social links | Contact page | Hero art is illustrative; city-level Abuja map, WhatsApp, and Abuja/FCT region are configured |

---

## 25. Decision Log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-07 | Model estates/developments as parent records with multiple child property listings; each child listing has its own detail URL | Owner clarified that homepage content is grouped by estate/project, while each individual property listing opens its own details page |
| 2026-12-06 | Include FAQs in primary navigation | Owner requested the header navigation match the supplied reference |
| _fill in_ | Pagination via URL, not infinite scroll | Shareable, SEO-friendly, accessible |
| _fill in_ | Property `attributes` split by type via discriminated union | Type-safe conditional rendering |
| _fill in_ | Accessors are async from the start | Painless future backend swap |
| 2026-12-06 | Use Cormorant Garamond for display headings and Inter for body/UI, both via `next/font` | Luxury editorial direction; limits the site to two font families |
| 2026-12-06 | Install `motion` and import from `motion/react` | No motion package was present; required for the requested menu transitions |
| 2026-12-06 | Use Embla React with Fade and Autoplay plugins; include a visible pause/play control and disable autoplay for reduced motion | Owner requested a fading hero carousel; accessibility requires motion control |
| 2026-12-06 | Initial GSAP use was limited to the mobile menu toggle icon; later homepage image reveals are isolated in an animation wrapper, while Motion owns tab state transitions | Keep each library scoped to distinct elements and respect reduced-motion preferences |
| 2026-12-06 | GSAP 3.15.1 license checked at [gsap.com/standard-license](https://gsap.com/standard-license): Standard "No Charge" license permits commercial website/app use; visual animation-builder uses are restricted | Verified against the official license page, last modified 2025-05-30 |
| 2026-12-06 | Use three explicitly illustrative SVG hero placeholders in `public/images/hero/` until approved real photography is supplied | Owner requested placeholder image names to replace later; avoids reusing the full-page mockup as a background |
| 2026-12-06 | Keep the available full-page reference image unchanged and use it only as a visual reference | It contains embedded navigation, copy and controls and is not a clean hero photograph or logo |
| 2026-12-06 | Add GSAP (`gsap`, `@gsap/react`, ScrollTrigger) for scroll-driven and CSS-3D animation; Motion keeps UI-state transitions | Requested by project owner; licence details are recorded below |
| 2026-12-06 | "3D" = CSS 3D transforms via GSAP only; no WebGL/three.js | Keeps bundle small, protects performance targets and Luxury Editorial restraint |
| 2026-12-06 | shadcn/ui already initialised; add components individually, do not re-init | Per project owner |
| 2026-12-06 | Non-home headers use solid white; home uses the transparent hero overlay requested by the owner, with its typographic lockup on a white plate | Matches the supplied reference while preserving contrast and the logo-on-white rule |
| 2026-12-06 | Keep hero copy fixed while Embla fades only the background images; include the four-field property search and four-item trust strip shown in the reference | Explicit follow-up direction from the owner |
| 2026-12-06 | Primary CTA fill = `orange-700 #B8530F` with white text; `#DE6C1F` for large text/accents | `#DE6C1F` with white is 3.35:1 (fails AA) |
| 2026-12-06 | Keep brief colour tokens; expose logo orange `#F7700A` as decorative-only token | Logo orange is brighter than brief's |
| 2026-12-06 | Show RC 8939520 in footer/contact (pending company confirmation) | Printed on supplied logo |
| 2026-12-07 | Initial decision to keep the homepage estate tabs empty was superseded by the owner's explicit approval to show the flyer-derived previews described below | Owner requested the categories from 6.7; homepage cards remain labeled unverified and do not publish catalogue or detail records |
| 2026-12-07 | Show all 40 Section 6.7 flyer categories as clearly labeled unverified homepage preview cards; use unique replaceable image paths with a visible fallback until photos are supplied | Owner explicitly authorized this homepage-only exception; catalogue/detail publication remains blocked pending verification |
| 2026-12-07 | Build the homepage estate tab and card layout with Tailwind utilities; keep estate-specific CSS out of `app/globals.css` | Owner requested Tailwind-only section styling and the existing design tokens are available in Tailwind v4 |
| 2026-12-18 | Add an Embla carousel of all 11 estates with each estate's name, supplied location, and one associated listing image; cards link to `/properties?estate=[estate-slug]` | Owner requested an estates-only homepage carousel, not listing cards, with a filtered destination |
| 2026-12-18 | Allow the estate-filtered `/properties?estate=[estate-slug]` route to display only that estate's flyer-derived listings with prominent unverified disclosures; show an estate chooser when no valid estate is selected | Owner approved this extension to the earlier homepage-only flyer preview rule; no unfiltered catalogue is authorized |
| 2026-12-19 | Redesign the `/properties` estate chooser as an image-led editorial grid, using each estate's first associated flyer image and labeling it illustrative | Owner requested a more distinctive browse-by-estate page with a picture on every card; flyer images are not verified estate photography |
| 2026-12-18 | Use `/properties`, `/#explore-estates`, and a prefilled WhatsApp inspection inquiry for the homepage CTA | No contact or inspection inquiry route exists yet; the message requests next steps and does not claim an inspection is booked |
| 2026-12-19 | Render one responsive site footer from the root layout; keep unconfirmed contact/social details development-only and link only supported destinations | Consistent site shell without invented information or dead category links; cache the footer year for static rendering |
| 2026-12-19 | Build the homepage portfolio showcase from available estate cards, use `/project.jpg` as a full-section background, and use the owner-selected detached bungalow photo for its featured card | No verified project records or project statuses exist; preserve the supplied layout without inventing completed developments |
| 2026-12-19 | Build `/contact` to follow the owner-supplied contact hero reference; use only configured contact actions and an illustrative existing property image; prepare inquiries for WhatsApp without a fake submit | The reference specifies a left-side contact hero and right-side message card; office phone, email, hours, and street address remain unconfirmed |
| 2026-12-19 | Add a React Leaflet map centered on the OpenStreetMap city-level Abuja result, without an office marker, until the exact office location is confirmed | Gives the contact page geographic context without presenting an unverified office location as fact |
| 2026-12-19 | Add `react-leaflet`, `leaflet`, and `@types/leaflet` for the owner-requested interactive contact map | No map library was installed; Leaflet's OSM tile layer is the requested map UI, with attribution |
| 2026-12-19 | Show an approximate locality map on each estate listing detail page, using static OpenStreetMap district results only where they are reliable; otherwise show the broader Abuja region without a marker | The owner requested location maps; flyer-derived locations do not identify exact plot/property coordinates, so map markers must not imply a verified property site |

---

## 26. Audit & Verification Log (to be filled by the implementing agent)

| Check | Result | Date |
|---|---|---|
| Section 2 audit completed | Yes; findings and conflicts recorded above | 2026-12-06 |
| Homepage estate previews | 11 estate groups, 40 unique flyer listing IDs, 40 unique replaceable image paths; images pending | 2026-12-07 |
| Explore estates carousel and filtered route | Passed; homepage renders all 11 estate cards; `/properties?estate=city-view-residence` returns only that estate's listings; invalid or absent estate shows estate chooser | 2026-12-18 |
| Targeted ESLint and `next build` for estate carousel/filter | Passed | 2026-12-18 |
| Homepage CTA | Passed; targeted ESLint, production build/TypeScript check, and `git diff --check` | 2026-12-18 |
| Shared footer and root-layout integration | Passed; targeted ESLint, production build/TypeScript check, and `git diff --check` | 2026-12-19 |
| Homepage portfolio section | Passed; targeted ESLint, production build/TypeScript check, and diff check; featured bungalow image is available | 2026-12-19 |
| Homepage portfolio background image | Passed; targeted ESLint and `git diff --check` | 2026-12-19 |
| Contact hero page | Passed; targeted ESLint, production build/TypeScript check, visual desktop/mobile check, investment inquiry handoff and no horizontal overflow at 375px; WhatsApp float hides over the form | 2026-12-19 |
| Contact map | Passed; React Leaflet rendered OSM tiles and attribution, no unconfirmed office marker; no horizontal overflow at 375px | 2026-12-19 |
| Estate listing location maps | Passed targeted ESLint, production build/TypeScript check, and `git diff --check`; browser preview was not run | 2026-12-19 |
| Browse-by-estate page redesign | Passed targeted ESLint, Webpack production build/TypeScript check, and `git diff --check`; Turbopack build hit a memory-allocation crash, so Webpack was used for the successful build; browser preview was not run | 2026-12-19 |
| Data integrity validator passes | Pending; catalogue/property data layer not yet implemented | 2026-12-07 |
| `tsc --noEmit` | Passed via `next build` TypeScript check | 2026-12-07 |
| ESLint | Passed with one pre-existing warning in the WhatsApp button | 2026-12-07 |
| `next build` | Passed | 2026-12-07 |
| Lighthouse (home / catalogue / detail, mobile) | Not run | |
| axe accessibility scan | Not run | |
| Manual keyboard pass | Not completed | |
| Manual responsive pass (widths in Section 10) | Partial visual check only; full breakpoint pass not run | 2026-12-06 |
| Placeholder/demo audit | Hero art remains illustrative; flyer previews are labeled unverified; missing property images have a "Photo pending" fallback | 2026-12-07 |

---

*End of AGENT.md. Update the repository audit, verification log, outstanding content register and decision log whenever implementation or approved company information changes.*
