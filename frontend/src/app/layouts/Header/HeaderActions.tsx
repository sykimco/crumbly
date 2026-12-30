import { Link, useLocation } from 'react-router'
import bagIcon from '../../../assets/icons/bag.svg'
import mapIcon from '../../../assets/icons/map.svg'
import userIcon from '../../../assets/icons/user.svg'
import { useRequireLogin } from '../../../features/auth/loginPrompt'
import { useSession } from '../../../features/auth/session'
import { useBag } from '../../../features/bakery/bag'
import Icon from '../../../shared/components/Icon/Icon'
import BagPanel from './BagPanel'
import styles from './HeaderActions.module.css'

interface HeaderActionsProps {
  bagOpen: boolean
  onToggleBag: () => void
  onCloseBag: () => void
}

/** 헤더 오른쪽의 담은 빵집, 지도, 마이페이지 */
function HeaderActions({ bagOpen, onToggleBag, onCloseBag }: HeaderActionsProps) {
  const { pathname } = useLocation()
  const { profile, loading } = useSession()
  const requireLogin = useRequireLogin()
  const { bakeries } = useBag()

  return (
    <div className={styles.actions}>
      <button
        type="button"
        className={`${styles.icon} ${styles.bag}`}
        aria-label={`담은 빵집 ${bakeries.length}곳`}
        aria-expanded={bagOpen}
        onClick={onToggleBag}
      >
        <Icon src={bagIcon} size={23} />
        {bakeries.length > 0 && <span className={styles.count} aria-hidden="true">{bakeries.length}</span>}
      </button>
      <Link to="/bakery-explore" className={styles.icon} aria-label="빵집 지도"><Icon src={mapIcon} size={25} /></Link>
      {profile || loading ? (
        <Link
          to="/mypage"
          className={`${styles.icon} ${pathname.startsWith('/mypage') ? styles.active : ''}`}
          aria-label="마이페이지"
        >
          <Icon src={userIcon} size={25} />
        </Link>
      ) : (
        <button type="button" className={styles.icon} aria-label="로그인" onClick={() => requireLogin()}>
          <Icon src={userIcon} size={25} />
        </button>
      )}
      {bagOpen && <BagPanel onClose={onCloseBag} />}
    </div>
  )
}

export default HeaderActions
