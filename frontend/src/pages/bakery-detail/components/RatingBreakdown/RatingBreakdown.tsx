import starFilledIcon from '../../../../assets/icons/star-filled.svg'
import starIcon from '../../../../assets/icons/star.svg'
import { averageRating, countRatings } from '../../../../features/bakery/summarizeReviews'
import type { BakeryReview } from '../../../../features/bakery/types'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './RatingBreakdown.module.css'

const STARS = [1, 2, 3, 4, 5]

/** 별점 평균과 점수마다 몇 명이 줬는지. 리뷰가 없으면 아무것도 그리지 않는다. */
function RatingBreakdown({ reviews }: { reviews: BakeryReview[] }) {
  const average = averageRating(reviews)
  if (average === null) return null
  return (
    <div className={styles.breakdown}>
      <div className={styles.average}>
        <strong className={styles.score}><span className="sr-only">별점 평균 </span>{average.toFixed(1)}</strong>
        <span className={styles.stars} aria-hidden="true">
          <Stars icon={starIcon} />
          <span className={styles.filled} style={{ width: `${(average / STARS.length) * 100}%` }}><Stars icon={starFilledIcon} /></span>
        </span>
      </div>
      <ul className={styles.rows}>
        {countRatings(reviews).map(({ score, count }) => (
          <li key={score} className={styles.row}>
            <span>{score}점</span>
            <span className={styles.track}><span className={styles.fill} style={{ width: `${(count / reviews.length) * 100}%` }} /></span>
            <span className={styles.count}>{count}<span className="sr-only">명</span></span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Stars({ icon }: { icon: string }) {
  return <span className={styles.five}>{STARS.map((star) => <Icon key={star} src={icon} size={20} />)}</span>
}

export default RatingBreakdown
