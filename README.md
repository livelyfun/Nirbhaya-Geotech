# Nirbhaya Geotech Engineering Company Pvt. Ltd. — Corporate Website

Corporate geotechnical engineering web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Phase 1 (Current — Client Design Showcase)
- **Pages**:
  - `/` — Architectural Hero, Core Geotechnical Services, 4-Stage Workflow, Featured Case Studies, Central Lab Spotlight, Standards Compliance, and Proposal CTA
  - `/services` & `/services/[slug]` — Detailed geotechnical & drilling service scopes
  - `/projects` & `/projects/[slug]` — Interactive sector-filterable infrastructure case studies
  - `/journal` & `/journal/[slug]` — **Groundwork**, the practice journal: field notes, engineering explainers and project stories
  - `/about` — Company profile, QHSE pillars, and leadership team
  - `/contact` — Proposal / site investigation inquiry form with service pre-selection
- **CMS-Ready Architecture**:
  - All UI components consume strongly typed async repository functions in `src/lib/cms/repository.ts` backed by `src/lib/cms/mock-data.ts`.
  - Media assets render via `src/lib/cloudinary.ts` (`getMediaUrl()`), which uses local `/public` assets in Phase 1 and switches automatically to Cloudinary transformed delivery URLs once `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `publicId` values are configured.

## Local Development

```bash
pnpm install
pnpm dev
```

Build & lint verification:

```bash
pnpm lint
pnpm build
pnpm start
```

## Phase 2 Roadmap (Neon Serverless Postgres + Cloudinary + Admin CMS)
1. Provision Neon Postgres (`@neondatabase/serverless`) with tables for `site_settings`, `services`, `projects`, `articles`, `team_members`, and `inquiries`.
2. Replace mock returns in `src/lib/cms/repository.ts` with parameterized Neon SQL queries and `revalidateTag` on mutations.
3. Connect `InquiryForm` (`src/components/contact/InquiryForm.tsx`) to `POST /api/inquiries` for persistent lead capture.
4. Configure `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` for signed media uploads inside the Phase 2 `/admin` CMS dashboard.
