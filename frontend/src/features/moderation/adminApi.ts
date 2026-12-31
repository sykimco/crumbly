import { http } from '../../shared/api/http'
import type { Page } from '../../shared/types/page'
import type { Content, ContentDetail, ContentRef, ContentState, ContentType, Reason, ReportGroup } from './types'

/** 관리자만 부를 수 있다. 다른 사람이 부르면 서버가 403으로 막는다. */

export interface ContentQuery {
  types: ContentType[]
  /** 빈 값이면 모두 */
  state: ContentState | ''
  keyword: string
  page: number
}

export async function getContents({ types, state, keyword, page }: ContentQuery, signal?: AbortSignal): Promise<Page<Content>> {
  const { data } = await http.get<Page<Content>>('/api/admin/contents', {
    params: { types: types.join(','), state: state || undefined, keyword: keyword || undefined, page }, signal,
  })
  return data
}

export async function getContentDetail({ type, id }: ContentRef, signal?: AbortSignal): Promise<ContentDetail> {
  const { data } = await http.get<ContentDetail>(`/api/admin/contents/${type}/${id}`, { signal })
  return data
}

export interface HideInput {
  reason: Reason
  memo: string
  notifyAuthor: boolean
}

/** 이 글에 온 신고도 함께 끝난다. */
export async function hideContent({ type, id }: ContentRef, input: HideInput) {
  await http.put(`/api/admin/contents/${type}/${id}/hidden`, input)
}

export async function restoreContent({ type, id }: ContentRef) {
  await http.delete(`/api/admin/contents/${type}/${id}/hidden`)
}

export function adminImageUrl(imageId: number) {
  return `/api/admin/images/${imageId}`
}

export async function getReportGroups(open: boolean, signal?: AbortSignal): Promise<ReportGroup[]> {
  const { data } = await http.get<ReportGroup[]>('/api/admin/reports', { params: { open }, signal })
  return data
}

/** 처리할 신고가 온 글의 수 */
export async function getOpenReportCount(signal?: AbortSignal): Promise<number> {
  const { data } = await http.get<number>('/api/admin/reports/open-count', { signal })
  return data
}

export async function setReportStatus({ type, id }: ContentRef, status: 'checking' | 'dismissed') {
  await http.put(`/api/admin/reports/${type}/${id}/${status}`)
}
