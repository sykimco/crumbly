import { useLocation } from 'react-router'
import bagIcon from '../../../assets/icons/bag.svg'
import bellIcon from '../../../assets/icons/bell.svg'
import userIcon from '../../../assets/icons/user.svg'
import { useRequireLogin } from '../../../features/auth/loginPrompt'
import { useSession } from '../../../features/auth/session'
import { useBag } from '../../../features/bakery/bag'
import { useNotifications } from '../../../features/notification/useNotifications'
import Avatar from '../../../shared/components/Avatar/Avatar'
import Icon from '../../../shared/components/Icon/Icon'
import BagPanel from './BagPanel'
import NotificationPanel from './NotificationPanel'
import ProfileMenu from './ProfileMenu'
import styles from './HeaderActions.module.css'

export type ActionPanel = 'bag' | 'notifications' | 'profile'

interface HeaderActionsProps {
  opened: ActionPanel | null
  onToggle: (panel: ActionPanel) => void
  onClose: () => void
}

/** 헤더 오른쪽의 담은 빵집, 알림, 내 메뉴 */
function HeaderActions({ opened, onToggle, onClose }: HeaderActionsProps) {
  const { pathname } = useLocation()
  const { profile, loading } = useSession()
  const requireLogin = useRequireLogin()
  const { bakeries } = useBag()
  const notifications = useNotifications()

  return (
    <div className={styles.actions}>
      <button
        type="button"
        className={styles.icon}
        aria-label={`담은 빵집 ${bakeries.length}곳`}
        aria-expanded={opened === 'bag'}
        onClick={() => onToggle('bag')}
      >
        <Icon src={bagIcon} size={25} />
        {bakeries.length > 0 && <span className={styles.count} aria-hidden="true">{bakeries.length}</span>}
      </button>
      {profile && (
        <button
          type="button"
          className={styles.icon}
          aria-label={`알림 ${notifications.unreadCount}개 읽지 않음`}
          aria-expanded={opened === 'notifications'}
          onClick={() => onToggle('notifications')}
        >
          <Icon src={bellIcon} size={25} />
          {notifications.unreadCount > 0 && <span className={styles.count} aria-hidden="true">{notifications.unreadCount > 99 ? '99+' : notifications.unreadCount}</span>}
        </button>
      )}
      {profile ? (
        <button
          type="button"
          className={`${styles.icon} ${pathname.startsWith('/mypage') ? styles.active : ''}`}
          aria-label="내 메뉴"
          aria-expanded={opened === 'profile'}
          onClick={() => onToggle('profile')}
        >
          <span className={styles.avatar}><Avatar bread={profile.avatar} photoUrl={profile.photoUrl} size="small" /></span>
        </button>
      ) : (
        <button type="button" className={styles.icon} aria-label="로그인" disabled={loading} onClick={() => requireLogin()}>
          <Icon src={userIcon} size={25} />
        </button>
      )}
      {opened === 'bag' && <BagPanel onClose={onClose} />}
      {opened === 'notifications' && <NotificationPanel {...notifications} onClose={onClose} />}
      {opened === 'profile' && profile && <ProfileMenu nickname={profile.nickname} admin={profile.admin} />}
    </div>
  )
}

export default HeaderActions
