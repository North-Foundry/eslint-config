import { type Linter } from 'eslint'
import pluginVue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'

import { TEST_FILES } from './base.js'
import { browser } from './browser.js'

/** Rules for Vue applications, for both their `.vue` and their `.ts` files. */
export const vue = [
  ...browser,
  ...pluginVue.configs['flat/recommended'],

  {
    name: 'north-foundry/vue',
    languageOptions: {
      // The same for every file: with different values TypeScript reloads the project between files.
      parserOptions: { extraFileExtensions: ['.vue'] }
    },
    rules: {
      // Off: a one-word name such as `Login.vue` is clear enough, as templates write components in PascalCase.
      'vue/multi-word-component-names': 'off',

      // Off: short content may stay on the line of its element: `<p>{{ name }}</p>`.
      'vue/singleline-html-element-content-newline': 'off',

      // Off: TypeScript already makes an optional prop `undefined` when it is missing.
      'vue/require-default-prop': 'off'
    }
  },
  {
    name: 'north-foundry/vue-files',
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: { parser: tseslint.parser }
    },
    // TypeScript already checks these, but typescript-eslint turns them off only in `.ts` files.
    rules: tseslint.configs.eslintRecommended.rules
  },
  {
    name: 'north-foundry/vue-tests',
    files: TEST_FILES,
    rules: {
      // Off: small stubs that replace the real components are declared next to the tests that use them.
      'vue/one-component-per-file': 'off',

      // Off: a stub only passes its props on, so listing their names is enough: `props: ['label']`.
      'vue/require-prop-types': 'off'
    }
  }
] as Linter.Config[]
