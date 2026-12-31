import { http } from '../../shared/api/http'
import type { ContentRef, Reason } from './types'

export interface ReportInput extends ContentRef {
  reason: Reason
  detail: string
}

export async function sendReport(input: ReportInput) {
  await http.post('/api/reports', input)
}

/** 내가 신고한 글 */
export async function getMyReports(signal?: AbortSignal): Promise<ContentRef[]> {
  const { data } = await http.get<ContentRef[]>('/api/reports/mine', { signal })
  return data
}
