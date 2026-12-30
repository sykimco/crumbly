import { describeWait } from '../../../../features/course/describe'
import type { CourseStop } from '../../../../features/course/types'
import styles from './VisitNote.module.css'

/** 다녀온 사람이 빵집마다 남긴 기록 */
function VisitNote({ stop }: { stop: CourseStop }) {
  const when = [stop.arrivedAt && `${stop.arrivedAt} 도착`, describeWait(stop.waitMinutes)].filter(Boolean).join(' · ')
  return (
    <>
      {when && <p className={styles.when}>{when}</p>}
      <p className={styles.tip}>{stop.tip || '남긴 한 줄이 없어요.'}</p>
    </>
  )
}

export default VisitNote
