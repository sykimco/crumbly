import { findBakeryExtra } from './api'
import type { BakerySummary } from './types'

interface BakeryFilter {
  /** 빵집 이름, 빵 이름, 동네에서 찾는다. */
  keyword?: string
  district?: string
}

export function filterBakeries(bakeries: BakerySummary[], { keyword = '', district = '' }: BakeryFilter) {
  const word = keyword.trim().toLowerCase()
  return bakeries.filter((bakery) => {
    const words = [bakery.name, bakery.district, ...(findBakeryExtra(bakery.name)?.breads ?? [])]
    return (!district || bakery.district === district)
      && (!word || words.some((text) => text.toLowerCase().includes(word)))
  })
}
