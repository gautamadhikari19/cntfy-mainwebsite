# Contentify Technology Pvt Ltd - Modern Performance Marketing Website

Production-grade rebuild of [contentify.co.in](https://www.contentify.co.in/) built with Next.js (App Router), TypeScript, Tailwind CSS, and lightweight Canvas 2D data-visualization components.

## Design Philosophy

- **Theme**: Premium Dark-Themed Aesthetic ("Modern, Minimal & Premium")
- **Palette**:
  - Primary Background: `#080B10`
  - Secondary Background: `#0D1118`
  - Card Background: `#111720`
  - Primary Text: `#F5F5F5`
  - Secondary Text: `#9299A5`
  - Accent Gold: `#F5B82E`
  - Borders: `rgba(255, 255, 255, 0.10)`
- **Typography**: Space Grotesk (Headings) + Inter (Body)
- **Visuals**: Abstract golden particle networks, Fibonacci particle sphere, flowing data waves, and glowing telemetry lines built using lightweight 2D Canvas and SVG (sub-116 kB First Load JS, zero heavy 3D WebGL bloat).

## Architecture & Section Modularity

Following the **one file per section** architecture, every section across every page is an isolated component receiving typed content from `/content/*.ts`.

```
app/
  layout.tsx                  // Global fonts, SEO structured data, Header, Footer
  globals.css                 // Design tokens & CSS variables
  page.tsx                    // Home: Composes the 7 homepage sections
  vision/page.tsx             // Why Us
  services/page.tsx           // Services We Offer (all 8 verbatim services)
  case-studies/page.tsx       // Case Studies
  contact-us/page.tsx         // Contact Us
  get-started/page.tsx        // Consultation / Get Started
  privacy-policy/page.tsx     // Verbatim legal policy with table of contents
  not-found.tsx               // 404 handler
  api/
    contact/route.ts          // Zod-validated handler with spam honeypot
    get-started/route.ts      // Zod-validated consultation form handler
    newsletter/route.ts       // Zod-validated newsletter subscription handler
  sitemap.ts                  // Dynamic XML sitemap generator
  robots.ts                   // Search engine crawler instructions
components/
  layout/
    Header.tsx                // Sticky header with gold active indicators
    MobileNav.tsx             // Accessible mobile drawer with focus management
    Footer.tsx                // Global footer with info & newsletter
    NewsletterSection.tsx     // Client newsletter subscription form
  sections/
    home/
      HeroSection.tsx
      ClientLogosSection.tsx
      AboutSection.tsx
      ServicesOverviewSection.tsx
      InsightsSection.tsx
      StatsSection.tsx
      FinalCtaSection.tsx
    why-us/
      MissionSection.tsx
      OurStorySection.tsx
      WhatWeBelieveSection.tsx
    services/
      ServicesHeroSection.tsx
      ServicesGridSection.tsx
    case-studies/
      CaseStudiesIntroSection.tsx
      CaseStudiesGridSection.tsx
    contact/
      ContactIntroSection.tsx
      ContactFormSection.tsx
      VisitUsSection.tsx
    get-started/
      GetStartedSection.tsx
    privacy/
      PrivacyPolicySection.tsx
  visuals/                    // aria-hidden, DPR-capped Canvas 2D visuals
    ParticleNetwork.tsx       // Hero dynamic node network
    ParticleSphere.tsx        // 2D Fibonacci sphere projection
    DataWaves.tsx             // Abstract flow lines
    GlowLines.tsx             // Stats glowing metrics lines
    AnalyticsAbstract.tsx     // Editorial data-dashboard graphics
  ui/
    Button.tsx                // Primary gold, outline, ghost styles
    Container.tsx             // Max-width grid constraint
    SectionHeading.tsx        // Space Grotesk section titles
    ServiceCard.tsx           // Minimal dark cards with gold line icons
    StatCounter.tsx           // Viewport-triggered animated counters
    LogoMarquee.tsx           // 20-partner smooth marquee with play/pause
    EmailObfuscator.tsx       // Scraper-resistant email link
    FormField.tsx             // Accessible form input & textarea
content/                      // Centralized verbatim content
  site.ts                     // Global nav, address, contacts, social links
  home.ts                     // Homepage content
  whyUs.ts                    // Why Us content
  services.ts                 // Services content (all 8 cards)
  caseStudies.ts              // Case studies content
  contact.ts                  // Contact content
  getStarted.ts               // Get Started consultation content
  privacy.ts                  // Privacy policy content
public/
  images/                     // Downloaded & optimized local assets
    partners/                 // 20 partner logos
```

## How to Add or Reorder a Section

1. **Create the section**: Add a new component file inside `components/sections/<page-name>/<NewSection>.tsx`.
2. **Add typed content**: Add necessary copy to the corresponding file in `content/<page-name>.ts`.
3. **Import into `page.tsx`**: In the appropriate `app/<route>/page.tsx`, import your section and place it in the JSX return array in the desired visual order.

## Environment Variables

Create a `.env.local` file for production integrations:

```env
# Optional Webhook Destinations for forms
CONTACT_WEBHOOK_URL=
GET_STARTED_WEBHOOK_URL=
NEWSLETTER_WEBHOOK_URL=

# Optional Analytics
NEXT_PUBLIC_GA_ID=
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Open http://localhost:3000

# Build production bundle
npm run build

# Start production server
npm start
```

## Deployment

Deployable instantly to [Vercel](https://vercel.com):
- Framework Preset: Next.js
- Root Directory: `./`
- Build Command: `next build`
- Output Directory: `.next`
