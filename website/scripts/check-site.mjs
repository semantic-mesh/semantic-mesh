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
const example = pages.get(path.join(root, 'example/index.html'));
const principles = pages.get(path.join(root, 'principles/index.html'));
const contracts = pages.get(path.join(root, 'contracts/index.html'));
const participate = pages.get(path.join(root, 'participate/index.html'));
const customerAccountsYaml = await readFile(path.resolve('..', 'contracts/examples/customer-accounts.yaml'), 'utf8');
const identityYaml = await readFile(path.resolve('..', 'contracts/examples/identity.yaml'), 'utf8');
const household = /household[\s-]?claims|household insurance/i;

for (const [name, page] of pages) {
  if (page && household.test(page)) {
    errors.push(`${name}: public page must not mention household insurance`);
  }
}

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
  for (const heading of [
    'Business in the lead',
    'One meaning at the handoff',
    'AI-ready operations',
    'Composable enterprise',
    'Clear accountability',
    'Time to outcome',
  ]) {
    if (!home.includes(heading)) {
      errors.push(`Homepage must include benefit ${heading}`);
    }
  }
  if (!home.includes('benefit-grid')) {
    errors.push('Homepage must include the 2×3 benefit card grid');
  }
  if (home.includes('benefit-lead')) {
    errors.push('Benefit cards must share one default state; do not emphasize the first card');
  }
  if (!home.includes('id="fn-ea"') || !home.includes('id="fn-itam"') || !home.includes('id="fn-integrations"')) {
    errors.push('Homepage must keep attributed footnotes on Business in the lead');
  }
  if (!home.includes('67% regarded information collection as very time-consuming')) {
    errors.push('Homepage must keep the Hauder EA collection footnote');
  }
  if (!home.includes('8% allocation of ITAM software-responsibility time')) {
    errors.push('Homepage must keep the Flexera ITAM footnote');
  }
  if (!home.includes('37% of their time designing, building and testing new custom integrations')) {
    errors.push('Homepage must keep the MuleSoft integration footnote');
  }
  const homeText = home.replace(/\s+/g, ' ');
  const leadInsight = 'Semantic Mesh eases those value-stream integrations through enterprise standards, and nearly replaces cross-cutting governance registrations: the platform implements them once from the Domain Contract.';
  if (!homeText.includes(leadInsight)) {
    errors.push('Homepage must include the Business in the lead insight as a paragraph');
  }
  const fnIntegrations = home.split('id="fn-integrations"')[1]?.split('</li>')[0] ?? '';
  if (fnIntegrations.includes('enterprise standards') || fnIntegrations.includes('cross-cutting governance registrations')) {
    errors.push('Business in the lead insight must sit after the footnotes, not inside footnote 3');
  }
  if (home.includes('not 8% of enterprise IT time') || home.includes('not those integrations') || home.includes('unmeasured administrative subset')) {
    errors.push('Homepage footnotes must stay positive without chat hedges');
  }
  const leadCopy = home.split('Business in the lead')[2]?.split('One meaning at the handoff')[0] ?? '';
  if (leadCopy.includes('states meaning once')) {
    errors.push('Business in the lead must not use the one-meaning claim');
  }
  if (!home.includes('states meaning once')) {
    errors.push('Homepage must state meaning once at the handoff');
  }
  if (!home.includes('visible outcomes it delivers') || !home.includes('including outcome KPIs')) {
    errors.push('Homepage must distinguish capabilities from visible outcomes and say outcome KPIs');
  }
  if (/\bMesh ROI\b/i.test(home) || /eliminates \d+%/i.test(home)) {
    errors.push('Homepage must not claim Mesh ROI');
  }
  if (!home.includes('href="/example/"')) {
    errors.push('Homepage must link to the Customer Accounts example');
  }
  for (const token of [
    'user:aa.mueller',
    'channel:customer-accounts-support',
    'openRetailAccount',
    'applicationSubmitted',
    'accountOpened',
    'time-to-open',
  ]) {
    if (!home.includes(token) || !customerAccountsYaml.includes(token)) {
      errors.push(`Homepage must render canonical YAML token ${token}`);
    }
  }
  if (!home.includes('ossie.apache.org')) {
    errors.push('Homepage must reference Apache Ossie for outcome metric exchange');
  }
}
if (!architecture) {
  errors.push('Missing architecture page');
} else {
  if (architecture.includes('household-claims') || architecture.includes('customer-accounts.svg')) {
    errors.push('Architecture page must not carry an example collaboration diagram');
  }
  if (!architecture.includes('how-domains-talk')) {
    errors.push('Architecture page must include the how-domains-talk diagram');
  }
  if (!architecture.includes('domain-contract')) {
    errors.push('Architecture page must include the domain-contract diagram');
  }
  if (!architecture.includes('existing-it')) {
    errors.push('Architecture page must include the existing-it diagram');
  }
  if (!architecture.includes('platform integration tools') || !architecture.includes('governance tools') || !architecture.includes('other domains') || !architecture.includes('AI agents')) {
    errors.push('Architecture page must name the consumers of domain ports');
  }
  if (!architecture.includes('Domain Contract is the root object')) {
    errors.push('Architecture page must present the Domain Contract as the root object');
  }
  if (!architecture.includes('anti-corruption layer')) {
    errors.push('Architecture page must describe an anti-corruption layer at the boundary');
  }
  if (!architecture.includes('adapter at the boundary')) {
    errors.push('Architecture page must describe an adapter at the boundary');
  }
  if (!architecture.includes('what the domain can do') || !architecture.includes('visible outcomes it delivers')) {
    errors.push('Architecture page must distinguish capabilities from visible outcomes');
  }
  if (architecture.includes('the business outcome a domain can deliver')) {
    errors.push('Capability Contract must not be described as the business outcome');
  }
  for (const module of ['Domain Manifest', 'Capability Contract', 'Interaction Contract', 'Data Contract']) {
    if (!architecture.includes(module)) {
      errors.push(`Architecture page must compose ${module}`);
    }
  }
}
if (!example) {
  errors.push('Missing example page');
} else {
  if (!example.includes('/_astro/customer-accounts')) {
    errors.push('Example page must show the two-domain Customer Accounts diagram');
  }
  if (example.includes('bounded-context.svg')) {
    errors.push('Example page must use the two-domain diagram, not the homepage bounded-context diagram');
  }
  for (const token of [
    'user:aa.mueller',
    'openRetailAccount',
    'applicationSubmitted',
    'accountOpened',
  ]) {
    if (!example.includes(token) || !customerAccountsYaml.includes(token)) {
      errors.push(`Example page must render Customer Accounts YAML token ${token}`);
    }
  }
  for (const token of [
    'user:m.hoffmann',
    'channel:identity-support',
    'verifyCustomerIdentity',
    'kycRequested',
    'identityVerified',
  ]) {
    if (!example.includes(token) || !identityYaml.includes(token)) {
      errors.push(`Example page must render Identity YAML token ${token}`);
    }
  }
}
for (const [name, page] of [
  ['architecture', architecture],
  ['example', example],
  ['principles', principles],
  ['contracts', contracts],
]) {
  if (page && !page.includes('Publication version 0.1.0')) {
    errors.push(`${name} page must show publication version 0.1.0`);
  }
}
for (const [name, page] of [['home', home], ['architecture', architecture], ['example', example], ['principles', principles], ['contracts', contracts], ['participate', participate]]) {
  if (page && !page.includes('href="/example/"')) {
    errors.push(`${name} page must include Example in navigation`);
  }
  if (page && /whitepaper/i.test(page)) {
    errors.push(`${name} page must not present the whitepaper as published content`);
  }
}
if (!customerAccountsYaml.includes('Publication version: 0.1.0')) {
  errors.push('Customer Accounts YAML must show publication version 0.1.0');
}
if (!identityYaml.includes('Publication version: 0.1.0')) {
  errors.push('Identity YAML must show publication version 0.1.0');
}

const preview = await readFile(path.join(root, 'social-preview.png'));
if (preview.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a'
    || preview.readUInt32BE(16) !== 1200 || preview.readUInt32BE(20) !== 630) {
  errors.push('Social preview must be a 1200 × 630 PNG.');
}

let benefitCss = '';
for (const file of (await walk(root)).filter(file => file.endsWith('.css'))) {
  const css = await readFile(file, 'utf8');
  benefitCss += css;
  if (/(?:@import|url\()[^;)]*(?:https?:)?\/\//i.test(css)) errors.push(`${file}: external CSS resource`);
}
if (!benefitCss.includes('benefit-grid td:hover')) {
  errors.push('Benefit cards must use the accent fill as hover, not as a default first-card state');
}
if (benefitCss.includes('benefit-lead')) {
  errors.push('Benefit card CSS must not keep a default first-card lead state');
}

if (errors.length) throw new Error(errors.join('\n'));
console.log(`Checked ${html.length} pages: local links and anchors, image alt text, social metadata, headings, zero client scripts and no external page resources.`);
