import type { BakeryReview } from '../../../../features/bakery/types'
import { summarizeReviews, type Tally } from '../../summarizeReviews'
import styles from './ReviewSummary.module.css'

/** 리뷰에서 많이 나온 빵 종류와 특징 */
function ReviewSummary({ reviews }: { reviews: BakeryReview[] }) {
  const { kinds, traits } = summarizeReviews(reviews)
  if (kinds.length + traits.length === 0) return null
  return (
    <div className={styles.summary}>
      <TallyList title="많이 먹은 빵" items={kinds} />
      <TallyList title="이런 점이 좋았대요" items={traits} prefix="#" />
    </div>
  )
}

function TallyList({ title, items, prefix = '' }: { title: string; items: Tally[]; prefix?: string }) {
  if (items.length === 0) return null
  return (
    <div>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {items.map(({ label, count }) => (
          <li key={label}>{prefix}{label} <span className={styles.count}>{count}</span></li>
        ))}
      </ul>
    </div>
  )
}

export default ReviewSummary
