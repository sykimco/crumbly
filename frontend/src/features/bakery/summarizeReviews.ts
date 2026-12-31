import { SHOP_POINTS } from './shopPoints'
import type { BakeryReview } from './types'

const SCORES = [5, 4, 3, 2, 1]

/** 별점과 통계에 넣을 리뷰. 관리자가 숨긴 내 리뷰를 뺀다. */
export function countedReviews(reviews: BakeryReview[]) {
  return reviews.filter((review) => !review.hidden)
}

/** 리뷰가 없으면 null */
export function averageRating(reviews: BakeryReview[]) {
  if (reviews.length === 0) return null
  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
}

/** 5점부터 1점까지 몇 명이 줬는지 */
export function countRatings(reviews: BakeryReview[]) {
  return SCORES.map((score) => ({ score, count: reviews.filter((review) => review.rating === score).length }))
}

/** 리뷰에서 고른 것을 많은 순서로 센다. */
export function summarizeReviews(reviews: BakeryReview[]) {
  return {
    kinds: tally(reviews.flatMap((review) => review.kinds)),
    traits: tally(reviews.flatMap((review) => review.traits)),
    shopPoints: tally(reviews.flatMap((review) => review.shopPoints.map((point) => SHOP_POINTS[point]))),
  }
}

function tally<T extends string>(values: T[]) {
  const counts = new Map<T, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count)
}
