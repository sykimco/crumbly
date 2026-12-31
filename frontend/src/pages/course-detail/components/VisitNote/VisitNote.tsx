import { describeWait } from '../../../../features/course/describe'
import type { CourseStop } from '../../../../features/course/types'
import styles from './VisitNote.module.css'

/** 다녀온 사람이 빵집에 남긴 기록. 없으면 아무것도 그리지 않는다. */
function VisitNote({ stop }: { stop: CourseStop }) {
  const when = [stop.arrivedAt && `${stop.arrivedAt} 도착`, describeWait(stop.waitMinutes)].filter(Boolean).join(' · ')
  return (
    <>
      {when && <p className={styles.when}>{when}</p>}
      {stop.tip && <p className={styles.tip}>{stop.tip}</p>}
    </>
  )
}

export default VisitNote
