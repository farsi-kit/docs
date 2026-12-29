import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import * as kit from 'farsi-kit';

const pages = globSync('content/*.mdx').map((path) => ({
  path,
  text: readFileSync(path, 'utf8'),
}));

test('every public value is documented', () => {
  const text = pages.map((page) => page.text).join('\n');
  const missing = Object.keys(kit).filter((name) => !new RegExp(`\\b${name}\\b`).test(text));
  assert.deepEqual(missing, []);
});

test('the setup guide covers the published package and every public import path', () => {
  const guide = readFileSync('content/setup.mdx', 'utf8');
  const pkg = JSON.parse(readFileSync('node_modules/farsi-kit/package.json', 'utf8'));
  const docs = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.equal(docs.dependencies[pkg.name], pkg.version);
  assert(guide.includes(`https://www.npmjs.com/package/${pkg.name}`));
  assert(guide.includes(`npm install ${pkg.name}`));
  assert(guide.includes(`pnpm add ${pkg.name}`));
  for (const [path, entry] of Object.entries(pkg.exports)) {
    if (!entry.import) continue;
    const name = pkg.name + path.slice(1);
    assert(guide.includes('`' + name + '`'), name);
  }
});

test('every page is in the navigation', () => {
  const { pages: names } = JSON.parse(readFileSync('content/meta.json', 'utf8'));
  for (const { path } of pages) assert(names.includes(path.slice('content/'.length, -4)), path);
});

// Run every TypeScript block and compare each expression with the value in its comment.
const AsyncFunction = (async () => {}).constructor;
const literal = /^(['"[{]|-?\d|true|false|null|undefined|NaN)/;
for (const { path, text } of pages) {
  test(`${path} shows real results`, async () => {
    for (const [, block] of text.matchAll(/```ts\n([\s\S]*?)```/g)) {
      const code = stripTypeScriptTypes(block)
        .replace(/import\s*\{([^}]*)\}\s*from\s*('[^']+');/g, 'const {$1} = await import($2);')
        .replace(/^(if \(.+\) |\s*)(\w.*); \/\/ (.+)$/gm, (line, start, expression, value) =>
          literal.test(value) && !/^(const|return|console)\b/.test(expression)
            ? `${start}check(${expression}, ${value}, ${JSON.stringify(line)});`
            : line,
        );
      const load = code.replaceAll('await import(', 'await load(');
      await new AsyncFunction('check', 'load', load)(
        (actual, expected, line) => assert.deepStrictEqual(actual, expected, line),
        (name) => import(name),
      );
    }
  });
}
