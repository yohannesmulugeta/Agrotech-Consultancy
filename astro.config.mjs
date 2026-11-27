import { defineConfig } from 'astro/config';
// Optional: set SITE_URL only when the approved public domain is known.
const site = process.env.SITE_URL;
export default defineConfig({ output: 'static', ...(site ? { site } : {}) });
