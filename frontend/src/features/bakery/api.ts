import { http } from '../../shared/api/http'
import type { BakeryDetail, BakerySearch, BakerySummary } from './types'

/** 전국에서 이름으로 찾을 때 서버가 돌려주는 최대 수 */
export const NATIONWIDE_LIMIT = 200

/**
 * 조건에 맞는 빵집. 사람들이 남긴 기록이 많은 곳부터 준다.
 * region도 keyword도 없으면 전국에서 리뷰나 한 줄이 있는 곳만 준다.
 */
export async function getBakeries(search: BakerySearch, signal?: AbortSignal) {
  const { region, keyword, kind, noWait } = search
  const response = await http.get<BakerySummary[]>('/api/bakeries', {
    params: { region: region || undefined, keyword: keyword || undefined, kind: kind || undefined, noWait }, signal,
  })
  return response.data
}

/** 시·도마다 빵집이 몇 곳인지. 예: { 대전: 512 } */
export async function getRegionCounts(signal?: AbortSignal) {
  const response = await http.get<Record<string, number>>('/api/bakeries/regions', { signal })
  return response.data
}

/** 이 빵집에서 가까운 순서로 준다. */
export async function getNearbyBakeries(bakeryId: number, signal?: AbortSignal) {
  const response = await http.get<BakerySummary[]>(`/api/bakeries/${bakeryId}/nearby`, { signal })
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
