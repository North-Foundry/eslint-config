# @north-foundry/eslint-config

[![npm version](https://img.shields.io/npm/v/@north-foundry/eslint-config)](https://www.npmjs.com/package/@north-foundry/eslint-config)
[![CI status](https://github.com/North-Foundry/eslint-config/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/North-Foundry/eslint-config/actions/workflows/ci.yml)
[![MIT license](https://img.shields.io/npm/l/@north-foundry/eslint-config)](https://github.com/North-Foundry/eslint-config/blob/main/LICENSE)

Shared ESLint configurations for North Foundry projects.

Needs ESLint 10 and TypeScript below 6.1, the newest that `typescript-eslint` supports.

```sh
yarn add -D @north-foundry/eslint-config eslint jiti typescript
```

`jiti` is what lets ESLint read an `eslint.config.ts`.

```ts
import { vue } from '@north-foundry/eslint-config'

export default [
  { ignores: ['dist/**'] },
  ...vue
]
```

| Export | For |
| --- | --- |
| `base` | Code that runs anywhere |
| `node` | `base` with the Node globals; TypeScript alone checks import extensions |
| `browser` | `base` with the browser globals |
| `vue` | `browser` with the Vue rules, for `.vue` and `.ts` files |

Many rules read types, so every TypeScript file that is linted must be included in a `tsconfig.json`.
JavaScript files and `eslint.config.ts` are exempt: they are linted without those rules.

Test files, named `*.test.ts` or `*.spec.ts`, have looser rules: mocks may be untyped and components may be
stubbed in place. An unused parameter is accepted when its name starts with `_`.

Run ESLint from the folder of the project: import aliases are read from the `tsconfig.json` there.

To use different configurations in one project, limit each to its files:

```ts
import { defineConfig } from 'eslint/config'
import { node, vue } from '@north-foundry/eslint-config'

export default defineConfig(
  { files: ['src/**/*.{ts,vue}'], extends: [vue] },
  { files: ['vite.config.ts'], extends: [node] }
)
```

## Development

```sh
yarn install
yarn build
yarn check-types
yarn lint
yarn test
```

A change that can make a passing project fail, such as a stricter rule, is breaking: before `1.0.0` it
raises the minor version, afterwards the major one.

To publish, raise the version in `package.json`, commit, and push a tag such as `v0.1.0`. npm must trust
`publish.yml`, which can be set only once the package exists: the first version is published by hand.

## License

[MIT](LICENSE)
