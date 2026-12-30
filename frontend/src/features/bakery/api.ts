import { http } from '../../shared/api/http'
import { today } from '../../shared/lib/date'
import { findSampleAuthor } from '../../shared/samples/people'
import { bakeryExtras, sampleReviews, type StoredReview } from './samples'
import type { BakeryDetail, BakeryExtra, BakeryReview, BakerySummary, ReviewInput } from './types'

export async function getBakeries(signal?: AbortSignal) {
  const response = await http.get<BakerySummary[]>('/api/bakeries', { signal })
  return response.data
}

export async function getBakeryDetail(bakeryId: number, signal?: AbortSignal) {
  const response = await http.get<BakeryDetail>(`/api/bakeries/${bakeryId}`, { signal })
  return response.data
}

/** 로그인한 사람이 찜한 빵집. 최근에 찜한 순서다. */
export async function getFavoriteBakeries(signal?: AbortSignal) {
  const response = await http.get<BakerySummary[]>('/api/favorites/bakeries', { signal })
  return response.data
}

export async function setFavoriteBakery(bakeryId: number, favorite: boolean) {
  const path = `/api/favorites/bakeries/${bakeryId}`
  await (favorite ? http.put(path) : http.delete(path))
}

/** 빵집 API가 빵 메뉴와 영업시간을 내려주면 이 함수와 bakeryExtras를 지운다. */
export function findBakeryExtra(bakeryName: string): BakeryExtra | null {
  return bakeryExtras[bakeryName] ?? null
}

/* 리뷰 API가 생기면 아래 두 함수의 안쪽만 http 요청으로 바꾼다. */

export async function getBakeryReviews(bakeryName: string): Promise<BakeryReview[]> {
  return sampleReviews.filter((review) => review.bakeryName === bakeryName).map(toReview)
}

export async function addBakeryReview(bakeryName: string, input: ReviewInput): Promise<BakeryReview> {
  const review: StoredReview = {
    ...input, reviewId: sampleReviews.length + 1, bakeryName, authorId: 'me', writtenOn: today(),
  }
  sampleReviews.unshift(review)
  return toReview(review)
}

function toReview({ reviewId, authorId, rating, kind, traits, text, writtenOn }: StoredReview): BakeryReview {
  return { reviewId, author: findSampleAuthor(authorId), rating, kind, traits, text, writtenOn }
}
