import { Link, NavLink, useNavigate } from 'react-router'
import { useRequireLogin } from '../../../features/auth/loginPrompt'
import { useSession } from '../../../features/auth/session'
import Button from '../../../shared/components/Button/Button'
import ProfileMenu from './ProfileMenu'
import styles from './Header.module.css'

const MENUS = [
  { label: '코스 둘러보기', path: '/' },
  { label: '빵집 찾기', path: '/bakery-explore' },
]

const MY_COURSE_MENU = { label: '내 코스', path: '/course/my' }

function Header() {
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { profile, loading } = useSession()
  const menus = profile ? [...MENUS, MY_COURSE_MENU] : MENUS

  function handleCreate() {
    if (requireLogin('코스를 만들려면 로그인이 필요해요.')) navigate('/course/create')
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Crumbly 홈으로">Crumbly</Link>

        <nav className={styles.navigation} aria-label="주요 메뉴">
          {menus.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) => `${styles.menu} ${isActive ? styles.active : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {!loading && (
          <div className={styles.actions}>
            {!profile && (
              <button type="button" className={styles.login} onClick={() => requireLogin()}>로그인</button>
            )}
            <Button onClick={handleCreate}>코스 만들기</Button>
            {profile && <ProfileMenu />}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
