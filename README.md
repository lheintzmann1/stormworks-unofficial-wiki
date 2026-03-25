# Stormworks Unofficial Wiki

Free, self-hosted wiki for **Stormworks: Build and Rescue**, published with
GitHub Pages.

## Purpose

This project aggregates practical community knowledge from sources like Steam
guides, unofficial forums, and similar channels.

Contributors should publish original summaries and include source links.

## Tech stack

- [Docusaurus](https://docusaurus.io/)
- TypeScript
- MDX for rich wiki pages
- GitHub Actions + GitHub Pages

## Local development

```bash
npm ci
npm run start
```

## Production build

```bash
npm run build
```

## Deployment

Deployment is automated via [deploy workflow](.github/workflows/deploy.yml):

1. Push to `main`
1. Workflow builds static site
1. Workflow publishes to `gh-pages`

Set repository Pages configuration to:

- Source: Deploy from a branch
- Branch: `gh-pages` / `(root)`

Published URL:

- [Stormworks Unofficial Wiki](https://lheintzmann1.github.io/stormworks-unofficial-wiki/)

## Content policy

- Do not copy full external guides
- Summarize in your own words
- Add attribution links in each article

See [source policy](docs/source-policy.mdx) for details.

## Search

This wiki uses local, offline-capable search (`@easyops-cn/docusaurus-search-local`).
No Algolia application is required.

## MDX usage

Docs are now MDX-first. Use `.mdx` for wiki pages.

- Guide: [docs/writing-with-mdx.mdx](docs/writing-with-mdx.mdx)

## Giscus comments (GitHub Discussions)

Comments are enabled on doc pages using Giscus.

Before going live, update these values in [docusaurus.config.ts](docusaurus.config.ts):

- `customFields.giscus.repoId`
- `customFields.giscus.categoryId`

Get the IDs from [giscus.app](https://giscus.app/).

## Contributing and license

- Contribution guide: [CONTRIBUTING.md](CONTRIBUTING.md)
- License: [LICENSE](LICENSE)
