import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { findBakeryExtra, getBakeries, getBakeryDetail } from '../../features/bakery/api'
import { getBakeryTips, getPublicCoursesWith } from '../../features/course/api'
import CourseCard from '../../features/course/components/CourseCard/CourseCard'
import { toMapPoints } from '../../features/course/describe'
import BackLink from '../../shared/components/BackLink/BackLink'
import MapView from '../../shared/components/MapView/MapView'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import ViewLikeCount from '../../shared/components/ViewLikeCount/ViewLikeCount'
import { useAsync } from '../../shared/hooks/useAsync'
import { breadOfBakery } from '../../shared/lib/bread'
import AuthorModal from '../components/AuthorModal'
import BakeryHero from './components/BakeryHero/BakeryHero'
import BakeryInfo from './components/BakeryInfo/BakeryInfo'
import BreadMenu from './components/BreadMenu/BreadMenu'
import VisitTipList from './components/VisitTipList/VisitTipList'
import styles from './BakeryDetailPage.module.css'

/** 상세 API에는 동네와 좌표가 없어서 목록에서 함께 찾는다. */
async function loadPage(bakeryId: number, signal: AbortSignal) {
  const [detail, bakeries, tips, courses] = await Promise.all([
    getBakeryDetail(bakeryId, signal),
    getBakeries(signal),
    getBakeryTips(bakeryId),
    getPublicCoursesWith(bakeryId),
  ])
  return { detail, summary: bakeries.find((bakery) => bakery.bakeryId === bakeryId), tips, courses }
}

function BakeryDetailPage() {
  const { bakeryId = '' } = useParams()
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { data, failed } = useAsync((signal) => loadPage(Number(bakeryId), signal), bakeryId)
  const [authorId, setAuthorId] = useState<number | null>(null)

  if (!data) return <PageStatus failed={failed} failedMessage="빵집 정보를 불러오지 못했어요." />

  const { detail, summary, tips, courses } = data
  const extra = findBakeryExtra(detail.name)

  function handleAdd() {
    if (requireLogin('코스를 만들려면 로그인이 필요해요.')) navigate(`/course/create?bakeries=${bakeryId}`)
  }

  return (
    <div className="container">
      <BackLink to="/bakery-explore">빵집 찾기</BackLink>
      <BakeryHero
        name={detail.name}
        district={summary?.district}
        introduction={extra?.introduction}
        imageUrl={detail.imageUrl}
        bread={breadOfBakery(detail.bakeryId)}
        onAdd={handleAdd}
      />

      <div className={styles.columns}>
        <div className={styles.main}>
          {extra && <BreadMenu breads={extra.breads} />}
          <VisitTipList tips={tips} onAuthorClick={setAuthorId} />
        </div>
        <aside className={styles.side}>
          {summary && <MapView label={`${detail.name} 위치`} points={toMapPoints([summary])} />}
          <BakeryInfo
            address={detail.address}
            phoneNumber={detail.phoneNumber}
            openingHours={extra?.openingHours}
            closedOn={extra?.closedOn}
          />
        </aside>
      </div>

      {courses.length > 0 && (
        <section className={styles.courses} aria-labelledby="bakery-courses-title">
          <h2 id="bakery-courses-title" className="section-title">이 빵집이 들어간 코스</h2>
          <div className={`course-grid ${styles.grid}`}>
            {courses.map((course) => (
              <CourseCard
                key={course.courseId}
                course={course}
                to={`/course/${course.courseId}`}
                footer={<ViewLikeCount views={course.viewCount} likes={course.likeCount} />}
              />
            ))}
          </div>
        </section>
      )}

      <AuthorModal userId={authorId} onClose={() => setAuthorId(null)} />
    </div>
  )
}

export default BakeryDetailPage
