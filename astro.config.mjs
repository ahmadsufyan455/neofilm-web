import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const BUILD_DATE = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
  site: 'https://neofilm.cam',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        return {
          ...item,
          lastmod: BUILD_DATE,
        };
      },
    }),
  ],
});
