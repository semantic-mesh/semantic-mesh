import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { githubSourceUrl } from './github-source.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));

function examplePath(fileURL, url) {
  if (!fileURL || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(url)) return;
  const [, pathname] = /^([^?#]*)(.*)$/.exec(url);
  const target = path.relative(root, fileURLToPath(new URL(pathname, fileURL)));
  if (!target.startsWith(`contracts${path.sep}examples${path.sep}`) || !target.endsWith('.yaml')) {
    return;
  }
  return target.split(path.sep).join('/');
}

// Lone paragraph links to contracts/examples/*.yaml become the file contents.
// GitHub keeps the Markdown link; this runs only for the website build.
export default function embedExampleYaml({ fileURL }) {
  if (!fileURL) return;
  return {
    name: 'embed-example-yaml',
    paragraph(node, ctx) {
      if (node.children.length !== 1 || node.children[0].type !== 'link') return;
      const target = examplePath(fileURL, node.children[0].url);
      if (!target) return;
      let yaml;
      try {
        yaml = readFileSync(path.join(root, target), 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, '');
      } catch {
        ctx.report({ message: `Missing canonical YAML ${target}`, node, severity: 'error' });
        return;
      }
      ctx.replaceNode(node, [
        { type: 'code', lang: 'yaml', value: yaml },
        {
          type: 'paragraph',
          children: [
            { type: 'text', value: 'Canonical source: ' },
            {
              type: 'link',
              url: githubSourceUrl(target),
              children: [{ type: 'text', value: target }],
            },
          ],
        },
      ]);
    },
  };
}
