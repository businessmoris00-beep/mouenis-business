# Mouenis Abdeldjalil Sahraoui — Personal Brand Website

Marketing Strategist & Business Consultant — premium single-page site.

## Stack
React 19 + Vite + TypeScript + Tailwind CSS + Framer Motion + Lenis + Lucide Icons.

## Getting started
```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Project structure
```
src/
  components/   # one component per section (Hero, About, Education, Experience,
                # CoreExpertise, Services, WorkProcess, Tools, FAQ, Contact, Footer, Nav)
  data/         # content.ts — all real site copy in one place
  hooks/        # useLenis.ts — smooth scroll setup
  lib/          # motion.ts — shared Framer Motion variants/easing
```

## Content still needed before launch
See `src/data/content.ts` — every `[PLACEHOLDER]` marks copy that must be
supplied before this goes live. Nothing has been invented; these are left
blank intentionally. Open items:

1. Mission / Vision / Approach / Values statements (About section)
2. Contact mechanism — confirm email address and/or LinkedIn URL, and whether
   the contact form should connect to a real backend/email service
3. Work Process steps (currently structural placeholders only)
4. Tools & Software list
5. FAQ questions and answers
6. Final hero introduction line (currently using the "credential-forward" draft)
7. Real domain for canonical URL / sitemap / Open Graph image

## Design system
Dark mode only. Background Dark Graphite `#0C0B10`, Royal Purple `#5B2EBF`,
Violet `#8B5CF6`, Soft Lavender `#D9D2FF`. Display face: Instrument Serif.
Body: Geist. Utility/mono: Geist Mono. No personal photo, no logo, no pricing
anywhere on the site.
