import assert from 'node:assert/strict'
import path from 'node:path'
import { test } from 'node:test'

import { ESLint, type Linter } from 'eslint'

const cwd = path.join(import.meta.dirname, 'fixture')
// The configuration reads import aliases from the folder it is loaded in, so move there first.
process.chdir(cwd)
const { base, browser, node, vue } = await import('@north-foundry/eslint-config')

/** Lints one fixture and returns the rules it breaks; a parsing failure is reported as `fatal`. */
async function lint(config: Linter.Config[], file: string): Promise<string[]> {
  const eslint = new ESLint({ cwd, overrideConfigFile: true, overrideConfig: config })
  const [result] = await eslint.lintFiles([file])
  return [...new Set(result.messages.map((message) => message.ruleId ?? `fatal: ${message.message}`))].sort()
}

for (const [name, config] of Object.entries({ base, browser, node, vue })) {
  test(`${name} accepts clean TypeScript, and JavaScript outside the project`, async () => {
    assert.deepEqual(await lint(config, 'clean.ts'), [])
    assert.deepEqual(await lint(config, 'script.mjs'), [])
  })

  test(`${name} reports style, import and type-aware problems`, async () => {
    assert.deepEqual(await lint(config, 'broken.ts'), [
      '@stylistic/quotes',
      '@stylistic/semi',
      '@typescript-eslint/consistent-type-imports',
      '@typescript-eslint/no-floating-promises',
      ...(name === 'node' ? [] : ['import-x/extensions'])
    ])
  })
}

test('the looser rules hold in tests only', async () => {
  assert.deepEqual(await lint(vue, 'doubles.test.ts'), [])
  assert.deepEqual(await lint(vue, 'doubles.ts'), [
    '@typescript-eslint/no-explicit-any',
    '@typescript-eslint/no-unsafe-member-access',
    '@typescript-eslint/no-unsafe-return',
    'vue/one-component-per-file',
    'vue/require-prop-types'
  ])
})

test('vue accepts a clean component', async () => {
  assert.deepEqual(await lint(vue, 'Clean.vue'), [])
})

test('vue reports problems in both the script and the template', async () => {
  const rules = await lint(vue, 'Broken.vue')
  assert.ok(rules.includes('@typescript-eslint/no-floating-promises'), rules.join())
  assert.ok(rules.includes('vue/require-v-for-key'), rules.join())
})
