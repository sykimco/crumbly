import { useState } from 'react'
import { useNavigate } from 'react-router'
import type { Notification } from '../../../features/notification/api'
import { formatElapsed } from '../../../shared/lib/date'
import styles from './NotificationPanel.module.css'

/** 관리자가 보낸 알림은 읽기만 하면 되므로 옮겨 갈 화면이 없다. */
function destination(item: Notification) {
  if (item.message) return null
  if (item.type === 'FOLLOW') return `/user/${item.actorId}`
  if (item.type === 'COURSE_TAKEN') return `/course/my/${item.parentId}`
  if (item.type === 'COURSE_LIKE') return `/course/${item.targetId}`
  if (item.type === 'POST_LIKE') return `/posts/${item.targetId}`
  if (item.type === 'COURSE_COMMENT') return `/course/${item.parentId}#comment-${item.targetId}`
  if (item.type === 'COURSE_COMMENT_LIKE') return `/course/${item.parentId}#comment-${item.targetId}`
  return `/posts/${item.parentId}#comment-${item.targetId}`
}

function message(item: Notification) {
  if (item.message) return item.message
  const action: Partial<Record<Notification['type'], string>> = {
    COURSE_LIKE: '코스를 좋아해요', POST_LIKE: '글을 좋아해요',
    COURSE_COMMENT: '코스에 댓글을 남겼어요', POST_COMMENT: '글에 댓글을 남겼어요',
    COURSE_COMMENT_LIKE: '코스 댓글을 좋아해요', POST_COMMENT_LIKE: '글 댓글을 좋아해요',
    FOLLOW: '회원님을 팔로우해요', COURSE_TAKEN: '코스를 가져갔어요',
  }
  return `${item.actorNickname} 님이 ${action[item.type]}`
}

interface Props {
  items: Notification[]
  failed: boolean
  reload: () => Promise<void>
  markRead: (id: number) => Promise<void>
  onClose: () => void
}

function NotificationPanel({ items, failed, reload, markRead, onClose }: Props) {
  const navigate = useNavigate()
  const [readFailed, setReadFailed] = useState(false)

  async function open(item: Notification) {
    setReadFailed(false)
    try {
      if (!item.read) await markRead(item.notificationId)
      const path = destination(item)
      if (!path) return
      onClose()
      navigate(path)
    } catch {
      setReadFailed(true)
    }
  }

  return (
    <section className={styles.panel} aria-label="알림">
      <h2 className={styles.title}>알림</h2>
      {failed && <button type="button" className={styles.retry} onClick={() => void reload()}>알림을 불러오지 못했어요. 다시 시도</button>}
      {readFailed && <p className="error-text" role="alert">알림을 처리하지 못했어요. 다시 눌러주세요.</p>}
      {!failed && items.length === 0 && <p className={styles.empty}>아직 온 알림이 없어요.</p>}
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.notificationId}>
            <button type="button" className={`${styles.item} ${item.read ? '' : styles.unread}`} onClick={() => void open(item)}>
              <span>{message(item)}</span>
              <time>{formatElapsed(item.createdAt)}</time>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NotificationPanel
