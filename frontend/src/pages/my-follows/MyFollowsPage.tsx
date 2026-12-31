import { useSearchParams } from 'react-router'
import BackLink from '../../shared/components/BackLink/BackLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Tabs from '../../shared/components/Tabs/Tabs'
import PeopleList from './components/PeopleList/PeopleList'
import styles from './MyFollowsPage.module.css'
import { useMyPeople } from './useMyPeople'

type Tab = 'followers' | 'followings'

/** 마이페이지에서 팔로워나 팔로잉을 누르면 열리는 목록 */
function MyFollowsPage() {
  const [params, setParams] = useSearchParams()
  const tab: Tab = params.get('tab') === 'followings' ? 'followings' : 'followers'
  const { people, failed, follow } = useMyPeople()

  if (!people) return <PageStatus failed={failed} failedMessage="팔로우 목록을 불러오지 못했어요." />

  const { me, followers, followings } = people

  return (
    <div className="container">
      <div className={styles.column}>
        <BackLink to="/mypage">마이페이지</BackLink>
        <h1 className="sr-only">팔로우</h1>
        <Tabs
          label="보기"
          options={[
            { value: 'followers', label: '팔로워', count: me.followerCount },
            { value: 'followings', label: '팔로잉', count: me.followingCount },
          ]}
          selected={tab}
          onSelect={(next) => setParams(next === 'followings' ? { tab: next } : {}, { replace: true })}
        />
        {tab === 'followers'
          ? <PeopleList people={followers} emptyMessage="아직 팔로워가 없어요. 코스를 공개해보세요." onFollow={follow} />
          : <PeopleList people={followings} emptyMessage="아직 팔로우한 사람이 없어요. 마음에 드는 코스의 글쓴이를 눌러보세요." onFollow={follow} />}
      </div>
    </div>
  )
}

export default MyFollowsPage
