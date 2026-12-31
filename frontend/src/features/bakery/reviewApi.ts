import { http } from '../../shared/api/http'
import type { BakeryReview, ReviewInput } from './types'

/** 최근에 쓴 리뷰부터 준다. */
export async function getReviews(bakeryId: number, signal?: AbortSignal): Promise<BakeryReview[]> {
  const { data } = await http.get<BakeryReview[]>(`/api/bakeries/${bakeryId}/reviews`, { signal })
  return data
}

/** 한 사람이 빵집마다 하나만 쓸 수 있다. */
export async function addReview(bakeryId: number, input: ReviewInput): Promise<BakeryReview> {
  const { data } = await http.post<BakeryReview>(`/api/bakeries/${bakeryId}/reviews`, input)
  return data
}

export async function editReview(bakeryId: number, reviewId: number, input: ReviewInput): Promise<BakeryReview> {
  const { data } = await http.put<BakeryReview>(`/api/bakeries/${bakeryId}/reviews/${reviewId}`, input)
  return data
}

export async function deleteReview(bakeryId: number, reviewId: number) {
  await http.delete(`/api/bakeries/${bakeryId}/reviews/${reviewId}`)
}
