import { useSession } from '../../features/auth/session'
import Notice from '../../shared/components/Notice/Notice'
import { formatDateTime } from '../../shared/lib/date'
import styles from './RestrictionNotice.module.css'

/** 이용이 제한된 회원에게 기간과 이유를 어느 화면에서나 알려준다. */
function RestrictionNotice() {
  const restriction = useSession().profile?.restriction
  if (!restriction) return null
  const until = restriction.until ? `${formatDateTime(restriction.until)}까지` : '관리자가 풀 때까지'
  return (
    <div className={styles.wrapper}>
      <Notice>{until} 글, 코스, 댓글, 리뷰를 쓸 수 없어요. 이유: {restriction.reason}</Notice>
    </div>
  )
}

export default RestrictionNotice
