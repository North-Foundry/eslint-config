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

      // Off: it reports every `async` function without an `await`, but an implementation of an asynchronous
      // interface may have nothing to wait for. An in-memory client still has to return a promise:
      //   async list() { return tokens }
      // Forgetting to wait for a promise is the real mistake, and `no-floating-promises` reports it.
      '@typescript-eslint/require-await': 'off',

      // On, with two cases where an unused name is deliberate:
      // - a parameter starting with `_`, needed only to reach the next one:
      //     names.map((_name, index) => index + 1)
      // - a property taken out of an object to keep the others:
      //     const { password, ...profile } = user
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],

      // On: a promise that nobody waits for hides its failure. The exception is Node's test runner, whose
      // functions return a promise that the runner itself waits for:
      //   test('adds two numbers', () => { ... })
      '@typescript-eslint/no-floating-promises': ['error', {
        allowForKnownSafeCalls: [{ from: 'package', name: ['test', 'it', 'describe', 'suite'], package: 'node:test' }]
      }],

      // Off: an empty interface that extends another one gives it a name of its own.
      '@typescript-eslint/no-empty-object-type': 'off',

      // Off: two enum members may share a value on purpose, as an alias.
      '@typescript-eslint/no-duplicate-enum-values': 'off',

      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],

      // Off: it takes control characters in a pattern for a typing mistake, but they are there to be found
      // or removed, as when cleaning the name of a file:
      //   name.replace(/[\x00-\x1f]/g, '_')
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

  // Tests exercise the code from outside, with mocks and stubs. These rules protect the code that ships and
  // would only add casts to the tests.
  {
    name: 'north-foundry/tests',
    files: TEST_FILES,
    rules: {
      // Off: mocks, the calls they record and parsed responses are often `any`:
      //   expect(fetchMock.mock.calls[0][0]).toBe('/api/users')
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',

      // Off: a recorded value whose type is a wide union, such as the body of a request, is turned into text
      // to compare it.
      '@typescript-eslint/no-base-to-string': 'off',

      // Off: some tests compile a component and run the result with `new Function()`.
      '@typescript-eslint/no-implied-eval': 'off',

      // Off: a mocked method is checked without being called, so it cannot lose its `this`:
      //   expect(client.save).toHaveBeenCalled()
      '@typescript-eslint/unbound-method': 'off',

      // Off: a test may throw something that is not an `Error` to check that the code copes with it.
      '@typescript-eslint/only-throw-error': 'off',

      // On, but `import()` types are allowed, as a partial module mock needs them:
      //   await vi.importActual<typeof import('vue')>('vue')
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
