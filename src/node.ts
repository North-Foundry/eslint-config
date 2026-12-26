import { type Linter } from 'eslint'
import globals from 'globals'

import { base } from './base.js'

/** Rules for code that runs in Node. */
export const node: Linter.Config[] = [
  ...base,
  {
    name: 'north-foundry/node',
    languageOptions: { globals: globals.node },
    rules: {
      // Off: Node needs `./file.ts` when it runs TypeScript itself, `./file.js` after a build, and neither
      // behind a bundler. TypeScript already checks which one is right for the project.
      'import-x/extensions': 'off'
    }
  }
]
