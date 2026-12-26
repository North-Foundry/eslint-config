import eslintJS from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import { type Linter } from 'eslint'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import importX from 'eslint-plugin-import-x'
import tseslint from 'typescript-eslint'

/** Rules for code that runs anywhere. The other configurations build on these. */
export const base = [
  eslintJS.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,

  {
    name: 'north-foundry/base',
    languageOptions: {
      parserOptions: { projectService: true }
    },
    plugins: {
      '@stylistic': stylistic,
      'import-x': importX
    },
    settings: {
      // An instance, not a name: a name would be looked up from the project, which may not have it.
      'import-x/resolver-next': [createTypeScriptImportResolver()]
    },
    rules: {
      '@stylistic/indent': ['error', 2],
      '@stylistic/brace-style': ['error', 'stroustrup', { allowSingleLine: true }],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/no-extra-semi': 'error',
      '@stylistic/no-multiple-empty-lines': ['error', { max: 2, maxBOF: 1, maxEOF: 1 }],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/comma-spacing': ['error', { before: false, after: true }],
      '@stylistic/comma-dangle': ['error', { arrays: 'never', objects: 'never' }],
      '@stylistic/member-delimiter-style': ['error', {
        multiline: { delimiter: 'comma', requireLast: false },
        singleline: { delimiter: 'comma', requireLast: false }
      }],
      '@stylistic/type-annotation-spacing': ['error', { before: false, after: true }],
      '@stylistic/arrow-spacing': ['error', { before: true, after: true }],

      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-duplicate-enum-values': 'off',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],

      'import-x/extensions': ['error', 'ignorePackages', {
        js: 'always',
        jsx: 'never',
        ts: 'never',
        tsx: 'never',
        mjs: 'always',
        cjs: 'always'
      }]
    }
  },

  // These files are usually in no tsconfig, where rules that need types would fail.
  {
    ...tseslint.configs.disableTypeChecked,
    name: 'north-foundry/untyped-files',
    files: ['**/*.{js,mjs,cjs}', '**/eslint.config.{ts,mts,cts}']
  }
] as Linter.Config[]
