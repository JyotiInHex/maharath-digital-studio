# Maharath Digital Studio

Independent digital services, development and software studio.

## Development

Use Node.js 20 or newer.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Architecture

- src/app: Next.js App Router, layouts, metadata and routes.
- src/components/home: focused homepage sections.
- src/components/layout: shared footer.
- src/components/motion: reusable Motion animation boundary.
- src/components/ui: reusable UI primitives.
- src/data/pages.ts: informational page content.
- src/lib/site.ts: business information and service catalogue.

Server Components remain the default; interactive navigation, enquiries and animation wrappers use client components. Motion uses short, one-time entrance transitions and respects reduced motion. CSS handles hover interactions and native smooth scrolling. No animation framework beyond Motion is required.

The enquiry form opens WhatsApp; CMS, AI and SaaS billing are not implemented. Verify build and browser behavior before deployment.
