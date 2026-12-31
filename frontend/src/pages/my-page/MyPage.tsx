import { useState } from 'react'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { getFavoriteBakeries } from '../../features/bakery/api'
import { getMyCourses } from '../../features/course/api'
import { getMyProfile } from '../../features/user/api'
import Feed from '../../features/user/components/Feed/Feed'
import ProfileHero from '../../features/user/components/ProfileHero/ProfileHero'
import ProfileStats from '../../features/user/components/ProfileStats/ProfileStats'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Tabs from '../../shared/components/Tabs/Tabs'
import { useAsync } from '../../shared/hooks/useAsync'
import MyCourseList from './components/MyCourseList/MyCourseList'
import styles from './MyPage.module.css'

type Tab = 'courses' | 'feed'

async function loadPage() {
  const [me, courses, favorites] = await Promise.all([getMyProfile(), getMyCourses(), getFavoriteBakeries()])
  return { me, courses, favoriteCount: favorites.length }
}

function MyPage() {
  const requireLogin = useRequireLogin()
  const { data, failed } = useAsync(loadPage)
  const [tab, setTab] = useState<Tab>('courses')

  if (!data) return <PageStatus failed={failed} failedMessage="마이페이지를 불러오지 못했어요." />

  const { me, courses, favoriteCount } = data

  return (
    <>
      <ProfileHero
        profile={me}
        stats={(
          <ProfileStats
            items={[
              { label: '팔로워', value: me.followerCount, to: '/mypage/follows' },
              { label: '팔로잉', value: me.followingCount, to: '/mypage/follows?tab=followings' },
              { label: '찜한 가게', value: favoriteCount, to: '/mypage/favorites' },
            ]}
          />
        )}
      >
        <ButtonLink variant="secondary" to="/mypage/edit">프로필 수정</ButtonLink>
      </ProfileHero>

      <div className={`container-inline ${styles.content}`}>
        <Tabs
          label="보기"
          options={[
            { value: 'courses', label: '코스', count: courses.length },
            { value: 'feed', label: '피드' },
          ]}
          selected={tab}
          onSelect={setTab}
        />
        <div className={styles.panel}>
          {tab === 'courses' ? <MyCourseList courses={courses} /> : <Feed author={me} mine requireLogin={requireLogin} />}
        </div>
      </div>
    </>
  )
}

export default MyPage
