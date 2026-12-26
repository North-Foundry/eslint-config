import { type Size, area } from '@/shapes'

import { area as sameArea } from './shapes'

export interface Box {
  size: Size,
  label: string
}

export const total = (box: Box): number => area(box.size) + sameArea(box.size)
