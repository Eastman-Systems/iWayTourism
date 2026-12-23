# CLAUDE.md — iWay Tourism Project Instructions

This file is the single source of truth for Claude Code working on this project. Read it fully before any implementation.

---

## Project Summary

Static 27-page travel agency website. Astro + Tailwind CSS + Preact islands + Firebase Hosting + Cloud Functions. All content pre-authored as JSON in `src/content/`. All architecture decisions locked — see HANDOFF.md for the full spec.

---

## Critical Rules

1. **No package additions without approval.** Do not install any npm package, Astro integration, or utility library not explicitly listed in the stack. If you think something is needed, stop and ask.

2. **No content modifications.** The JSON files in `src/content/` are authored content. Do not rewrite, rephrase, reorder, or "improve" any text. Consume them as-is in templates.

3. **No architecture changes.** Component names, file paths, URL structures, schema mappings, and linking strategy are locked. If you encounter ambiguity, ask — do not fill gaps with assumptions.

4. **REPLACE: markers are intentional.** Content files contain `REPLACE:` prefixed values where real business data is needed. Render them as-is in development. Do not substitute placeholder data.

5. **Mobile-first is non-negotiable.** Every CSS rule starts at mobile and scales up via breakpoints. No desktop-first patterns. No `max-width` media queries. Container Queries on card components.

6. **Core Web Vitals are a deploy gate.** LCP < 2.5s, CLS < 0.1, INP < 200ms. Lighthouse CI blocks deployment if any metric is "poor". Test before every PR.

---

## Tech Stack (Locked)

```
Astro (latest stable)
Tailwind CSS + @tailwindcss/container-queries
Preact (for interactive islands only)
Firebase Hosting + Cloud Functions (Node.js 20)
Nodemailer (Gmail SMTP)
Google Analytics 4 (minimal gtag.js, no GTM)
```

---

## Key File Locations

| What | Where |
|---|---|
| Content JSON files | `src/content/` |
| Zod schemas | `src/content/config.ts` |
| Global business data | `src/content/common.json` |
| Schema templates | `src/content/schema-templates/` |
| Astro components | `src/components/` |
| Preact islands | `src/components/islands/` |
| Page routes | `src/pages/` |
| Schema builder utility | `src/utils/schema-builder.ts` |
| Navigation config | `src/config/navigation.ts` |
| Cloud Function | `functions/src/index.ts` |
| Firebase config | `firebase.json` + `.firebaserc` |
| CI/CD | `.github/workflows/deploy.yml` |

---

## Implementation Order

Follow this sequence. Complete each step before moving to the next.

### Phase 1: Scaffold
1. Initialize Astro project
2. Install dependencies: Tailwind, Preact integration, container-queries plugin
3. Create full directory structure (see HANDOFF.md §5)
4. Configure `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`
5. Set up `global.css` with CSS custom properties for colors, font-face declarations
6. Place all content JSON files in `src/content/`

### Phase 2: Foundation
7. Implement `config.ts` (Zod schemas — file is pre-authored, just place it)
8. Implement `schema-builder.ts` utility
9. Implement `types.ts` with shared TypeScript interfaces
10. Implement `navigation.ts` config

### Phase 3: Layout & Navigation
11. BaseLayout.astro (with SEOHead, global schema injection)
12. SEOHead.astro
13. Header.astro + Logo.astro + NavMenu.astro + MobileMenu.astro
14. Footer.astro + FooterNav.astro + FooterContact.astro + FooterSocial.astro
15. SiloLayout.astro (extends BaseLayout)
16. Breadcrumb.astro
17. SiloSidebar.astro
18. SchemaBlock.astro

### Phase 4: Content Components
19. QuickAnswer.astro
20. FAQAccordion.astro (native `<details>/<summary>`)
21. PackageCard.astro (Container Query)
22. VehicleCard.astro (Container Query)
23. TestimonialCard.astro (Container Query)
24. AttractionCard.astro (Container Query)
25. TeamMemberCard.astro
26. ItineraryDay.astro + ItineraryStop.astro
27. PracticalInfo.astro
28. PriceBadge.astro
29. HighlightsList.astro
30. CrossSellCTA.astro

