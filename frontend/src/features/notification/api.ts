import { http } from '../../shared/api/http'

export type NotificationType =
  | 'COURSE_LIKE' | 'POST_LIKE' | 'COURSE_COMMENT' | 'POST_COMMENT'
  | 'COURSE_COMMENT_LIKE' | 'POST_COMMENT_LIKE' | 'FOLLOW' | 'COURSE_TAKEN'
  | 'CONTENT_NOTICE' | 'REPORT_NOTICE'

export interface Notification {
  notificationId: number
  type: NotificationType
  /** 관리자가 보낸 알림이면 둘 다 null */
  actorId: number | null
  actorNickname: string | null
  targetId: number
  parentId: number | null
  /** 관리자가 보낸 알림의 문장. 나머지는 null */
  message: string | null
  createdAt: string
  read: boolean
}

export async function getNotifications() {
  return (await http.get<Notification[]>('/api/notifications')).data
}

export async function getUnreadCount() {
  return (await http.get<number>('/api/notifications/unread-count')).data
}

export async function markNotificationRead(id: number) {
  await http.put(`/api/notifications/${id}/read`)
}
