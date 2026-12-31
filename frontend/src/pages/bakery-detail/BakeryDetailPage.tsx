import { useParams } from 'react-router'
import { getBakeryDetail } from '../../features/bakery/api'
import BreadTile from '../../features/bakery/components/BreadTile/BreadTile'
import RatingSummary from '../../features/bakery/components/RatingSummary/RatingSummary'
import { getReviews } from '../../features/bakery/reviewApi'
import { averageRating, countedReviews, summarizeReviews } from '../../features/bakery/summarizeReviews'
import type { BakeryReview } from '../../features/bakery/types'
import { getPublicCoursesWith } from '../../features/course/api'
import BackLink from '../../shared/components/BackLink/BackLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import { BREADS } from '../../shared/lib/bread'
import { formatPlace } from '../../shared/lib/region'
import BakerySideCard from './components/BakerySideCard/BakerySideCard'
import PassingCourses from './components/PassingCourses/PassingCourses'
import ReviewHighlights from './components/ReviewHighlights/ReviewHighlights'
import ReviewSection from './components/ReviewSection/ReviewSection'
import styles from './BakeryDetailPage.module.css'

async function loadPage(bakeryId: number, signal: AbortSignal) {
  const [detail, courses, reviews] = await Promise.all([
    getBakeryDetail(bakeryId, signal),
    getPublicCoursesWith(bakeryId),
    getReviews(bakeryId, signal),
  ])
  return { detail, courses, reviews }
}

/** 왼쪽에서 리뷰와 코스를 읽고, 오른쪽에서 위치를 보며 코스에 담는다. */
function BakeryDetailPage() {
  const { bakeryId = '' } = useParams()
  const { data, failed, setData } = useAsync((signal) => loadPage(Number(bakeryId), signal), bakeryId)

  if (!data) return <PageStatus failed={failed} failedMessage="빵집 정보를 불러오지 못했어요." />

  const { detail, courses, reviews } = data
  const counted = countedReviews(reviews)
  const summary = summarizeReviews(counted)
  const topKind = summary.kinds[0]?.label ?? null

  async function handleReviewsChange(next: BakeryReview[]) {
    setData({ detail, courses, reviews: next })
    // 평균 대기시간은 서버가 계산하므로 다시 받는다. 못 받으면 예전 값을 둔다.
    try {
      setData({ detail: await getBakeryDetail(detail.bakeryId), courses, reviews: next })
    } catch {
      // 리뷰는 이미 저장됐다.
    }
  }

  return (
    <div className={`container ${styles.page}`}>
      <BackLink to="/bakery-explore">빵집 찾기</BackLink>
      <div className={styles.columns}>
        <header className={styles.head}>
          <BreadTile kind={topKind} breadSize={78} className={styles.bread} />
          <div>
            <p className={styles.place}>{formatPlace(detail)}{topKind && ` · ${BREADS[topKind].label}`}</p>
            <h1 className={styles.name}>{detail.name}</h1>
            <RatingSummary rating={averageRating(counted)} reviewCount={counted.length} />
          </div>
        </header>
        <div className={styles.side}><BakerySideCard bakery={detail} /></div>
        <div className={styles.main}>
          <ReviewHighlights summary={summary} reviewCount={counted.length} />
          <PassingCourses courses={courses} bakeryId={detail.bakeryId} />
          <ReviewSection key={detail.bakeryId} bakeryId={detail.bakeryId} reviews={reviews} onChange={handleReviewsChange} />
        </div>
      </div>
    </div>
  )
}

export default BakeryDetailPage
