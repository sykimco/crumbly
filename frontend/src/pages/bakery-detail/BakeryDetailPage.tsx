import { useParams } from 'react-router'
import { getBakeryDetail, getBakeryReviews } from '../../features/bakery/api'
import type { BakeryReview } from '../../features/bakery/types'
import { getBakeryTips, getPublicCoursesWith } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import TipGrid from '../../features/course/components/TipGrid/TipGrid'
import { toMapPoints } from '../../features/course/describe'
import BackLink from '../../shared/components/BackLink/BackLink'
import MapView from '../../shared/components/MapView/MapView'
import MoreLink from '../../shared/components/MoreLink/MoreLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import BakeryHero from './components/BakeryHero/BakeryHero'
import ReviewSection from './components/ReviewSection/ReviewSection'
import styles from './BakeryDetailPage.module.css'

async function loadPage(bakeryId: number, signal: AbortSignal) {
  const [detail, tips, courses] = await Promise.all([
    getBakeryDetail(bakeryId, signal),
    getBakeryTips(bakeryId),
    getPublicCoursesWith(bakeryId),
  ])
  return { detail, tips, courses, reviews: await getBakeryReviews(detail.name) }
}

function BakeryDetailPage() {
  const { bakeryId = '' } = useParams()
  const { data, failed, setData } = useAsync((signal) => loadPage(Number(bakeryId), signal), bakeryId)

  if (!data) return <PageStatus failed={failed} failedMessage="빵집 정보를 불러오지 못했어요." />

  const { detail, tips, courses, reviews } = data

  function handleReviewAdd(review: BakeryReview) {
    if (data) setData({ ...data, reviews: [review, ...data.reviews] })
  }

  return (
    <div className="container">
      <BackLink to="/bakery-explore">빵집</BackLink>
      <BakeryHero bakery={detail} reviews={reviews} tips={tips} />
      <div className={styles.map}><MapView label={`${detail.name} 위치`} points={toMapPoints([detail])} /></div>

      {tips.length > 0 && (
        <section className={styles.section} aria-labelledby="tips-title">
          <SectionTitle id="tips-title" action={<MoreLink to="/bakery-tips">전체 보기</MoreLink>}>다녀온 사람의 한 줄</SectionTitle>
          <TipGrid tips={tips} />
        </section>
      )}

      <ReviewSection key={detail.bakeryId} bakeryName={detail.name} reviews={reviews} onAdd={handleReviewAdd} />

      {courses.length > 0 && (
        <section className={styles.section} aria-labelledby="bakery-courses-title">
          <SectionTitle id="bakery-courses-title">이 빵집이 들어간 코스</SectionTitle>
          <CourseGrid courses={courses} />
        </section>
      )}
    </div>
  )
}

export default BakeryDetailPage
