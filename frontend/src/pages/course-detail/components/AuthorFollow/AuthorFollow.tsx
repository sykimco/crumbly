import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { getUser, setFollowing } from '../../../../features/user/api'
import FollowButton from '../../../../features/user/components/FollowButton/FollowButton'
import { useAsync } from '../../../../shared/hooks/useAsync'

/** 코스를 쓴 사람을 팔로우하는 버튼. 팔로우 상태를 받지 못해도 코스는 그대로 읽을 수 있다. */
function AuthorFollow({ userId }: { userId: number }) {
  const requireLogin = useRequireLogin()
  const { data: user, setData } = useAsync(() => getUser(userId), String(userId))
  if (!user) return null

  async function handleChange(following: boolean) {
    if (requireLogin('팔로우하려면 로그인이 필요해요.')) setData(await setFollowing(userId, following))
  }

  return <FollowButton nickname={user.nickname} following={user.isFollowing} onChange={handleChange} />
}

export default AuthorFollow
