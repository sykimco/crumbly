import { http } from '../../shared/api/http'
import { bakeryExtras } from './samples'
import type { BakeryDetail, BakeryExtra, BakerySummary } from './types'

export async function getBakeries(signal?: AbortSignal) {
  const response = await http.get<BakerySummary[]>('/api/bakeries', { signal })
  return response.data
}

export async function getBakeryDetail(bakeryId: number, signal?: AbortSignal) {
  const response = await http.get<BakeryDetail>(`/api/bakeries/${bakeryId}`, { signal })
  return response.data
}

/** 빵집 API가 빵 메뉴와 영업시간을 내려주면 이 함수와 samples.ts를 지운다. */
export function findBakeryExtra(bakeryName: string): BakeryExtra | null {
  return bakeryExtras[bakeryName] ?? null
}
