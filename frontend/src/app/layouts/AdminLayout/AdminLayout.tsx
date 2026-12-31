import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { useOpenReports, type AdminOutlet } from '../../../features/moderation/openReports'
import CountBadge from '../../../shared/components/CountBadge/CountBadge'
import styles from './AdminLayout.module.css'

const MENUS = [
  { to: '/admin', label: '운영 현황' },
  { to: '/admin/contents', label: '글·코스' },
  { to: '/admin/replies', label: '댓글·리뷰' },
  { to: '/admin/reports', label: '신고' },
  { to: '/admin/bakeries', label: '빵집 데이터' },
  { to: '/admin/users', label: '사용자' },
  { to: '/admin/members', label: '관리자 권한' },
]

/** 관리자 페이지의 왼쪽 메뉴와 본문. 서비스 화면의 헤더는 쓰지 않는다. */
function AdminLayout() {
  const { count, reload } = useOpenReports()
  const outlet: AdminOutlet = { onReportsChanged: reload }

  return (
    <div className={styles.layout}>
      <nav className={styles.navigation} aria-label="관리자 메뉴">
        <Link to="/admin" className={styles.brand}>Crumbly <span className={styles.badge}>관리자</span></Link>
        {MENUS.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/admin'} className={styles.menu}>
            {label}
            {to === '/admin/reports' && <CountBadge count={count} label={`처리할 신고 ${count}건`} />}
          </NavLink>
        ))}
        <Link to="/" className={styles.back}>서비스로 돌아가기</Link>
      </nav>
      <main className={styles.main}><Outlet context={outlet} /></main>
      <ScrollRestoration />
    </div>
  )
}

export default AdminLayout
