# barhaim.harav.fans

הרב נתן שמעון בר חיים

This repository owns the Hebrew website, including its catalog, portrait, artwork, interactions and theme. It consumes one versioned [Rabbi Kit](https://github.com/doradsoft/rabbi-kit) release through `@rabbi-kit/react`. No other checkout is required.

## Run locally

Use Node.js 24 with the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000/). Edit the [public page](src/profile.tsx) and [theme](src/theme.css). The [public edition](src/edition.ts) is separate from the unpublished catalog and reader. The [study](src/study.tsx) and [workbench](src/workbench.tsx) include the campus exterior and [particle illustration](src/depths.tsx). The [directory cover](src/cover.tsx) is exported separately for harav.fans.

## Verify

```sh
pnpm typecheck
pnpm build
```

The build checks the generated Hebrew pages, canonical URL, local assets, artwork and absence of unpublished content. The static site is in `out/`. The noindex `out/cover/` route is used only for directory assembly.

Rabbi Kit updates arrive as pull requests for the release URL and pnpm lockfile. GitHub merges them after the required `verify` check passes.

## Publish

A push to `main` builds the site and sends the checked page and its assets to the [shared publisher](https://github.com/doradsoft/rabbi-kit/blob/main/infra/nginx/setup-harav-fans.md#4-continuous-deployment). The server keeps the previous release for rollback. Compare [release.txt](https://barhaim.harav.fans/release.txt) with the commit on `main`. Run **Verify** manually on `main` to retry. Revert a change to publish the previous content.
