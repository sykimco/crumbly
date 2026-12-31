import { http } from '../../shared/api/http'

export type NotificationType =
  | 'COURSE_LIKE' | 'POST_LIKE' | 'COURSE_COMMENT' | 'POST_COMMENT'
  | 'COURSE_COMMENT_LIKE' | 'POST_COMMENT_LIKE' | 'FOLLOW' | 'COURSE_TAKEN'

export interface Notification {
  notificationId: number
  type: NotificationType
  actorId: number
  actorNickname: string
  targetId: number
  parentId: number | null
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