### Phase 5: Conversion Components
31. StickyFooterCTA.astro
32. DesktopSidebarCTA.astro
33. LeadCaptureForm.tsx (Preact) + FormStep, FormField, FormSuccess

### Phase 6: Pages
34. Homepage (index.astro)
35. About Us, Fleet, Contact, Reviews, Terms (explicit .astro files)
36. Local Tours pillar (local-tours/index.astro)
37. Local Tours dynamic spoke (local-tours/[slug].astro)
38. International Tours pillar (international-tours/index.astro)
39. International Tours dynamic spoke (international-tours/[slug].astro)
40. Budget Calculator (tools/budget-calculator.astro) + BudgetCalculator.tsx
41. 404 page

### Phase 7: Backend & Config
42. Cloud Function (functions/src/index.ts)
43. firebase.json
44. .firebaserc
45. robots.txt
46. GitHub Actions workflow (deploy.yml)

---

## Coding Standards

### Astro Components
- Semantic HTML5 elements (`<article>`, `<section>`, `<nav>`, `<aside>`, `<main>`, `<header>`, `<footer>`)
- No div soup — every container must have a semantic or ARIA role justification
- Props typed with TypeScript interfaces (define in the component frontmatter or import from types.ts)
- Use Astro's built-in `<Image>` component where possible for automatic optimization attributes
- Template guards: check for optional data before rendering (e.g., `{faqs && faqs.length > 0 && ...}`)

### Tailwind CSS
- Mobile-first: default styles are mobile, `sm:`, `md:`, `lg:`, `xl:` scale up
- Container Queries: `@container` on card wrapper, `@[size]` utilities on card internals
- No `@apply` in component styles — use utility classes directly in markup
- Color values via CSS custom properties: `text-[var(--color-primary)]` or define in Tailwind config `extend.colors`
- Minimum body text: 16px (1rem)
- H1 fluid size: `clamp(1.75rem, 4vw, 2.5rem)` or equivalent Tailwind arbitrary value
- `gap` on all flex/grid containers — no margin-based spacing between children
- `prefers-reduced-motion` media query respected for any animation/transition

### Preact Islands
- `.tsx` extension
- Default export (functional component)
- Use Preact signals or useState — no external state management
- `client:visible` loading directive by default
- `client:load` only on the Contact page LeadCaptureForm (form is above fold)
- Total JS budget across all islands: <10KB

### Schema (JSON-LD)
- All schema output via SchemaBlock.astro
- One `<script type="application/ld+json">` per schema block (multiple blocks per page are fine)
- Global schemas (Organization, WebSite) injected by BaseLayout
- Page-level schemas constructed by schema-builder.ts from page data + common.json + templates
- Component-level schemas (Review, Person, Offer, Question) emitted by individual components
- Validate all output with Google Rich Results Test before merge

### Accessibility
- Every `<img>` has a descriptive `alt` attribute (provided in JSON data)
- Every interactive element is keyboard-accessible
- FAQAccordion uses native `<details>/<summary>` — no custom JS
- MobileMenu has focus trap and escape-to-close
- Color contrast meets WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text)
- ARIA landmarks on all major sections
- Skip-to-content link in BaseLayout

---

## Common Pitfalls to Avoid

- **Do not use `<img>` without width and height.** CLS penalty.
- **Do not add GTM.** GA4 loads via minimal gtag.js async script only.
- **Do not use CSS animations without `prefers-reduced-motion` guard.**
- **Do not use `max-width` media queries.** Mobile-first means `min-width` only.
- **Do not inline large SVGs.** Use external SVG files in `public/images/`.
- **Do not add React.** Islands use Preact. The integration is `@astrojs/preact`.
- **Do not modify content JSON files.** Consume them exactly as authored.
- **Do not hardcode the Cloud Function URL.** Use environment variable or Firebase config.
- **Do not skip the Lighthouse CI step in the deploy workflow.** It's a quality gate.

