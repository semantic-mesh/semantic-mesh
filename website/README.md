# Website development

The static Astro website uses a dark design, English content and no client-side
JavaScript. System fonts and inline SVG avoid external font and icon requests.
All website tooling lives in this directory. Publication sources live outside it:

- `../README.md`: homepage.
- `../architecture/README.md`: architecture.
- `../principles/README.md`: principles.
- `../contracts/README.md`: contracts and links to definitions and examples.
- `../CONTRIBUTING.md`: participation.
- `../LEGAL.md`: operator and contact information.

Astro renders these Markdown files directly. Relative source links remain useful
on GitHub; the build resolves published pages to local routes and other files to
GitHub. The legacy `/whitepaper/` route redirects to `/architecture/`;
`public/_redirects` also prepares a permanent redirect for Cloudflare.
No approved contract YAML exists yet; no definitions or examples are fabricated.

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
anchors, English and social metadata, headings, image descriptions and the absence
of client scripts. CI has read-only repository permissions and uploads the static
output for review. Review content and desktop/mobile presentation before merging.

`cloudflare.config.ts` prepares an assets-only Cloudflare Worker named
`semantic-mesh-website`. It serves the checked `dist/` output, including the
custom error page, without adding application code. The Cloudflare CLI is pinned
in the website dependencies. From this directory, validate the deployment locally:

```sh
pnpm check
pnpm run deploy:check
```

The dry run validates the assets and deployment configuration without credentials,
uploads or traffic changes. It writes ignored output under `.cloudflare/`.
`public/social-preview.svg` is the editable source for the PNG used by social
link previews.

### First publication

The separate **Publish website** GitHub Actions workflow runs only when a
maintainer starts it manually, selects `main`, and confirms publication. It runs
the checks and dry run again before deploying the same static output. Pushes,
pull requests and merging into `main` do not deploy the site automatically.
Changes to publication content outside `website/` are included in each build.

The publication job also requires the rendered `/legal/` and `/privacy/` pages.
Privacy information for the actual Cloudflare hosting configuration remains to
be completed; its absence currently prevents publication through this workflow.
The check verifies that pages exist, not their legal adequacy. A maintainer must
review both before confirming publication. Local builds and deployment dry runs
remain available while these publication requirements are being completed.

Before starting the workflow:

1. Review the public content, links and desktop/mobile presentation. Publish the
   actual operator's legal notice and privacy information for the hosting setup.
2. Keep the pending license status explicit for a concept and feedback launch.
   Adopt reviewed license texts and contribution terms before an open-source
   release or an invitation to contribute reusable artifacts.
3. Configure the GitHub `production` environment, with deployment access limited
   to `main` and any required reviewers. No environment protection is claimed by
   the workflow file itself.
4. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as environment secrets.
   Scope the token to the intended account and the Worker deployment permissions
   required by the [Cloudflare CI guidance](https://developers.cloudflare.com/cf/ci/).
   Secrets are supplied only to the final publishing step.
5. Deliberately configure the intended Cloudflare account, domain, DNS, TLS and
   hosting privacy settings. The committed configuration does not create custom
   domains or DNS records.

After publication, verify the homepage, direct navigation to subpages, the error
page, redirects, source links and social preview on the live domain. Record the
deployed commit and the observed result. The pipeline has not been run against a
Cloudflare account, and no deployment, domain configuration or repository
protection has been performed by adding these files.
