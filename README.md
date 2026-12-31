# Agro-Bridge Consultancy

Astro static website configured for GitHub Pages. No Cloudflare connection or hosting adapter is configured.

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

## GitHub Pages
Enable Settings → Pages → Source → GitHub Actions if not enabled. The deployment workflow builds, tests and publishes `dist/` from main. Expected public URL: https://yohannesmulugeta.github.io/Agrotech-Consultancy/.

## Structure
- `src/pages/` — corporate pages and services
- `src/layouts/BaseLayout.astro` — shared HTML and SEO metadata
- `src/components/` — shared navigation and footer
- `public/assets/` — shared design, illustration and client-side behavior

## Before any future release
- Confirm logo, photography, company details and domain.
- The contact form currently opens the visitor's email application; no backend is configured.
- GitHub Pages builds use the repository subpath and GitHub Pages URL. For any future custom domain, update the deployment configuration and canonical URLs. Local builds remain noindex.
- Confirm email delivery, mobile layout, accessibility and analytics. GitHub Pages is the approved deployment target.
