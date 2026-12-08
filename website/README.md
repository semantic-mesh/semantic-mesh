# Website development

The static Astro website uses a dark design, English content and no client-side
JavaScript. System fonts and inline SVG avoid external font and icon requests.
All website tooling lives in this directory. Publication sources live outside it:

- `../README.md`: homepage.
- `../architecture/README.md`: architecture.
- `../principles/README.md`: principles.
- `../contracts/README.md`: contracts and links to definitions and examples.
- `../CONTRIBUTING.md`: participation.

Astro renders these Markdown files directly. Relative source links remain useful
on GitHub; the build resolves published pages to local routes and other files to
GitHub. The legacy `/whitepaper/` route redirects to `/architecture/`.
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
build and static output checks from `website/`. Checks cover local links, English
metadata, headings and the absence of client scripts. CI has read-only repository
permissions and uploads the static output for review.

Review content and desktop/mobile presentation before merging. Production
deployment must use a successful build from `main`. Hosting, DNS and deployment
credentials are not configured. Licensing and content approval remain required
before public launch. Repository branch protection has not been changed.
