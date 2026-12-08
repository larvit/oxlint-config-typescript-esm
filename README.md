# @larvit/oxlint-config-typescript-esm

The rules of [`@larvit/eslint-config-typescript-esm`](https://github.com/larvit/eslint-config-typescript-esm)
2.0.0 as a shareable [oxlint](https://oxc.rs/docs/guide/usage/linter.html) config, for TypeScript ESM
projects. Oxlint runs without the TypeScript compiler's JavaScript API, so it keeps working on
TypeScript 7.

## Installation

```sh
npm install --save-dev oxlint @larvit/oxlint-config-typescript-esm
```

## Usage

In your `oxlint.config.ts`:

```ts
import { defineConfig } from "oxlint";
import larvit from "@larvit/oxlint-config-typescript-esm";

export default defineConfig({
	env: { node: true },
	extends: [larvit],
});
```

`env: { node: true }` declares Node's globals; use `browser` for browser code. Oxlint loads an
`oxlint.config.ts` on Node 22.18 or later; on Node 20, name it `oxlint.config.mjs`, drop
`defineConfig`, and pass it with `oxlint -c oxlint.config.mjs`.

The TypeScript rules apply to `*.ts`, `*.tsx`, `*.mts` and `*.cts`; a `.js` file gets the base rules
only. Oxlint runs the `@stylistic`, `perfectionist` and `simple-import-sort` rules through its
[JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html), which this package depends on.

## Where it differs from the eslint config

Four eslint rules have no oxlint equivalent:

- `consistent-this`: none for `.js` files. In TypeScript, `typescript/no-this-alias` forbids
  aliasing `this` at all.
- `no-dupe-args` and `no-octal`: none needed. Both are syntax errors in an ES module, which is
  strict, so oxlint's parser rejects them.
- `strict`: none. In an ES module the eslint rule only flags a redundant `"use strict"`.

Oxlint's `id-length` also checks the name of an interface member, such as `ok(): void`, which
eslint's doesn't.

`@stylistic/eslint-plugin` stays on 5.10.0, the version the eslint config uses: 6.x deprecates
several of these rules, and its `no-extra-parens` flags the parentheses in `(typeof list)[number]`.

## License

MIT
