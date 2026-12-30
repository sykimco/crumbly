import { useRequireLogin } from '../../features/auth/loginPrompt'
import UserCourseList from '../../features/course/components/UserCourseList/UserCourseList'
import UserProfileModal from '../../features/user/components/UserProfileModal/UserProfileModal'

interface AuthorModalProps {
  userId: number | null
  onClose: () => void
  onFollowChange?: () => void
}

/** 닉네임을 누르면 뜨는 창. 로그인, 사용자, 코스 기능을 여기서 이어 붙인다. */
function AuthorModal({ userId, onClose, onFollowChange }: AuthorModalProps) {
  const requireLogin = useRequireLogin()
  if (userId === null) return null

  function beforeFollow() {
    const loggedIn = requireLogin('팔로우하려면 로그인이 필요해요.')
    if (!loggedIn) onClose()
    return loggedIn
  }

  return (
    <UserProfileModal userId={userId} onClose={onClose} beforeFollow={beforeFollow} onFollowChange={onFollowChange}>
      <UserCourseList userId={userId} onSelect={onClose} />
    </UserProfileModal>
  )
}

export default AuthorModal
