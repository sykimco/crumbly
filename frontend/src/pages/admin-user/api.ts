import type { Content } from '../../features/moderation/types'
import type { UserSummary } from '../../features/user/adminApi'
import { http } from '../../shared/api/http'

export interface UserDetail {
  summary: UserSummary
  admin: boolean
  /** 최근에 쓴 글, 코스, 댓글, 리뷰 */
  activity: Content[]
  /** 최근 제한부터 */
  restrictions: RestrictionRecord[]
}

export interface RestrictionRecord {
  adminNickname: string | null
  reason: string
  startedAt: string
  /** null이면 관리자가 풀 때까지 */
  endsAt: string | null
  /** 끝나기 전에 관리자가 푼 시각 */
  liftedAt: string | null
}

export async function getUserDetail(userId: number, signal?: AbortSignal): Promise<UserDetail> {
  const { data } = await http.get<UserDetail>(`/api/admin/users/${userId}`, { signal })
  return data
}
