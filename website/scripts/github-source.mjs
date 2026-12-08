import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const repo = 'https://github.com/semantic-mesh/semantic-mesh';

function gitOutput(args) {
  try {
    return execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

const sourceRef = process.env.GITHUB_SOURCE_REF?.trim()
  || gitOutput(['symbolic-ref', '--quiet', '--short', 'HEAD'])
  || gitOutput(['rev-parse', '--verify', 'HEAD'])
  || 'main';

export function githubSourceUrl(sourcePath, action = 'blob') {
  const pathname = sourcePath.split(/[\\/]/).map(encodeURIComponent).join('/');
  return `${repo}/${action}/${encodeURIComponent(sourceRef)}/${pathname}`;
}
