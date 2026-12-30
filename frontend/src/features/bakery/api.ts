import {http} from '../../shared/api/http'
import type { BakerySummary, BakeryDetail } from './types'

export async function getBakeries(signal?: AbortSignal) {
  const response = await http.get<BakerySummary[]>('/api/bakeries', {
    signal,
  })

  return response.data
}

export async function getBakeryDetail(
  bakeryId: number,
  signal?: AbortSignal
) {
  const response = await http.get<BakeryDetail>(
    `/api/bakeries/${bakeryId}`,
    {
      signal,
    }
  )

  return response.data
}