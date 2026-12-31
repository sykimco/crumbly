import { useParams } from 'react-router'
import { getBakeryDetail } from '../../features/bakery/api'
import { getReviews } from '../../features/bakery/reviewApi'
import type { BakeryReview } from '../../features/bakery/types'
import { getBakeryTips, getPublicCoursesWith } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import TipGrid from '../../features/course/components/TipGrid/TipGrid'
import { toMapPoints } from '../../features/course/describe'
import BackLink from '../../shared/components/BackLink/BackLink'
import MapView from '../../shared/components/MapView/MapView'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import BakeryHero from './components/BakeryHero/BakeryHero'
import ReviewSection from './components/ReviewSection/ReviewSection'
import styles from './BakeryDetailPage.module.css'

async function loadPage(bakeryId: number, signal: AbortSignal) {
  const [detail, tips, courses, reviews] = await Promise.all([
    getBakeryDetail(bakeryId, signal),
    getBakeryTips(bakeryId),
    getPublicCoursesWith(bakeryId),
    getReviews(bakeryId, signal),
  ])
  return { detail, tips, courses, reviews }
}

function BakeryDetailPage() {
  const { bakeryId = '' } = useParams()
  const { data, failed, setData } = useAsync((signal) => loadPage(Number(bakeryId), signal), bakeryId)

  if (!data) return <PageStatus failed={failed} failedMessage="빵집 정보를 불러오지 못했어요." />

  const { detail, tips, courses, reviews } = data

  async function handleReviewsChange(next: BakeryReview[]) {
    setData({ detail, tips, courses, reviews: next })
    // 평균 대기시간은 다녀온 기록까지 더해 서버가 계산하므로 다시 받는다. 못 받으면 예전 값을 둔다.
    try {
      setData({ detail: await getBakeryDetail(detail.bakeryId), tips, courses, reviews: next })
    } catch {
      // 리뷰는 이미 저장됐다.
    }
  }

  return (
    <div className="container">
      <BackLink to="/bakery-explore">빵집</BackLink>
      <BakeryHero bakery={detail} reviews={reviews} />
      <div className={styles.map}><MapView label={`${detail.name} 위치`} points={toMapPoints([detail])} /></div>

      {tips.length > 0 && (
        <section className={styles.section} aria-labelledby="tips-title">
          <SectionTitle id="tips-title">다녀온 사람의 한 줄</SectionTitle>
          <TipGrid tips={tips} />
        </section>
      )}

      <ReviewSection key={detail.bakeryId} bakeryId={detail.bakeryId} reviews={reviews} onChange={handleReviewsChange} />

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
