import type { BakeryTip, CourseStop } from '../../../../features/course/types'
import { formatMonthDay } from '../../../../shared/lib/date'
import { formatPlace } from '../../../../shared/lib/region'
import styles from './PlanNote.module.css'

interface PlanNoteProps {
  stop: CourseStop
  /** 먼저 다녀온 사람이 남긴 한 줄 */
  tip?: BakeryTip
}

/** 가기 전에 알아두면 좋은 내용 */
function PlanNote({ stop, tip }: PlanNoteProps) {
  return (
    <>
      <p className={styles.meta}>{formatPlace(stop)}</p>
      <p className={styles.tip}>{tip ? tip.text : '아직 다녀온 사람이 남긴 한 줄이 없어요.'}</p>
      {tip && <p className={styles.meta}>{tip.author.nickname} · {formatMonthDay(tip.visitedOn)}</p>}
    </>
  )
}

export default PlanNote
