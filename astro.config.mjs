// @ts-check
import { defineConfig } from 'astro/config';

// Astro configuration (similar to application.properties in Spring).
export default defineConfig({
  // Final URL of the site, used to build absolute links.
  site: 'https://rangeldev73.github.io',
  // Language routes: English at the root (/) and Portuguese at /pt/.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: { prefixDefaultLocale: false },
  },
});
