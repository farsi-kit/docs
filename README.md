# Farsi Kit documentation

Persian, right-to-left documentation built with Fumapress, MDX and React. The examples use
the [JavaScript package](https://github.com/farsi-kit/javascript). The site starts in light mode and remembers the reader’s theme selection.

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
- Run `pnpm test` to check the live examples, error display, copy text and local bank logos.
- `src/inputNotes.tsx` describes the tested JavaScript inputs above each example. Keep the notes in sync with `../javascript/src/invalidInputs.test.ts`.
- Fumapress builds /llms.txt and /llms-full.txt from the MDX and metadata. No hand-maintained mirror is needed.
- The display icons under public/banks come from the Muchat affiliate dashboard. Keep both attribution files with the assets.
- Change branding and Persian translations in `press.config.tsx` and styles in `src/app.css`.
- Run `pnpm build` for the production build and `pnpm start` for a local preview.
  Set `SITE_URL` to the canonical production origin before deployment to enable the sitemap.

This site is private to the package manager. Building it never publishes the library.
