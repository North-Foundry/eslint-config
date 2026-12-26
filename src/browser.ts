import { type Linter } from 'eslint'
import globals from 'globals'

import { base } from './base.js'

/** Rules for code that runs in the browser. */
export const browser: Linter.Config[] = [
  ...base,
  {
    name: 'north-foundry/browser',
    languageOptions: { globals: globals.browser }
  }
]
