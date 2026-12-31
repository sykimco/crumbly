import { Link } from 'react-router'
import { useOpenReports } from '../../../features/moderation/openReports'
import CountBadge from '../../../shared/components/CountBadge/CountBadge'
import styles from './ProfileMenu.module.css'

/** 관리자에게만 보이는 메뉴. 처리할 신고가 있으면 수를 함께 적는다. */
function AdminLink() {
  const { count } = useOpenReports()
  return (
    <Link to="/admin" className={`${styles.item} ${styles.admin}`}>
      관리자 페이지
      <CountBadge count={count} label={`처리할 신고 ${count}건`} />
    </Link>
  )
}

export default AdminLink
