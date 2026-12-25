[![Farsi Kit](./public/brand/cover.jpg)](https://farsi-kit-docs.vercel.app/)

# Farsi Kit documentation

<p dir="rtl"><a href="https://farsi-kit-docs.vercel.app/"><strong>مستندات فارسی</strong></a> · <a href="https://farsi-kit-docs.vercel.app/setup">راهنمای راه‌اندازی</a> · <a href="https://farsi-kit-docs.vercel.app/agents">راهنمای مدل‌های هوش مصنوعی</a></p>

Persian, right-to-left documentation for the [JavaScript package](https://github.com/farsi-kit/javascript), built with Fumapress, MDX and React. The site starts in light mode and remembers the reader’s theme selection.

## Local preview

Keep the two repositories as siblings named `javascript` and `docs`. Use Node.js 24 and pnpm 11.18.0.
From this directory run

```sh
nvm use
pnpm --dir ../javascript install --frozen-lockfile
pnpm --dir ../javascript build
pnpm install --frozen-lockfile
pnpm hooks
pnpm check
pnpm dev
```

Rebuild the library after changing its source. Until an npm release is available, the
`link:../javascript` dependency resolves the package's public exports from that build.

## Authoring

- Edit guides in `content/` and navigation in `content/meta.json`.
- Interactive examples live in `src/Playground.tsx`. They run in the browser without sending input to a server.
- Add a playground example in `src/examples.ts` and an input note in `src/inputNotes.tsx`. Aliases, helpers and functions that take objects are only documented in `content/`.
- Write results in TypeScript blocks as `call(); // value`. The tests run each block and compare the value. They also fail if a public name of the library is missing from the guides.
- Run `pnpm test` to check the live examples, error display, copy text and local bank logos.
- `src/inputNotes.tsx` describes the tested JavaScript inputs above each example. Keep the notes in sync with `../javascript/src/invalidInputs.test.ts`.
- Fumapress builds /llms.txt and /llms-full.txt from the MDX and metadata. No hand-maintained mirror is needed.
- The display icons under public/banks come from the Muchat affiliate dashboard. Keep both attribution files with the assets.
- The original images are in `brand/`. The site and organization profile use the smaller files in `public/brand/`. Update the navigation and metadata in `press.config.tsx` and styles in `src/app.css`.
- Run `pnpm build` for the production build and `pnpm start` for a local preview.
  Set `SITE_URL` to the canonical production origin before deployment to enable the sitemap.

## Vercel

The [production site](https://farsi-kit-docs.vercel.app/) uses Vercel Drop. To update the
existing project, build locally with the sibling package and upload only `dist/public`
from the project dashboard. Pushing this repository alone does not deploy the site.

```sh
pnpm check
SITE_URL=https://farsi-kit-docs.vercel.app pnpm build
```

For a Git-based deployment, import the docs repository with Node.js 24.
On a clean checkout, `scripts/vercel-install.sh`
builds the pinned JavaScript revision beside the docs. Update that revision when adopting
a new library build. For local development, use the existing sibling checkout as described above.

Vercel serves the static files from `dist/public`. The build unsets `VERCEL` to skip Waku’s
serverless adapter. The canonical origin comes from `SITE_URL` or `VERCEL_PROJECT_PRODUCTION_URL`.
Building the site never publishes the library.
