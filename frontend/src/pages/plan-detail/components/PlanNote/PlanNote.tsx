import { findBakeryExtra } from '../../../../features/bakery/api'
import type { BakeryTip, CourseStop } from '../../../../features/course/types'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './PlanNote.module.css'

interface PlanNoteProps {
  stop: CourseStop
  /** 먼저 다녀온 사람이 남긴 한 줄 */
  tip?: BakeryTip
}

/** 가기 전에 알아두면 좋은 내용 */
function PlanNote({ stop, tip }: PlanNoteProps) {
  const hours = findBakeryExtra(stop.name)?.openingHours
  return (
    <>
      <p className={styles.meta}>{[stop.district, hours && `영업 ${hours}`].filter(Boolean).join(' · ')}</p>
      <p className={styles.tip}>{tip ? tip.text : '아직 다녀온 사람이 남긴 한 줄이 없어요.'}</p>
      {tip && <p className={styles.meta}>{tip.author.nickname} · {formatMonthDay(tip.visitedOn)}</p>}
    </>
  )
}

export default PlanNote
