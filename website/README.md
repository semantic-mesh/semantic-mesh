# Website

Static site for semanticmesh.io, built with [Astro](https://astro.build/) and [pnpm](https://pnpm.io/).

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- pnpm 11.25.0 (pinned in `package.json`)

## Local development

From the repository root:

```sh
cd website
nvm install
nvm use
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:4321/

## Checks

```sh
pnpm check
```
