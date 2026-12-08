import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'semantic-mesh-website',
    compatibilityDate: '2026-12-08',
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