---

## Environment Setup

```bash
# Clone and install
git clone <repo-url>
cd iway-tourism
npm install

# Development
npm run dev          # Astro dev server
npm run build        # Production build
npm run preview      # Preview production build locally

# Cloud Function (separate)
cd functions
npm install
npm run serve        # Local function emulator

# Deploy
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy      # Both
```

### Required Environment Variables
| Variable | Where | Purpose |
|---|---|---|
| FIREBASE_TOKEN | GitHub Secrets | CI/CD deployment auth |
| GMAIL_USER | Firebase Functions config | SMTP sender address |
| GMAIL_APP_PASSWORD | Firebase Functions config | Gmail App Password |

Set function config:
```bash
firebase functions:config:set gmail.user="address@gmail.com" gmail.password="app-password"
```

---

## Testing Checklist (Before Every PR)

- [ ] `astro check` passes with zero errors
- [ ] `astro build` completes successfully
- [ ] All pages render correctly at 375px (mobile), 768px (tablet), 1280px (desktop)
- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 95
- [ ] LCP < 2.5s on all pages
- [ ] CLS < 0.1 on all pages
- [ ] All JSON-LD validates in Google Rich Results Test
- [ ] All internal links resolve (no 404s)
- [ ] LeadCaptureForm submits successfully to Cloud Function
- [ ] MobileMenu opens/closes, traps focus, responds to Escape key
- [ ] FAQAccordion expands/collapses with keyboard
- [ ] All images have explicit width/height and lazy loading (except hero)
- [ ] No console errors in browser dev tools

---

## Current Status — Session Handoff (2026-05-08)

> This section is updated at the end of each working session so the next Claude instance can resume without re-reading the full conversation history.

### Repository
| Item | Value |
|---|---|
| Remote | `git@github.com:Eastman-Systems/iWayTourism.git` |
| Branch | `main` |
| Local path | `/Users/unkn0wn/workspace/source_codes/2026/iWay/iway-tourism` |
| Live URL | `https://iwaytourism.com` (main address; `https://iway-tourism.web.app` serves the same pages) |
| Firebase project ID | `iway-tourism` |
| Dev server | `npm run dev -- --port 4399` (port 4321 occupied by another project) |
| SSH key for GitHub | `~/.ssh/eastman-github` (ED25519, no passphrase) |

### Deploy command (hosting only — NEVER functions unless explicitly asked)
```bash
npm run build && firebase deploy --only hosting
```

### What is complete
- [x] All 28 pages build and deploy cleanly (`astro build` zero errors)
- [x] OG images: 22 missing files generated; `common.json` URL fixed (`https://iway-tourism.web.app`)
- [x] `international-tours/_pillar.json` ogImage path fixed (`intl-tours-og.webp`)
- [x] Hero images: generated for all 18 tour spoke pages that were missing them
- [x] Team portrait photos on **Contact** and **About Us** pages (`variant="portrait"`)
  - Images: `public/images/team/staalin-prakash.webp`, `maria-glatson.webp`, `bismi-saigh.webp`
  - Real names: STAALIN PRAKASH G S, MARIA GLATSON G, BISMI SAIGH S
- [x] `ItineraryStop.astro` redesigned — 9:16 portrait layout:
  - **Mobile**: full-width 9:16 image, title + duration overlaid via bottom gradient (`from-black/75 via-black/30 to-transparent`), description + tip below
  - **Desktop**: `sm:w-[360px] sm:shrink-0` image, `sm:aspect-auto` (height scales from natural ratio), `sm:flex-1` text column beside it, no card chrome
- [x] `ItineraryDay.astro` stop list: `flex flex-col gap-3` on mobile, `border-l-2 border-primary/20 divide-y` on desktop
- [x] 4 itinerary stop images added for `trivandrum-kanyakumari-3-days`:
  - `public/images/local/vivekananda-rock.jpg`
  - `public/images/local/Vattakottai-Fort.jpg` ← note capital V in filename
  - `public/images/local/thirparappu-falls.jpg`
  - `public/images/local/mathur-aqueduct.jpg`
