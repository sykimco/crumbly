import type { BakeryReview } from '../../features/bakery/types'
import { BREADS } from '../../shared/lib/bread'

const MAX_TRAITS = 6

export interface Tally {
  label: string
  count: number
}

/** 리뷰가 없으면 null */
export function averageRating(reviews: BakeryReview[]) {
  if (reviews.length === 0) return null
  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
}

export function summarizeReviews(reviews: BakeryReview[]) {
  return {
    kinds: tally(reviews.flatMap(({ kinds }) => kinds.map((kind) => BREADS[kind].label))),
    traits: tally(reviews.flatMap((review) => review.traits)).slice(0, MAX_TRAITS),
  }
}

/** 같은 이름을 세어 많은 순서로 늘어놓는다. */
function tally(labels: string[]): Tally[] {
  const counts = new Map<string, number>()
  for (const label of labels) counts.set(label, (counts.get(label) ?? 0) + 1)
  return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count)
}
