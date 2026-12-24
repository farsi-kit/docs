#!/bin/sh
set -eu

# The docs link to a sibling checkout until the package is published on npm.
revision=1702b47811f47816ba3eab63f098765539f16ef9
mkdir ../javascript
git -C ../javascript init -q
git -C ../javascript fetch --depth=1 https://github.com/farsi-kit/javascript.git "$revision"
git -C ../javascript checkout -q --detach "$revision"
(
  cd ../javascript
  corepack pnpm install --frozen-lockfile
  corepack pnpm build
)
corepack pnpm install --frozen-lockfile
