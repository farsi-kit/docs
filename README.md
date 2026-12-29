[![Farsi Kit](./public/brand/cover.jpg)](https://farsi-kit-docs.vercel.app/)

# Farsi Kit documentation

<p dir="rtl"><a href="https://farsi-kit-docs.vercel.app/"><strong>مستندات فارسی</strong></a> · <a href="https://farsi-kit-docs.vercel.app/setup">راهنمای راه‌اندازی</a> · <a href="https://farsi-kit-docs.vercel.app/agents">راهنمای مدل‌های هوش مصنوعی</a></p>

Persian, right-to-left documentation for [Farsi Kit](https://github.com/farsi-kit/javascript), built with Fumapress, MDX and React. All interactive examples use the [published npm package](https://www.npmjs.com/package/farsi-kit).

## Local preview

Use Node.js 24 and pnpm 11.18.0. Run these commands from the docs checkout.

```sh
nvm use
pnpm install --frozen-lockfile
pnpm hooks
pnpm check
pnpm dev
```

The playground, examples and CI all use the same published version of `farsi-kit`.
To adopt a new version, run `pnpm add --save-exact farsi-kit@latest`, review the
dependency changes, then run `pnpm check` and `pnpm build` before committing.

## Authoring

- Edit guides in `content/` and navigation in `content/meta.json`.
- Interactive examples live in `src/Playground.tsx`. They run in the browser without sending input to a server.
- Add a playground example in `src/examples.ts` and an input note in `src/inputNotes.tsx`. Aliases, helpers and functions that take objects are only documented in `content/`.
- Write results in TypeScript blocks as `call(); // value`. The tests run each block and compare the value. They also fail if a public name of the library is missing from the guides.
- Run `pnpm test` to check the live examples, error display, copy text and local bank logos.
- `src/inputNotes.tsx` describes the tested JavaScript inputs above each example. Keep the notes in sync with [the library’s invalid input tests](https://github.com/farsi-kit/javascript/blob/main/src/invalidInputs.test.ts).
- Fumapress builds /llms.txt and /llms-full.txt from the MDX and metadata. No hand-maintained mirror is needed.
- The display icons under public/banks come from the Muchat affiliate dashboard. Keep both attribution files with the assets.
- The original images are in `brand/`. The site and organization profile use the smaller files in `public/brand/`. Update the navigation and metadata in `press.config.tsx` and styles in `src/app.css`.
- Run `pnpm build` for the production build and `pnpm start` for a local preview.
  Set `SITE_URL` to the canonical production origin before deployment to enable the sitemap.

## Deployment

Vercel builds `main` from this repository and serves the [production site](https://farsi-kit-docs.vercel.app/).
After a push, check both **Check docs** and **Vercel** on the commit. Verify the
[installation guide](https://farsi-kit-docs.vercel.app/setup) and
[plain-text documentation](https://farsi-kit-docs.vercel.app/llms-full.txt) on the production domain.

To reproduce the static build locally with Node.js 24 and pnpm 11.18.0, run

```sh
pnpm install --frozen-lockfile
pnpm check
SITE_URL=https://farsi-kit-docs.vercel.app pnpm build
```

Vercel serves the static files from `dist/public`. The build unsets `VERCEL` to skip Waku’s
serverless adapter. The canonical origin comes from `SITE_URL` or `VERCEL_PROJECT_PRODUCTION_URL`.
Building the site never publishes the library.
