import { node } from './dist/index.js'

export default [
  { ignores: ['dist/**', 'test/fixture/**'] },
  ...node,
  {
    files: ['test/*.ts'],
    rules: {
      // The runner itself waits for the tests.
      '@typescript-eslint/no-floating-promises': ['error', {
        allowForKnownSafeCalls: [{ from: 'package', name: 'test', package: 'node:test' }]
      }]
    }
  }
]
