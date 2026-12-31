import { http } from '../../shared/api/http'
import type { BakeryDetail, BakerySummary } from './types'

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
