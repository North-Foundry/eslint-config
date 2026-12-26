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
      'vue/multi-word-component-names': 'off',
      'vue/singleline-html-element-content-newline': 'off',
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
      // Component stubs are declared next to the tests that use them.
      'vue/one-component-per-file': 'off',
      'vue/require-prop-types': 'off'
    }
  }
] as Linter.Config[]
