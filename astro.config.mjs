import { defineConfig } from 'astro/config';
const githubPages = process.env.GITHUB_PAGES === 'true';
const site = githubPages ? 'https://yohannesmulugeta.github.io' : process.env.SITE_URL;
export default defineConfig({ output: 'static', base: githubPages ? '/Agrotech-Consultancy' : '/', ...(site ? { site } : {}) });
