import { node } from './dist/index.js'

export default [
  { ignores: ['dist/**', 'test/fixture/**'] },
  ...node
]
