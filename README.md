# Maharath Digital Studio

Phase 1 public website. Next.js App Router, TypeScript, Tailwind CSS, Lucide and a shadcn-style Button built with Radix Slot and CVA.

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deployment.

## Edit
- `src/lib/site.ts`: business details, navigation and services.
- `src/app/page.tsx`: homepage.
- `src/app/[slug]/page.tsx`: informational pages and metadata.
- `src/components`: reusable layout, cards and WhatsApp enquiry form.
- `src/app/globals.css`: shared styles.

No database, AI, CMS, subscriptions or server-side form delivery is implemented. The enquiry form opens WhatsApp. Projects and jobs have honest empty states; SaaS is upcoming. Verify service offerings and contact details before publishing. The M mark is a temporary text logo. Full shadcn CLI setup is not included. Add more components as needed.
