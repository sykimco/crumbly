import { useState } from 'react'
import { Link } from 'react-router'
import { logout } from '../../../features/auth/api'
import Badge from '../../../shared/components/Badge/Badge'
import AdminLink from './AdminLink'
import styles from './ProfileMenu.module.css'

/** 헤더의 프로필 그림을 누르면 펼쳐지는 메뉴 */
function ProfileMenu({ nickname, admin }: { nickname: string; admin: boolean }) {
  const [working, setWorking] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleLogout() {
    setWorking(true)
    setFailed(false)
    try {
      await logout()
    } catch {
      setFailed(true)
      setWorking(false)
    }
  }

  return (
    <section className={styles.menu} aria-label="내 메뉴">
      <div className={styles.heading}>
        <strong className={styles.nickname}>{nickname}</strong>
        {admin && <Badge tone="wash">관리자</Badge>}
      </div>
      <Link to="/mypage" className={styles.item}>마이페이지</Link>
      {admin && <AdminLink />}
      <button type="button" className={styles.item} disabled={working} onClick={handleLogout}>로그아웃</button>
      {failed && <p className={`error-text ${styles.error}`} role="alert">로그아웃하지 못했어요. 다시 시도해주세요.</p>}
    </section>
  )
}

export default ProfileMenu
