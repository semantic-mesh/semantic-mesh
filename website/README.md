# Website development

The static Astro website uses a dark design, English content and no client-side
JavaScript. System fonts and inline SVG avoid external font and icon requests.
Markdown syntax highlighting is off so example YAML does not depend on inline
styles blocked by the page Content-Security-Policy.
All website tooling lives in this directory. Publication sources live outside it:

- `../README.md`: homepage, including the 2x3 benefit cards under
  "What contracts at the boundary enable" (HTML table `benefit-grid`).
  Card layout is website CSS in `src/styles/global.css`: all six cards
  share one default state; hover and keyboard focus use the accent fill.
  GitHub still shows a readable 2x3 table.
- `../architecture/README.md`: architecture — domains, bounded contexts, handoffs and the Domain Contract as root.
- `../architecture/bounded-context.svg`: abstract one-domain diagram on the homepage.
- `../architecture/how-domains-talk.svg`: one domain with ports facing consumers, on Architecture.
- `../architecture/domain-contract.svg`: Domain Contract as a document composing modules, on Architecture.
- `../architecture/existing-it.svg`: domain internals and Semantic Mesh ports, on Architecture.
- `../contracts/examples/README.md`: Customer Accounts example, including Identity.
- `../contracts/examples/customer-accounts.svg`: two-domain retail-banking diagram on the example page.
- `../principles/README.md`: principles.
- `../contracts/README.md`: contracts and links to definitions and examples.
- `../contracts/examples/customer-accounts.yaml`: Customer Accounts YAML on the homepage and example page.
- `../contracts/examples/identity.yaml`: Identity YAML on the example page.
- `../CONTRIBUTING.md`: participation.
- `../LEGAL.md`: operator and contact information.
- `../PRIVACY.md`: privacy information for the hosting configuration.
- `../LICENSING.md`: licenses and their material scope.

Astro renders these Markdown files directly. Relative source links remain useful
on GitHub; the build resolves published pages to local routes and other files to
GitHub. A lone paragraph link to `contracts/examples/*.yaml` is replaced with
that file's contents so the website does not keep a second YAML copy in a page
template. The legacy `/whitepaper/` route redirects to `/architecture/`;
`public/_redirects` also prepares a permanent redirect for Cloudflare.

GitHub source links use `GITHUB_SOURCE_REF` when provided, otherwise the checked-out
branch or the current commit in a detached checkout. Source archives without Git
fall back to `main`. This selects navigation targets only; it does not configure
deployment or define publication or contract compatibility versions.

## Local development

Use Node 24 (see `.nvmrc`) and pnpm 11.25.0 (pinned in `package.json`).
From the repository root:

