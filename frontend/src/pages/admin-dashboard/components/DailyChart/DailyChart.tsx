import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import { formatMonthDay } from '../../../../shared/lib/date'
import type { Day } from '../../api'
import styles from './DailyChart.module.css'

/** 날마다 새로 생긴 글과 코스. 막대 높이는 2주 가운데 가장 많은 날에 맞춘다. */
function DailyChart({ days }: { days: Day[] }) {
  const max = Math.max(...days.flatMap(({ posts, courses }) => [posts, courses]), 1)
  const height = (count: number) => ({ height: `${(count / max) * 100}%` })

  return (
    <>
      <SectionTitle
        lined
        action={(
          <span className={styles.legend}>
            <span className={styles.key}><span className={`${styles.swatch} ${styles.post}`} />글</span>
            <span className={styles.key}><span className={`${styles.swatch} ${styles.course}`} />코스</span>
          </span>
        )}
      >
        최근 2주 새 글과 코스
      </SectionTitle>
      <ol className={styles.chart}>
        {days.map(({ date, posts, courses }) => (
          <li key={date} className={styles.day} title={`${formatMonthDay(date)} 글 ${posts}개, 코스 ${courses}개`}>
            <span className="sr-only">{formatMonthDay(date)} 글 {posts}개, 코스 {courses}개</span>
            <span className={styles.bars} aria-hidden="true">
              <span className={`${styles.bar} ${styles.post}`} style={height(posts)} />
              <span className={`${styles.bar} ${styles.course}`} style={height(courses)} />
            </span>
            <span className={styles.date} aria-hidden="true">{Number(date.slice(8))}</span>
          </li>
        ))}
      </ol>
      <p className={styles.max}>가장 많은 날 {max}개</p>
    </>
  )
}

export default DailyChart
