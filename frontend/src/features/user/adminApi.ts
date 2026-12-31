import { http } from '../../shared/api/http'
import type { Author } from '../../shared/types/author'
import type { Page } from '../../shared/types/page'

/** 관리자만 부를 수 있다. 다른 사람이 부르면 서버가 403으로 막는다. */

export interface Restriction {
  /** null이면 관리자가 풀 때까지 */
  until: string | null
  reason: string
}

export interface UserSummary {
  member: Author
  email: string | null
  joinedAt: string
  /** 글과 공개한 코스의 수 */
  articleCount: number
  commentCount: number
  reviewCount: number
  /** 이 사람이 쓴 글에 온 신고 수 */
  reportCount: number
  restriction: Restriction | null
}

export type UserFilter = 'ALL' | 'REPORTED' | 'RESTRICTED'

export async function getUsers(filter: UserFilter, keyword: string, page: number, signal?: AbortSignal): Promise<Page<UserSummary>> {
  const { data } = await http.get<Page<UserSummary>>('/api/admin/users', {
    params: { filter, keyword: keyword || undefined, page }, signal,
  })
  return data
}

/** days가 null이면 관리자가 풀 때까지 제한한다. */
export async function restrictUser(userId: number, days: number | null, reason: string) {
  await http.put(`/api/admin/users/${userId}/restriction`, { days, reason })
}

export async function releaseUser(userId: number) {
  await http.delete(`/api/admin/users/${userId}/restriction`)
}
