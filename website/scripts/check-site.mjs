import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const origin = 'https://semanticmesh.io';
const errors = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : file;
  }))).flat();
}

const html = (await walk(root)).filter(file => file.endsWith('.html'));
const pages = new Map(await Promise.all(html.map(async file => [file, await readFile(file, 'utf8')])));

async function checkLink(file, href) {
  if (!href.startsWith('/') && !href.startsWith('#')) return;
  if (href.startsWith('//')) return;
  const url = new URL(href, `${origin}/${path.relative(root, file)}`);
  let target = path.join(root, decodeURIComponent(url.pathname));
  try {
    if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
    await stat(target);
    if (url.hash && pages.has(target)) {
      const ids = [...pages.get(target).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
      if (!ids.includes(decodeURIComponent(url.hash.slice(1)))) {
        errors.push(`${file}: broken anchor ${href}`);
      }
    }
  } catch {
    errors.push(`${file}: broken link ${href}`);
  }
}

for (const [file, text] of pages) {
  if (!text.includes('lang="en"')) errors.push(`${file}: missing English language`);
  if (!/<h1[ >]/.test(text)) errors.push(`${file}: missing heading`);
  if (/<script(?:\s|>)/.test(text)) errors.push(`${file}: unexpected client JavaScript`);
  if (/<(?:iframe|form|object|embed)(?:\s|>)/.test(text)) errors.push(`${file}: unexpected interactive or embedded content`);

  for (const match of text.matchAll(/\bsrc="([^"]+)"|<link\b[^>]*\bhref="([^"]+)"/g)) {
    const resource = new URL(match[1] ?? match[2], origin);
    if (resource.origin !== origin && resource.protocol !== 'data:') {
      errors.push(`${file}: externally loaded resource ${resource.href}`);
    }
  }

  for (const match of text.matchAll(/(?:href|src)="([^"]+)"/g)) await checkLink(file, match[1]);
  for (const match of text.matchAll(/<img\b([^>]*)>/g)) {
    if (!/\balt="[^"]+"/.test(match[1])) errors.push(`${file}: image without descriptive alt text`);
  }

  // The legacy HTML redirect is a fallback for hosts without _redirects support.
  if (text.includes('http-equiv="refresh"')) continue;
  for (const property of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt']) {
    if (!text.includes(`property="${property}"`)) errors.push(`${file}: missing ${property}`);
  }
  if (!text.includes(`content="${origin}/social-preview.png"`)) {
    errors.push(`${file}: missing absolute social preview URL`);
  }
  if (!text.includes(`rel="canonical" href="${origin}/`)) errors.push(`${file}: missing absolute canonical URL`);
}

const home = pages.get(path.join(root, 'index.html'));
const architecture = pages.get(path.join(root, 'architecture/index.html'));
const principles = pages.get(path.join(root, 'principles/index.html'));
const contracts = pages.get(path.join(root, 'contracts/index.html'));
const exampleYaml = await readFile(path.resolve('..', 'contracts/examples/customer-accounts.yaml'), 'utf8');
if (!home) {
  errors.push('Missing homepage');
} else {
  if (home.includes('household-claims')) {
    errors.push('Homepage must not show the household-claims diagram');
  }
  if (!home.includes('bounded-context')) {
    errors.push('Homepage must include the bounded-context diagram');
  }
  if (!home.includes('Publication version 0.1.0')) {
    errors.push('Homepage must show publication version 0.1.0');
  }
  if (/\bAccount Opening\b/.test(home)) {
    errors.push('Homepage must not name the domain Account Opening');
  }
  if (!home.includes('contract-driven semantic layer')) {
    errors.push('Homepage must describe the contract-driven semantic layer');
  }
  if (!home.includes('published capability')) {
    errors.push('Homepage must describe an agent as a published capability');
  }
  for (const token of [
    'user:aa.mueller',
    'channel:customer-accounts-support',
    'openRetailAccount',
    'applicationSubmitted',
    'accountOpened',
    'time-to-open',
  ]) {
    if (!home.includes(token) || !exampleYaml.includes(token)) {
      errors.push(`Homepage must render canonical YAML token ${token}`);
    }
  }
  if (!home.includes('ossie.apache.org')) {
    errors.push('Homepage must reference Apache Ossie for outcome metric exchange');
  }
}
if (architecture && !architecture.includes('household-claims')) {
  errors.push('Architecture page must keep the household-claims diagram');
}
for (const [name, page] of [['architecture', architecture], ['principles', principles], ['contracts', contracts]]) {
  if (page && !page.includes('Publication version 0.1.0')) {
    errors.push(`${name} page must show publication version 0.1.0`);
  }
}
if (!exampleYaml.includes('Publication version: 0.1.0')) {
  errors.push('Example YAML must show publication version 0.1.0');
}

const preview = await readFile(path.join(root, 'social-preview.png'));
if (preview.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a'
    || preview.readUInt32BE(16) !== 1200 || preview.readUInt32BE(20) !== 630) {
  errors.push('Social preview must be a 1200 × 630 PNG.');
}

for (const file of (await walk(root)).filter(file => file.endsWith('.css'))) {
  const css = await readFile(file, 'utf8');
  if (/(?:@import|url\()[^;)]*(?:https?:)?\/\//i.test(css)) errors.push(`${file}: external CSS resource`);
}

if (errors.length) throw new Error(errors.join('\n'));
console.log(`Checked ${html.length} pages: local links and anchors, image alt text, social metadata, headings, zero client scripts and no external page resources.`);
