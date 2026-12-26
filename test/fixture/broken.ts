import { Size } from './shapes.ts'

async function load(): Promise<Size> {
  return await Promise.resolve({ width: 1, height: 2 });
}

load()
export const name = "box"
