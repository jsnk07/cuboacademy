// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves the site under /cuboacademy/. For a custom domain (cuboplus.academy)
// build with BASE_PATH=/ SITE_URL=https://cuboplus.academy
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://jsnk07.github.io',
  base: process.env.BASE_PATH ?? '/cuboacademy/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
