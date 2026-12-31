import type { ReactNode } from 'react'
import { Link } from 'react-router'
import arrowIcon from '../../../../assets/icons/arrow-right.svg'
import { getBakeryDetail } from '../../../../features/bakery/api'
import BakeryInfo from '../../../../features/bakery/components/BakeryInfo/BakeryInfo'
import BreadTally from '../../../../features/bakery/components/BreadTally/BreadTally'
import { getReviews } from '../../../../features/bakery/reviewApi'
import { countedReviews, summarizeReviews } from '../../../../features/bakery/summarizeReviews'
import type { BakeryReview, BakerySummary } from '../../../../features/bakery/types'
import { getPublicCoursesWith } from '../../../../features/course/api'
import { describePlan } from '../../../../features/course/describe'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import Icon from '../../../../shared/components/Icon/Icon'
import PostItem from '../../../../shared/components/PostItem/PostItem'
import TallyBars from '../../../../shared/components/TallyBars/TallyBars'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './BakeryPanelBody.module.css'

const MAX_COURSES = 2
const MAX_REVIEWS = 2

async function loadBody(bakeryId: number, signal: AbortSignal) {
  const [detail, reviews, courses] = await Promise.all([
    getBakeryDetail(bakeryId, signal), getReviews(bakeryId, signal), getPublicCoursesWith(bakeryId),
  ])
  return { detail, reviews: countedReviews(reviews), courses }
}

/** 가게 정보의 스크롤되는 부분. 목록에 이미 있는 주소와 대기는 받는 동안에도 보여준다. */
function BakeryPanelBody({ bakery }: { bakery: BakerySummary }) {
  const { bakeryId, address, waiting } = bakery
  const { data, failed } = useAsync((signal) => loadBody(bakeryId, signal), String(bakeryId))
  const path = `/bakery-detail/${bakeryId}`

  return (
    <>
      <div className={styles.info}><BakeryInfo address={address} phoneNumber={data?.detail.phoneNumber} waiting={waiting} /></div>
      {failed && <p className={`error-text ${styles.failed}`} role="alert">리뷰를 불러오지 못했어요.</p>}

      {data?.reviews.length === 0 && (
        <div className={styles.empty}>
          <strong>첫 리뷰를 남겨주세요</strong>
          <p className="muted">다녀왔다면 어떤 빵이 맛있었는지 알려주세요.</p>
          <ButtonLink variant="secondary" to={`${path}#reviews`}>리뷰 쓰기</ButtonLink>
        </div>
      )}
      {data && data.reviews.length > 0 && <Highlights reviews={data.reviews} />}

      {data && data.courses.length > 0 && (
        <Block title="이 빵집이 들어간 코스" note={`${data.courses.length}개`}>
          <ul className={styles.courses}>
            {data.courses.slice(0, MAX_COURSES).map((course) => (
              <li key={course.courseId}>
                <Link to={`/course/${course.courseId}`} className={styles.course}>
                  <span><strong>{course.title}</strong><span className={styles.plan}>{describePlan(course)}</span></span>
                  <Icon src={arrowIcon} size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {data && data.reviews.length > 0 && (
        <Block title="최근 리뷰">
          <ul>
            {data.reviews.slice(0, MAX_REVIEWS).map((review) => (
              <PostItem
                key={review.reviewId}
                compact
                author={review.author}
                when={`${review.rating}점 · ${formatMonthDay(review.writtenOn)}`}
                text={review.text}
              />
            ))}
          </ul>
        </Block>
      )}

      <div className={styles.more}>
        <ButtonLink variant="secondary" className={styles.detail} to={path}>
          {data && data.reviews.length > 0 ? '리뷰 모두 보기' : '자세한 정보 보기'}
        </ButtonLink>
      </div>
    </>
  )
}

/** 빵과 가게의 좋은 점을 한 목록에 섞어, 많이 고른 것부터 보여준다. */
function Highlights({ reviews }: { reviews: BakeryReview[] }) {
  const { kinds, traits, shopPoints } = summarizeReviews(reviews)
  const points = [
    ...traits.map((trait) => ({ ...trait, group: '빵' })),
    ...shopPoints.map((point) => ({ ...point, group: '가게' })),
  ].sort((a, b) => b.count - a.count)

  return (
    <>
      {points.length > 0 && (
        <Block title="이런 점이 좋았어요" note={`${reviews.length}명 참여`}><TallyBars items={points} max={points[0].count} /></Block>
      )}
      {kinds.length > 0 && <Block title="많이 먹은 빵"><BreadTally kinds={kinds} /></Block>}
    </>
  )
}

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className={styles.block}>
      <h3 className={styles.title}>{title}{note && <span className={styles.note}>{note}</span>}</h3>
      {children}
    </section>
  )
}

export default BakeryPanelBody
