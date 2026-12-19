import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { INDEXABLE } from './src/site.js';

export default defineConfig({
  site: 'https://thecitytrail.com',
  trailingSlash: 'always',
  integrations: INDEXABLE ? [sitemap()] : [],
});
