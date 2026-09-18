import {http} from '../../shared/api/http'
import type { BakerySummary } from './types'

export async function getBakeries(signal?: AbortSignal) {
  const response = await http.get<BakerySummary[]>('/api/bakeries', {
    signal,
  })

  return response.data
}