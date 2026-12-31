import { http } from '../../shared/api/http'
import type { AdminLogEntry } from '../../shared/lib/adminLog'
import type { Author } from '../../shared/types/author'

export interface AdminMember {
  member: Author
  email: string | null
  grantedAt: string
  /** 권한을 준 관리자. 환경변수로 받았거나 그 관리자가 탈퇴했으면 null */
  grantedBy: string | null
  /** 환경변수(CRUMBLY_ADMIN_EMAILS)로 정한 관리자. 화면에서 뺄 수 없다. */
  listed: boolean
}

export async function getAdmins(signal?: AbortSignal): Promise<AdminMember[]> {
  const { data } = await http.get<AdminMember[]>('/api/admin/members', { signal })
  return data
}

export async function grantAdmin(userId: number) {
  await http.put(`/api/admin/members/${userId}`)
}

export async function revokeAdmin(userId: number) {
  await http.delete(`/api/admin/members/${userId}`)
}

/** 관리자들이 최근에 한 일 */
export async function getAdminLogs(signal?: AbortSignal): Promise<AdminLogEntry[]> {
  const { data } = await http.get<AdminLogEntry[]>('/api/admin/logs', { signal })
  return data
}
