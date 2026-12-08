import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import publicationLinks from './scripts/publication-links.mjs';

export default defineConfig({
  site: 'https://semanticmesh.io',
  output: 'static',
  image: { service: { entrypoint: 'astro/assets/services/noop' } },
  markdown: { processor: satteri({ mdastPlugins: [publicationLinks] }) },
});
