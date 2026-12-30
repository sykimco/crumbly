import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useSession } from '../../../features/auth/session'
import { getMyProfile } from '../../../features/user/api'
import BreadTile from '../../../shared/components/BreadTile/BreadTile'
import { useAsync } from '../../../shared/hooks/useAsync'
import styles from './Header.module.css'

function ProfileMenu() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { logout } = useSession()
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const [failed, setFailed] = useState(false)
  // 프로필을 고치고 돌아왔을 때 그림이 바뀌도록 화면을 옮길 때마다 다시 읽는다.
  const { data: me } = useAsync(getMyProfile, pathname)

  function close() {
    if (detailsRef.current) detailsRef.current.open = false
  }

  async function handleLogout() {
    setFailed(false)
    // 로그인이 필요한 화면에 있으면 로그인 화면으로 밀려나므로 먼저 홈으로 옮긴다.
    navigate('/')
    try {
      await logout()
    } catch {
      setFailed(true)
    }
  }

  return (
    <details
      ref={detailsRef}
      className={styles.profile}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') close()
      }}
    >
      <summary className={styles.profileButton} aria-label="내 메뉴">
        <BreadTile bread={me?.avatar ?? 'loaf'} size={48} breadSize={39} shape="circle" />
      </summary>
      <div className={styles.dropdown}>
        <Link to="/mypage" className={styles.dropdownItem} onClick={close}>마이페이지</Link>
        <button type="button" className={styles.dropdownItem} onClick={handleLogout}>로그아웃</button>
        {failed && <p className={styles.error} role="alert">로그아웃하지 못했어요. 다시 시도해주세요.</p>}
      </div>
    </details>
  )
}

export default ProfileMenu
