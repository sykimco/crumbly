import { useState } from 'react'
import { useParams } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import { getBakeryTips, getPublicCoursesOf } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import TipGrid from '../../features/course/components/TipGrid/TipGrid'
import { getMyProfile, getUser, setFollowing } from '../../features/user/api'
import FollowButton from '../../features/user/components/FollowButton/FollowButton'
import ProfileHero from '../../features/user/components/ProfileHero/ProfileHero'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Tabs from '../../shared/components/Tabs/Tabs'
import { useAsync } from '../../shared/hooks/useAsync'
import UserStats from './components/UserStats/UserStats'
import styles from './UserPage.module.css'

type Tab = 'courses' | 'tips'

async function loadPage(userId: number, isMe: boolean) {
  const [user, courses, tips] = await Promise.all([
    isMe ? getMyProfile() : getUser(userId), getPublicCoursesOf(userId), getBakeryTips(),
  ])
  return { user, courses, tips: tips.filter((tip) => tip.author.userId === userId) }
}

/** 닉네임을 누르면 열리는 그 사람의 페이지. 이메일과 나만 보는 코스는 보여주지 않는다. */
function UserPage() {
  const { userId = '' } = useParams()
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const isMe = profile?.id === Number(userId)
  const { data, failed, setData } = useAsync(() => loadPage(Number(userId), isMe), `${userId}/${profile?.id}`)
  const [tab, setTab] = useState<Tab>('courses')

  if (!data) return <PageStatus failed={failed} failedMessage="사용자를 찾을 수 없어요." />

  const { user, courses, tips } = data

  async function handleFollow(following: boolean) {
    if (!data || !requireLogin('팔로우하려면 로그인이 필요해요.')) return
    setData({ ...data, user: await setFollowing(data.user.userId, following) })
  }

  return (
    <>
      <ProfileHero profile={user}>
        <UserStats
          stats={[
            { label: '공개한 코스', value: courses.length },
            { label: '팔로워', value: user.followerCount },
            { label: '팔로잉', value: user.followingCount },
          ]}
        />
        {isMe
          ? <ButtonLink variant="secondary" to="/mypage">마이페이지</ButtonLink>
          : <FollowButton nickname={user.nickname} following={profile !== null && user.isFollowing} onChange={handleFollow} />}
      </ProfileHero>

      <div className={`container-inline ${styles.content}`}>
        <Tabs
          label="보기"
          options={[
            { value: 'courses', label: '공개한 코스', count: courses.length },
            { value: 'tips', label: '다녀온 한 줄', count: tips.length },
          ]}
          selected={tab}
          onSelect={setTab}
        />
        <div className={styles.list}>
          {tab === 'courses' && (courses.length > 0
            ? <CourseGrid courses={courses} />
            : <EmptyState message="공개한 코스가 아직 없어요." />)}
          {tab === 'tips' && (tips.length > 0
            ? <TipGrid tips={tips} />
            : <EmptyState message="남긴 한 줄이 아직 없어요." />)}
        </div>
      </div>
    </>
  )
}

export default UserPage
