import type { BreadName } from '../../shared/lib/bread'
import { findBakeryExtra } from './api'
import type { BakerySummary } from './types'

interface BakeryFilter {
  /** 빵집 이름, 빵 이름, 동네에서 찾는다. */
  keyword?: string
  district?: string | null
  bread?: BreadName | null
}

export function filterBakeries(bakeries: BakerySummary[], { keyword = '', district, bread }: BakeryFilter) {
  const word = keyword.trim().toLowerCase()

  return bakeries.filter((bakery) => {
    const breads = findBakeryExtra(bakery.name)?.breads ?? []
    const words = [bakery.name, bakery.district, ...breads.map((item) => item.name)]

    return (!district || bakery.district === district)
      && (!bread || breads.some((item) => item.kind === bread))
      && (!word || words.some((text) => text.toLowerCase().includes(word)))
  })
}
