import { defineConfig } from 'astro/config';

const site = process.env.PUBLIC_SITE_URL || 'https://quarena.com.br';
const base = process.env.PUBLIC_BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  compressHTML: true,
  build: {
    assets: '_astro',
  },
});
