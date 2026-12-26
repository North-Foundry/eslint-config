import eslintJS from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import { type Linter } from 'eslint'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import importX from 'eslint-plugin-import-x'
import tseslint from 'typescript-eslint'

/** Test files, whose doubles and mocks need looser rules. */
export const TEST_FILES = ['**/*.{test,spec}.{ts,tsx,mts,cts}']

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

      // Implementing an asynchronous interface does not always mean waiting for something.
      '@typescript-eslint/require-await': 'off',
      // A leading underscore marks a parameter that the signature requires, a rest sibling a property to leave out.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
      '@typescript-eslint/no-floating-promises': ['error', {
        // Node's test runner itself waits for the tests.
        allowForKnownSafeCalls: [{ from: 'package', name: ['test', 'it', 'describe', 'suite'], package: 'node:test' }]
      }],
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-duplicate-enum-values': 'off',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],

      // Control characters in a pattern are there to be checked for or removed.
      'no-control-regex': 'off',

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

  {
    name: 'north-foundry/tests',
    files: TEST_FILES,
    rules: {
      // Mocks and the values recorded by them often have no types.
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-base-to-string': 'off',
      '@typescript-eslint/no-implied-eval': 'off',
      // Doubles are passed to `expect` unbound, and may throw what is not an error.
      '@typescript-eslint/unbound-method': 'off',
      '@typescript-eslint/only-throw-error': 'off',
      // Module mocks need `typeof import()`.
      '@typescript-eslint/consistent-type-imports': ['error', {
        fixStyle: 'inline-type-imports',
        disallowTypeAnnotations: false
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
