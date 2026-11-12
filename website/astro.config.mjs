import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import publicationLinks from './scripts/publication-links.mjs';

export default defineConfig({
  output: 'static',
  markdown: { processor: satteri({ mdastPlugins: [publicationLinks] }) },
});
