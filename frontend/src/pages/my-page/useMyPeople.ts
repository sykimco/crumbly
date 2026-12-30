import { getFollowers, getFollowings, getMyProfile, setFollowing } from '../../features/user/api'
import { useAsync } from '../../shared/hooks/useAsync'

async function loadPeople() {
  const [me, followers, followings] = await Promise.all([getMyProfile(), getFollowers(), getFollowings()])
  return { me, followers, followings }
}

/** 내 프로필과 팔로워, 팔로잉 */
export function useMyPeople() {
  const { data: people, failed, setData } = useAsync(loadPeople)

  /** 팔로우를 취소한 사람도 되돌릴 수 있게 목록에 남기고 버튼만 바꾼다. */
  async function follow(userId: number, following: boolean) {
    await setFollowing(userId, following)
    const next = await loadPeople()
    const before = people?.followings ?? []
    const kept = before.map((person) => (
      next.followings.find((other) => other.userId === person.userId) ?? { ...person, isFollowing: false }
    ))
    const added = next.followings.filter((person) => !before.some((other) => other.userId === person.userId))
    setData({ ...next, followings: [...kept, ...added] })
  }

  return { people, failed, follow }
}
