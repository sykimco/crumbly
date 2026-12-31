import BreadTally from '../../../../features/bakery/components/BreadTally/BreadTally'
import type { summarizeReviews } from '../../../../features/bakery/summarizeReviews'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import TallyBars, { type TallyBar } from '../../../../shared/components/TallyBars/TallyBars'
import styles from './ReviewHighlights.module.css'

interface ReviewHighlightsProps {
  summary: ReturnType<typeof summarizeReviews>
  reviewCount: number
}

/** 리뷰에서 많이 고른 빵의 특징, 가게의 좋은 점, 먹은 빵 */
function ReviewHighlights({ summary, reviewCount }: ReviewHighlightsProps) {
  const { kinds, traits, shopPoints } = summary
  if (kinds.length + traits.length + shopPoints.length === 0) return null
  const max = Math.max(traits[0]?.count ?? 0, shopPoints[0]?.count ?? 0)

  return (
    <section className={styles.section} aria-labelledby="highlights-title">
      <div>
        <SectionTitle id="highlights-title">이런 점이 좋았어요</SectionTitle>
        <p className={styles.note}>리뷰를 쓴 {reviewCount}명이 골랐어요.</p>
      </div>
      {max > 0 && (
        <div className={styles.groups}>
          <Group title="빵" items={traits} max={max} />
          <Group title="가게" items={shopPoints} max={max} />
        </div>
      )}
      {kinds.length > 0 && <div><h3 className={styles.title}>많이 먹은 빵</h3><BreadTally kinds={kinds} /></div>}
    </section>
  )
}

function Group({ title, items, max }: { title: string; items: TallyBar[]; max: number }) {
  if (items.length === 0) return null
  return <div><h3 className={styles.title}>{title}</h3><TallyBars items={items} max={max} /></div>
}

export default ReviewHighlights
