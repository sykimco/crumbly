import { useState } from 'react'
import { getFollowers, getFollowings, getMyProfile, setFollowing } from '../../features/user/api'
import ProfileCard from '../../features/user/components/ProfileCard/ProfileCard'
import type { UserProfile } from '../../features/user/types'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import AuthorModal from '../components/AuthorModal'
import FavoriteSection from './components/FavoriteSection/FavoriteSection'
import PeopleSection from './components/PeopleSection/PeopleSection'
import styles from './MyPage.module.css'

async function loadPage() {
  const [me, followers, followings] = await Promise.all([getMyProfile(), getFollowers(), getFollowings()])
  return { me, followers, followings }
}

function MyPage() {
  const { data, failed, setData } = useAsync(loadPage)
  const [authorId, setAuthorId] = useState<number | null>(null)

  if (!data) return <PageStatus failed={failed} failedMessage="마이페이지를 불러오지 못했어요." />
  const { me, followers, followings } = data

  /** 팔로우를 취소한 사람도 되돌릴 수 있게 목록에 남기고 버튼만 바꾼다. */
  async function refresh() {
    const next = await loadPage()
    const kept = followings.map((person) => (
      next.followings.find((other) => other.userId === person.userId) ?? { ...person, isFollowing: false }
    ))
    const added = next.followings.filter((person) => !followings.some((other) => other.userId === person.userId))
    setData({ ...next, followings: [...kept, ...added] })
  }

  async function handleFollow(person: UserProfile, following: boolean) {
    await setFollowing(person.userId, following)
    await refresh()
  }

  return (
    <div className="container-narrow">
      <h1 className="page-title">마이페이지</h1>
      <div className={styles.columns}>
        <section aria-label="내 프로필">
          <ProfileCard profile={me} />
          <ButtonLink variant="secondary" className={styles.edit} to="/mypage/edit">프로필 수정</ButtonLink>
        </section>
        <PeopleSection
          followers={followers}
          followings={followings}
          followerCount={me.followerCount}
          followingCount={me.followingCount}
          onFollow={handleFollow}
          onSelect={setAuthorId}
        />
      </div>
      <FavoriteSection />
      <AuthorModal userId={authorId} onClose={() => setAuthorId(null)} onFollowChange={refresh} />
    </div>
  )
}

export default MyPage
