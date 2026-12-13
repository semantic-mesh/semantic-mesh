import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import embedExampleYaml from './scripts/embed-example-yaml.mjs';
import publicationLinks from './scripts/publication-links.mjs';

export default defineConfig({
  site: 'https://semanticmesh.io',
  output: 'static',
  image: { service: { entrypoint: 'astro/assets/services/noop' } },
  markdown: {
    syntaxHighlight: false,
    processor: satteri({ mdastPlugins: [embedExampleYaml, publicationLinks] }),
  },
});
