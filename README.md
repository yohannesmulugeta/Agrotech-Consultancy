# Agrotech Consultancy

GitHub-only development of an Astro static website. No hosting adapter, automatic deployment or Cloudflare connection is configured in this repository.

## Local development
Requires Node.js 22.12+ (a supported current LTS is recommended).

```sh
npm install
npm run dev
```
Open the local URL printed by Astro.

```sh
npm run build
npm test
npm run preview
```

## Structure
- `src/pages/` — corporate pages and services
- `src/layouts/BaseLayout.astro` — shared HTML and SEO metadata
- `src/components/` — shared navigation and footer
- `public/assets/` — shared design, illustration and client-side behavior

## Before any future release
- Confirm logo, photography, company details and domain.
- The contact form currently opens the visitor's email application; no backend is configured.
- Set the environment variable SITE_URL to the confirmed public website origin before building for public indexing. Until configured, pages use noindex and robots.txt disallows crawling.
- Confirm email delivery, mobile layout, accessibility and analytics. No deployment should be made without approval.
