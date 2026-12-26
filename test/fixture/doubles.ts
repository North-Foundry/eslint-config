import { defineComponent } from 'vue'

export const First = defineComponent({ props: ['label'] })
export const Second = defineComponent({ props: { label: String } })

export const answer = async (_question: string): Promise<number> => 42
export const read = (value: any): string => value.text

export function withoutSecret(input: { secret: string, name: string }): { name: string } {
  const { secret: _secret, ...rest } = input
  return rest
}
