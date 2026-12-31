import { useParams } from 'react-router'
import RestrictionBadge from '../../features/user/components/RestrictionBadge/RestrictionBadge'
import Avatar from '../../shared/components/Avatar/Avatar'
import BackLink from '../../shared/components/BackLink/BackLink'
import Badge from '../../shared/components/Badge/Badge'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDate } from '../../shared/lib/date'
import { getUserDetail } from './api'
import styles from './AdminUserPage.module.css'
import ActivityTable from './components/ActivityTable/ActivityTable'
import RestrictionPanel from './components/RestrictionPanel/RestrictionPanel'

/** 회원 한 명이 쓴 것을 훑어보고 이용을 제한한다. */
function AdminUserPage() {
  const { userId = '' } = useParams()
  const { data, failed, setData } = useAsync((signal) => getUserDetail(Number(userId), signal), userId)

  if (!data) return <PageStatus failed={failed} failedMessage="사용자를 찾을 수 없어요." />

  const { summary, admin, activity, restrictions } = data
  const { member, articleCount, commentCount, reviewCount, reportCount } = summary
  const reload = async () => setData(await getUserDetail(Number(userId)))

  return (
    <>
      <BackLink to="/admin/users">사용자</BackLink>
      <header className={styles.head}>
        <Avatar bread={member.avatar} photoUrl={member.photoUrl} size="large" />
        <div>
          <div className={styles.names}>
            <h1 className={styles.nickname}>{member.nickname}</h1>
            {admin ? <Badge tone="wash">관리자</Badge> : <RestrictionBadge restriction={summary.restriction} />}
          </div>
          <p className="muted">{[summary.email, `${formatDate(summary.joinedAt)} 가입`].filter(Boolean).join(' · ')}</p>
        </div>
      </header>
      <div className={styles.columns}>
        <section className={styles.main} aria-labelledby="activity-title">
          <SectionTitle id="activity-title">활동 내역</SectionTitle>
          <p className="muted">글·코스 {articleCount} · 댓글 {commentCount} · 리뷰 {reviewCount} · 받은 신고 {reportCount}번</p>
          <ActivityTable activity={activity} onChanged={reload} />
        </section>
        <RestrictionPanel userId={member.userId} admin={admin} current={summary.restriction} records={restrictions} onChanged={reload} />
      </div>
    </>
  )
}

export default AdminUserPage
