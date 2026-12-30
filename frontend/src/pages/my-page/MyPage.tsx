import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useSession } from '../../features/auth/session'
import { useFavoriteBakeries } from '../../features/bakery/useFavoriteBakeries'
import ProfileHero from '../../features/user/components/ProfileHero/ProfileHero'
import Button from '../../shared/components/Button/Button'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Tabs from '../../shared/components/Tabs/Tabs'
import FavoriteList from './components/FavoriteList/FavoriteList'
import PeopleList from './components/PeopleList/PeopleList'
import { useMyPeople } from './useMyPeople'
import styles from './MyPage.module.css'

type Tab = 'favorites' | 'followers' | 'followings'

function MyPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { logout } = useSession()
  const { people, failed, follow } = useMyPeople()
  // RequireAuth 안에 있어서 항상 로그인한 상태다.
  const favorites = useFavoriteBakeries(true)
  const [tab, setTab] = useState<Tab>('favorites')

  if (!people) return <PageStatus failed={failed} failedMessage="마이페이지를 불러오지 못했어요." />

  const { me, followers, followings } = people

  async function handleLogout() {
    // 로그인이 필요한 화면에 있으면 로그인 화면으로 밀려나므로 먼저 홈으로 옮긴다.
    navigate('/')
    try {
      await logout()
    } catch {
      navigate('/mypage', { state: { logoutFailed: true } })
    }
  }

  return (
    <>
      <ProfileHero profile={me}>
        <ButtonLink to="/course/my">내 코스 보기</ButtonLink>
        <ButtonLink variant="secondary" to="/mypage/edit">프로필 수정</ButtonLink>
        <Button variant="text" onClick={handleLogout}>로그아웃</Button>
        {state?.logoutFailed && <p className="error-text" role="alert">로그아웃하지 못했어요. 다시 시도해주세요.</p>}
      </ProfileHero>

      <div className={`container-inline ${styles.content}`}>
        <Tabs
          label="보기"
          options={[
            { value: 'favorites', label: '찜한 가게', count: favorites.favorites.length },
            { value: 'followers', label: '팔로워', count: me.followerCount },
            { value: 'followings', label: '팔로잉', count: me.followingCount },
          ]}
          selected={tab}
          onSelect={setTab}
        />
        {tab === 'favorites' && <FavoriteList {...favorites} />}
        {tab === 'followers' && (
          <PeopleList people={followers} emptyMessage="아직 팔로워가 없어요. 다녀온 코스를 공개해보세요." onFollow={follow} />
        )}
        {tab === 'followings' && (
          <PeopleList people={followings} emptyMessage="아직 팔로우한 사람이 없어요. 마음에 드는 코스의 글쓴이를 눌러보세요." onFollow={follow} />
        )}
      </div>
    </>
  )
}

export default MyPage
