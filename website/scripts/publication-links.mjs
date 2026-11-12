import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const pages = new Map(Object.entries({
  'README.md': '/',
  'architecture/README.md': '/architecture/',
  'principles/README.md': '/principles/',
  'contracts/README.md': '/contracts/',
  'CONTRIBUTING.md': '/participate/',
}));

// Keep source links useful on GitHub while resolving them for the static site.
export default function publicationLinks({ fileURL }) {
  if (!fileURL) return;
  function rewrite(node) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(node.url)) return;
    const match = /^([^?#]*)(.*)$/.exec(node.url);
    const [, pathname, suffix] = match;
    const target = path.relative(root, fileURLToPath(new URL(pathname, fileURL)));
    const route = pages.get(target);
    return { ...node, url: route ? route + suffix :
      `https://github.com/semantic-mesh/semantic-mesh/blob/main/${target.split(path.sep).map(encodeURIComponent).join('/')}${suffix}` };
  }
  return { name: 'publication-links', link: rewrite, definition: rewrite };
}
