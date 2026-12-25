#!/bin/sh
set -eu

# The docs link to a sibling checkout until the package is published on npm.
revision=13ae27cdcd62dcda43c9cff9012fce59f6cb5a8d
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
