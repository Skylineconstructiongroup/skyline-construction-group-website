# Skyline Construction Group — Website 5.0

A premium, dark, architectural rebuild of the Skyline Construction Group site (dak- & gevelrenovatie). Cinematic WebGL hero, momentum smooth-scroll, pinned horizontal storytelling, interactive service modules, an editorial project portfolio with a before/after slider, a multi-step offerte/dakcheck wizard, and a context-aware custom cursor — built to feel like an Awwwards site while radiating trust for a construction audience.

All business content (services, stats, reviews, contact details) is taken from the live site **skylineconstructions.nl**.

## Stack
Next.js 14 (App Router, RSC) · TypeScript · Tailwind CSS · Framer Motion · GSAP + ScrollTrigger · Lenis · React Three Fiber / Three.js.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Pages
```
/                      Home — WebGL hero, stats, signals, services, subsidy,
                       pinned process scroll, projects, pillars, reviews, CTA
/diensten              All 7 services (real Skyline services)
/diensten/[slug]       Service detail (static params + metadata)
/projecten             Filterable project portfolio
/projecten/[slug]      Cinematic project detail + before/after slider
/werkwijze             Pinned horizontal 4-step process
/over-ons              Story + stats + value pillars
/spoed                 Emergency / leak fast-contact page
/contact               Multi-step offerte & gratis-dakcheck wizard
/vacatures  /nieuws    Careers & news (complete, editable)
```

## Structure
```
app/                   Routes + SEO (robots.ts, sitemap.ts, JSON-LD RoofingContractor)
components/
  providers/           SmoothScroll (Lenis + GSAP sync, reduced-motion aware)
  ui/                  Cursor, MagneticButton, RevealText, Counter
  layout/              Navbar (hide-on-scroll), Footer, FloatingActions (WhatsApp/call)
  three/               SkylineScene — wireframe skyline + particles reacting to pointer
  sections/            Hero, Stats, Signals, ServicesShowcase, SubsidyBanner,
                       ProcessScroll, ProjectsPreview, Pillars, Testimonials, CTA,
                       ServiceCard, ProjectCard, ProjectsGrid, BeforeAfter,
                       QuoteWizard, PageHero
lib/                   site.ts (real contact/nav), data.ts (services/projects/reviews),
                       types.ts, utils.ts
```

## Design system
Light, professional, minimalist — **anthracite + white** house style. Tailwind tokens (named by usage): `void` warm-white page background, `anthracite` alternating band, `steel` white cards, `concrete` borders, `fog`/`mist` grey text, `chalk` near-black primary text, `copper` = anthracite CTA accent, `sky` neutral dark-slate. Type pairs **Space Grotesk** (headlines) with **Inter** (body). Light glass + faint blueprint-grid utilities. Everything respects `prefers-reduced-motion`; the custom cursor falls back to native on touch.

## Logo
The official Skyline logo is in `public/logo.png` (trimmed, transparent background) with a white variant `public/logo-white.png` for dark surfaces. Use it via `components/ui/Logo.tsx` (`<Logo />` or `<Logo variant="white" />`). To replace, drop a new file at the same paths.

## Before you launch — important notes
- **Projects are illustrative.** The live site lists no individual projects, so `lib/data.ts` contains representative examples built from Skyline's real service types and testimonials. Replace with genuine project data + your own photography.
- **Images** use Unsplash placeholders (the same ones the current site references). Swap for real Skyline photography via your CDN.
- **The contact/offerte wizard** validates in-browser but does not yet submit anywhere — wire the final step to your email/CRM/webhook endpoint.
- **Copy** was rewritten to a premium register but kept factually aligned with the source (VCA, 10-jaar garantie, ISDE tot €3.250, 4.9/5, 500+ huiseigenaren).

Modular, typed, accessible and SEO-ready — built to extend.
