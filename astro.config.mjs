import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://chaitanyavankhande.github.io',
  // One .html file per page, so links also work when the built folder is opened directly.
  build: { format: 'file', inlineStylesheets: 'always' },
});