```sh
cd website
nvm install
nvm use
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:4321. Source edits update the preview automatically.
For production verification:

```sh
pnpm check
pnpm preview
```

## CI and publication

Pull requests and pushes to `main` run a frozen-lockfile installation, production
build and static output checks from `website/`. Checks cover local links and
anchors, English and social metadata, headings, image descriptions, the absence
of client scripts and externally loaded resources. CI has read-only repository
permissions and uploads the static output for review. Review content and
desktop/mobile presentation before merging. A push to `main` also runs the
**Publish website** workflow, which repeats those checks and deploys production.
The publication version is 0.1.0 in the Markdown sources; `GITHUB_SOURCE_REF`
selects GitHub navigation targets only.

The license and DCO texts are served directly from their canonical files under
`../LICENSES/` and `../DCO`; no separate editorial copies are maintained.

`cloudflare.config.ts` prepares an assets-only Cloudflare Worker named
`semantic-mesh-website`. It serves the checked `dist/` output, including the
custom error page, without adding application code. The Custom Domain is
`semanticmesh.io`; the alternate `workers.dev` hostname is disabled. The Cloudflare
CLI is pinned in the website dependencies. From this directory, validate the
deployment locally:

```sh
pnpm check
pnpm run deploy:check
```

The dry run validates the assets and deployment configuration without credentials,
uploads or traffic changes. It writes ignored output under `.cloudflare/`.
`public/social-preview.svg` is the editable source for the PNG used by social
link previews.

### Publication

The **Publish website** GitHub Actions workflow runs on each push to `main`.
A maintainer can also start it manually on `main` from the Actions tab, without
a confirmation checkbox. It uses the GitHub `production` environment and the
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. It runs the checks
and dry run again before deploying the same static output. Pull requests do not
deploy. Changes to publication content outside `website/` are included in each
build.

The publication job requires the rendered `/legal/` and `/privacy/` pages. Keep
these notices consistent with the actual Cloudflare agreement, enabled features,
retention and transfer arrangements. Cloudflare's standard self-serve agreement
incorporates its Data Processing Addendum. Check requests, cookies and injected
scripts in the hosting environment, and update the notice when that setup changes.
The presence check does not assess legal adequacy or verify the hosting account.
Review the actual privacy settings before merging publication changes into `main`.

Before the first deployment, inspect the apex domain's existing A, AAAA and CNAME
records and any existing Worker domain binding. The pinned CLI can override
existing DNS records and origins in non-interactive deployments. Do not rely on
an interactive conflict prompt in GitHub Actions. Review any intended replacement
before a production deploy, and preserve unrelated mail and verification
records. The domain must be active in the intended Cloudflare account. Do not
enable the `workers.dev` hostname; the committed Worker configuration keeps it
disabled and binds only `semanticmesh.io`.

The site provides no tracking, analytics, client-side scripts, cookies, browser
storage, forms or third-party embeds. Ordinary GitHub links lead to the separate
collaboration service. `public/_headers` prepares same-origin resource policies,
blocks page scripts and connections, and suppresses outgoing referrer information.
These headers do not prevent Cloudflare from setting response cookies. Do not
enable analytics or cookie-using features without reviewing their necessity and
the privacy information. Assess security features individually; do not disable
necessary protection merely to maintain a cookie-free claim. A consent banner is
not included for the prepared site; revisit that choice if the actual features
introduce consent-requiring storage or access.

Cloudflare Web Analytics/RUM is disabled for this zone. Email Address Obfuscation
is disabled so its decoding script cannot hide the public contact address behind
the site's script-blocking policy. Rocket Loader, Speed Brain, Page Shield and
Bot Fight Mode are off; Bot Preference Sync is off. HTTP requests redirect to
HTTPS through the zone's Always Use HTTPS setting. These dashboard settings are
separate from the Worker configuration; recheck them when changing the hosting.

`public/robots.txt` allows crawling. Crawler preferences are maintained with the
website source; keep Cloudflare Bot Preference Sync off to avoid adding managed
directives. Crawling permission does not replace the content's license terms.

Before merging publication changes into `main`, or starting the workflow
manually:

1. Review the public content, links and desktop/mobile presentation. Publish the
   actual operator's legal notice and privacy information for the hosting setup.
2. Verify the [license scope](../LICENSING.md), attribution and DCO sign-offs for
   contributions. Open licensing does not establish a released contract
   specification or compatibility promise.
3. Configure the GitHub `production` environment, with deployment access limited
   to `main` and any required reviewers. No environment protection is claimed by
   the workflow file itself.
4. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as environment secrets.
   Scope the token to the intended account and the Worker deployment permissions
   required by the [Cloudflare CI guidance](https://developers.cloudflare.com/cf/ci/).
   For initial Worker creation, use Workers Admin at the product scope, or the
   applicable legacy Workers Scripts permission. Custom Domain management also
   requires Zone Read and Workers Routes Write for `semanticmesh.io`. Limit account
   access to the intended account and zone access to this domain. Do not grant
   billing, storage or unrelated-zone permissions. Secrets are supplied only to
   the final publishing step.
5. Deliberately configure the intended Cloudflare account, domain, DNS, TLS and
   hosting privacy settings. On publication, the committed Custom Domain setting
   requests the domain connection and Cloudflare-managed DNS record and certificate.
   Registering the domain, delegating its nameservers and making the zone active
   remain separate setup steps.

After publication, verify the homepage, direct navigation to subpages, the error
page, redirects, source links and social preview on the live domain. Record the
deployed commit and the observed result. DNS, nameserver delegation and the
`workers.dev` hostname remain outside this workflow; do not change them as part
of a routine production deploy.
