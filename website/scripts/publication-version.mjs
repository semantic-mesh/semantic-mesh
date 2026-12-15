import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Central publication version for concept/site copy (not package or schema version). */
export function readPublicationVersion() {
  const candidates = [
    path.resolve(process.cwd(), '..', 'PUBLICATION_VERSION'),
    path.resolve(process.cwd(), 'PUBLICATION_VERSION'),
    path.resolve(fileURLToPath(new URL('../../PUBLICATION_VERSION', import.meta.url))),
  ];
  for (const file of candidates) {
    try {
      return readFileSync(file, 'utf8').trim();
    } catch {
      // try next candidate
    }
  }
  throw new Error('PUBLICATION_VERSION not found relative to website build or repository root');
}
