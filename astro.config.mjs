// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Every page is rendered to static HTML at build time (no client-side rendering of
// content), so crawlers and answer engines read the full text without running JS.
// Cloudflare serves ./dist as static assets; only /api/* runs the Worker.
export default defineConfig({
  site: 'https://mohangowdat.com',
  trailingSlash: 'never',
  build: {
    // about.html, not about/index.html: clean URLs with no trailing slash on Cloudflare.
    format: 'file',
    inlineStylesheets: 'auto',
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      lastmod: new Date(),
      serialize(item) {
        const url = item.url.replace(/\/$/, '');
        const priority =
          url === 'https://mohangowdat.com' ? 1.0
          : /\/(thesis|practice|readiness)$/.test(url) ? 0.9
          : /\/notes\//.test(url) ? 0.8
          : 0.7;
        return { ...item, url, priority };
      },
    }),
  ],
  server: { port: 4321, host: true },
  devToolbar: { enabled: false },
});