- [x] `.firebaserc` project ID set (`iway-tourism`)
- [x] `firebase.json` CSP Cloud Function URL placeholder fixed
- [x] `.gitignore` updated (excludes `functions/lib/`, `.firebase/`, `.claude/`, `public/images/team/*.png`)
- [x] GitHub remote configured and all changes pushed to `main`

### What is pending (next session pick up here)
1. **5 more stop images for `trivandrum-kanyakumari-3-days`** — user will provide as JPG, drop into `public/images/local/` with these exact filenames:
   - `padmanabhaswamy-temple.jpg`
   - `napier-museum.jpg`
   - `poovar-backwaters.jpg`
   - `padmanabhapuram-palace.jpg`
   - `suchindram-temple.jpg`
   After user drops files: rebuild and deploy.

2. **Remaining tour spoke pages need itinerary stop images** — 8 local + 10 international tour pages. Each page's JSON has `image` fields in each stop entry pointing to `public/images/local/` or `public/images/destinations/`. Images need to be sourced and added.

3. **Client to confirm the placeholder replacements (2026-12-19)** — all `REPLACE:` markers in `src/content/` are filled. `REVIEW-placeholders.md` lists what the client still has to confirm. Client reviews are empty on purpose: the homepage and Reviews sections stay hidden until real ones are added. Never invent reviews. Remaining markers are config only: GA4 ID (`BaseLayout.astro`), Gmail fallbacks (`functions/src/index.ts`), CI project ID (`deploy.yml`).

4. **Firebase Blaze plan** — Spark plan blocks Cloud Functions (Cloud Build API). Upgrade project to Blaze to enable `firebase deploy --only functions` and the Gmail SMTP contact form.

5. **Gmail SMTP credentials** (after Blaze upgrade):
   ```bash
   firebase functions:config:set gmail.user="address@gmail.com" gmail.password="app-password"
   firebase deploy --only functions
   ```

6. **Lighthouse audit** — run before any PR/final delivery. Targets: Performance > 90, Accessibility > 95, LCP < 2.5s, CLS < 0.1.

### Key image path conventions
| Type | Directory | Format | Dimensions |
|---|---|---|---|
| OG images | `public/images/hero/` | WebP | 1200×630 |
| Hero images | `public/images/hero/` | WebP | 800×451 |
| Team portraits | `public/images/team/` | WebP | 800×1067 (3:4) |
| Local stop images | `public/images/local/` | JPG | original (do not resize) |
| Destination thumbnails | `public/images/destinations/` | WebP | various |

### Finished job: SEO and speed fixes (2026-12-23)
User approved: "yes, make the remaining fixes and deploy to production". Branch `content/fill-placeholders`, PR 1.
- [x] Bali, Dubai, Thailand, Singapore-Malaysia: prices in titles and descriptions match the page
- [x] Five hero photos (about, contact, fleet, reviews, budget calculator) compressed, new file names
- [x] Full-size staff PNGs moved from `public/images/team/` to `originals/team/` (git-ignored, only copies: never delete)
- [x] Structured-data logo and web manifest names fixed
- [x] `public/llms.txt` added
- [x] Checked, deployed (hosting only, account support@eastmansystems.com) and verified live from f52b86d
- Left over: CI Lighthouse still fails narrowly on LCP (contact 2.6s, about 3.2s, fleet 3.4s; limit 2.5s) and on the 404 page (accessibility 0.93, performance 0.85). YouTube and Google links are dead; the client must supply them.

### Recent commits
```
94ea5a7 feat: add local attraction WebP images for trivandrum-kanyakumari route
772d945 feat(ItineraryStop): widen desktop image to 360px with auto height
f3737e9 feat: redesign ItineraryStop to 9:16 portrait with mobile gradient overlay
6e28a4d Add missing hero images for all tour spoke pages
4561c56 Add GitHub remote, team portraits, OG images, Firebase config
```
