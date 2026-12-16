import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'semantic-mesh-website',
    compatibilityDate: '2026-12-08',
    domains: ['semanticmesh.io'],
    workersDev: false,
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
