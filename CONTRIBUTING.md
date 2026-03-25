# Contributing to Stormworks Unofficial Wiki

Thanks for helping build a free, self-hosted Stormworks knowledge base.

## Workflow

1. Create a branch
1. Make your changes
1. Run checks locally:

```bash
npm run build
```

1. Open a pull request

## Writing guidelines

- Keep content practical and verifiable
- Add a game version when behavior may change over time
- Use your own wording when summarizing external sources
- Add source links in a `Sources` section

## MDX-first docs

This wiki uses `.mdx` for docs pages.

Use React components only when they improve clarity.

Example frontmatter:

```mdx
---
title: Example Page
sidebar_position: 99
---

# Example

<details>
  <summary>Optional advanced notes</summary>
  This block is rendered from raw HTML/MDX.
</details>
```

See docs guide: [docs/writing-with-mdx.mdx](docs/writing-with-mdx.mdx).

## Comments with Giscus

Doc pages support GitHub Discussions comments through Giscus.

Before enabling in production, update Giscus IDs in [docusaurus.config.ts](docusaurus.config.ts):

- `customFields.giscus.repoId`
- `customFields.giscus.categoryId`

Get these values from [giscus.app](https://giscus.app/).
