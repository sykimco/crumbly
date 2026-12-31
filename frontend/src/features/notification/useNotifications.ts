import { useCallback, useEffect, useState } from 'react'
import { useSession } from '../auth/session'
import { getNotifications, getUnreadCount, markNotificationRead, type Notification } from './api'

export function useNotifications() {
  const { profile } = useSession()
  const [items, setItems] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [failed, setFailed] = useState(false)

  const reload = useCallback(async () => {
    try {
      const [nextItems, count] = await Promise.all([getNotifications(), getUnreadCount()])
      setItems(nextItems)
      setUnreadCount(count)
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    if (!profile) return
    const stream = new EventSource('/api/notifications/stream', { withCredentials: true })
    stream.addEventListener('connected', () => { void reload() })
    stream.addEventListener('notification', () => { void reload() })
    return () => stream.close()
  }, [profile, reload])

  async function markRead(id: number) {
    await markNotificationRead(id)
    await reload()
  }

  return { items, unreadCount, failed, reload, markRead }
}
