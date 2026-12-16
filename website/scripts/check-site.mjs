import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { readPublicationVersion } from './publication-version.mjs';

const root = path.resolve('dist');
const origin = 'https://semanticmesh.io';
const errors = [];
const publicationVersion = readPublicationVersion();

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
const dependencyYaml = await readFile(path.resolve('..', 'contracts/examples/customer-accounts/dependency-identity-kyc.yaml'), 'utf8');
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
  if (!home.includes(publicationVersion)) {
    errors.push(`Homepage must show publication version ${publicationVersion}`);
  }
  if (/\bAccount Opening\b/.test(home)) {
    errors.push('Homepage must not name the domain Account Opening');
  }
  if (!home.includes('benefit-grid')) {
    errors.push('Homepage must include the 2×3 benefit card grid');
  }
  if (home.includes('benefit-lead')) {
    errors.push('Benefit cards must share one default state; do not emphasize the first card');
  }
  const benefitAnchors = [
    'business-in-the-lead',
    'one-meaning-at-the-handoff',
    'ai-ready-operations',
    'composable-enterprise',
    'clear-accountability',
    'time-to-outcome',
  ];
  for (const anchor of benefitAnchors) {
    if (!home.includes(`href="#${anchor}"`)) {
      errors.push(`Homepage benefit grid must link to #${anchor}`);
    }
  }
  if (!home.includes('id="fn-ea"') || !home.includes('id="fn-itam"') || !home.includes('id="fn-integrations"')) {
    errors.push('Homepage must keep attributed footnotes on Business in the lead');
  }
  const footnoteHosts = [
    ['fn-ea', ['doi.org', 'aisel.aisnet.org']],
    ['fn-itam', ['info.flexera.com']],
    ['fn-integrations', ['deloittedigital.com']],
  ];
  for (const [id, hosts] of footnoteHosts) {
    const note = home.split(`id="${id}"`)[1]?.split('</li>')[0] ?? '';
    if (!hosts.some(host => note.includes(host))) {
      errors.push(`Homepage footnote ${id} must cite a primary study host`);
    }
  }
  if (home.includes('not 8% of enterprise IT time') || home.includes('not those integrations') || home.includes('unmeasured administrative subset')) {
    errors.push('Homepage footnotes must stay positive without chat hedges');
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
  if (home.includes('ROADMAP.md') || /href="[^"]*ROADMAP/.test(home)) {
    errors.push('Homepage must not link to ROADMAP.md');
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
  const architectureText = architecture.replace(/\s+/g, ' ');
  const architecturePorts = architectureText.toLowerCase();
  if (!architecturePorts.includes('platform integration tools') || !architecturePorts.includes('governance tools') || !architecturePorts.includes('other domains') || !architecturePorts.includes('ai agents')) {
    errors.push('Architecture page must name the consumers of domain ports');
  }
  if (!architecture.includes('anti-corruption layer')) {
    errors.push('Architecture page must describe an anti-corruption layer at the boundary');
  }
  if (!architecture.includes('adapter at the boundary')) {
    errors.push('Architecture page must describe an adapter at the boundary');
  }
  if (!architecture.includes('what the domain can do') || !architecture.includes('business result')) {
    errors.push('Architecture page must distinguish a capability from a business result');
  }
  if (!architectureText.includes('KPI observations') || !architectureText.includes('described by a Data Contract')) {
    errors.push('Architecture page must show KPI observations described by a Data Contract');
  }
  if (!architectureText.includes('Capability call') && !architecture.includes('capability call')) {
    errors.push('Architecture page must name the capability call');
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
    'kycCheckCompleted',
  ]) {
    if (!example.includes(token) || !identityYaml.includes(token)) {
      errors.push(`Example page must render Identity YAML token ${token}`);
    }
  }
  for (const token of ['kycCheckResult', 'identity.verifyCustomerIdentity', 'identity.kycCheckCompleted', 'successful_outcome']) {
    if (!example.includes(token) || !dependencyYaml.includes(token)) {
      errors.push(`Example page must render dependency draft token ${token}`);
    }
  }
  if (!example.includes('Time to complete KYC check')) {
    errors.push('Example page must use the display name Time to complete KYC check');
  }
  if (!example.includes('Customer Accounts evaluates the application under its account policy.')) {
    errors.push('Example page must render the local account-evaluation step from the process YAML');
  }
  if (example.includes('accountOpened or application rejected')) {
    errors.push('Example page must not describe accountOpened as the decision itself');
  }
  if (dependencyYaml.includes('decision: accountOpened')) {
    errors.push('Dependency YAML must not name accountOpened as the decision');
  }
  if (!dependencyYaml.includes('successful_outcome: accountOpened')) {
    errors.push('Dependency YAML must name accountOpened as the successful outcome');
  }
  if (!example.includes('How the domains connect') || !example.includes('Worked dependency example')) {
    errors.push('Example page must introduce the worked dependency after the story');
  }
  const howAt = example.indexOf('How the domains connect');
  const dependencyAt = example.indexOf('Illustrative dependency draft');
  const reviewAt = example.indexOf('a consumer review is required');
  const rootAt = example.indexOf('customer-accounts.yaml');
  if (!(howAt >= 0 && dependencyAt > howAt && reviewAt > dependencyAt && rootAt > reviewAt)) {
    errors.push('Example page must show the dependency once, immediately after how the domains connect, before the root manifest');
  }
  const exampleSources = [
    'customer-accounts.yaml',
    'customer-accounts/capability-open-retail-account.yaml',
    'customer-accounts/interaction-account-events.yaml',
    'customer-accounts/data-product-retail-account-applications.yaml',
    'customer-accounts/business-object-retail-account.yaml',
    'customer-accounts/process-open-retail-account.yaml',
    'customer-accounts/agent-onboarding-assistant.yaml',
    'customer-accounts/dependency-identity-kyc.yaml',
    'identity.yaml',
    'identity/capability-verify-customer-identity.yaml',
    'identity/interaction-kyc-events.yaml',
    'identity/data-product-kyc-results.yaml',
  ];
  const canonicalCount = example.match(/Canonical source:/g)?.length ?? 0;
  if (canonicalCount !== exampleSources.length) {
    errors.push(`Example page must embed ${exampleSources.length} canonical YAML sources, found ${canonicalCount}`);
  }
  for (const source of exampleSources) {
    if (!example.includes(source)) errors.push(`Example page must embed ${source}`);
  }
}
if (!contracts) {
  errors.push('Missing contracts page');
} else {
  for (const module of ['Domain Manifest', 'Capability Contract', 'Interaction Contract', 'Data Contract', 'Business Object Contract', 'Process Contract', 'Agent Contract']) {
    if (!contracts.includes(module)) {
      errors.push(`Contracts page must list ${module}`);
    }
  }
}
for (const [name, page] of [
  ['architecture', architecture],
  ['example', example],
  ['principles', principles],
  ['contracts', contracts],
]) {
  if (page && !page.includes(publicationVersion)) {
    errors.push(`${name} page must show publication version ${publicationVersion}`);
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
if (!customerAccountsYaml.includes(`Publication version: ${publicationVersion}`)) {
  errors.push(`Customer Accounts YAML must show publication version ${publicationVersion}`);
}
if (!identityYaml.includes(`Publication version: ${publicationVersion}`)) {
  errors.push(`Identity YAML must show publication version ${publicationVersion}`);
}
if (!dependencyYaml.includes(`Publication version: ${publicationVersion}`)) {
  errors.push(`Dependency YAML must show publication version ${publicationVersion}`);
}
if (!customerAccountsYaml.includes('modules:') || !customerAccountsYaml.includes('dependencies:')) {
  errors.push('Customer Accounts YAML must reference modules and dependencies');
}
if (dependencyYaml.includes('publication_version:')) {
  errors.push('Dependency YAML must not record publication_version as provider acceptance');
}
for (const [name, yaml] of [['Customer Accounts', customerAccountsYaml], ['Identity', identityYaml]]) {
  if (!yaml.includes('outcome_kpis:') || !yaml.includes('outcome_kpi:')) {
    errors.push(`${name} root must use outcome_kpis and outcome_kpi for illustrative measurements`);
  }
  if (/(^|\n)[ \t]*outcome:/.test(yaml)) {
    errors.push(`${name} root must not use outcome: where the value is a KPI id`);
  }
}
const stalePatterns = [
  [/identityVerified/, 'stale result name identityVerified'],
  [/identity-verified/, 'stale port name identity-verified'],
  [/gmx\.de/i, 'public GMX address'],
  [/First technical proof/, 'stale dependency label'],
  [/first dependency proof/, 'stale dependency label'],
  [/upper bound/, 'unsupported upper-bound claim'],
  [/\bPrimary:/, 'editorial label Primary:'],
  [/\bSecondary:/, 'editorial label Secondary:'],
];
for (const [file, text] of pages) {
  for (const [pattern, label] of stalePatterns) {
    if (pattern.test(text)) errors.push(`${file}: ${label}`);
  }
}
if (home) {
  if (!home.includes('id="roadmap"')) errors.push('Homepage must include a roadmap anchor');
  if (!home.includes('mailto:contact@semanticmesh.io')) errors.push('Homepage must link the project mailbox');
  if (!home.includes('https://www.linkedin.com/in/azmir-abdi/')) errors.push('Homepage must link the confirmed LinkedIn profile');
  if (!home.includes('technology-neutral domain contracts')) errors.push('Homepage metadata must describe technology-neutral domain contracts');
  if (!/href="\/participate\/#join-as-an-organisation"/.test(home)) {
    errors.push('Homepage participation links must target the organisation section');
  }
}
if (participate) {
  for (const id of ['first-discussion', 'join-as-an-organisation', 'contact', 'developer-certificate-of-origin']) {
    if (!participate.includes(`id="${id}"`)) errors.push(`Participate page must keep #${id}`);
  }
  if (!participate.includes('mailto:contact@semanticmesh.io')) errors.push('Participate page must link the project mailbox');
  if (!participate.includes('https://www.linkedin.com/in/azmir-abdi/')) errors.push('Participate page must link the confirmed LinkedIn profile');
}
const legal = pages.get(path.join(root, 'legal/index.html'));
const privacy = pages.get(path.join(root, 'privacy/index.html'));
if (!legal?.includes('mailto:contact@semanticmesh.io')) errors.push('Legal notice must use the project mailbox');
if (!privacy?.includes('hosted with Migadu')) errors.push('Privacy page must describe Migadu hosting for the project mailbox');
if (!privacy?.includes('https://www.linkedin.com/legal/privacy-policy')) errors.push('Privacy page must cite the LinkedIn privacy policy');
if (contracts && !contracts.includes('core-draft.md')) errors.push('Contracts page must link the core-definition review draft');
if (contracts && !contracts.includes('First core profile')) errors.push('Contracts page must introduce the first core profile');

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
