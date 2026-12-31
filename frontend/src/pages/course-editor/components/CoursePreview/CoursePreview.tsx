import RouteMap from '../../../../features/course/components/RouteMap/RouteMap'
import { describeMinutes, ESTIMATE_NOTE, TRANSPORT_LABELS } from '../../../../features/course/describe'
import HashTags from '../../../../shared/components/HashTags/HashTags'
import type { CourseDraft } from '../../useCourseDraft'
import styles from './CoursePreview.module.css'

interface CoursePreviewProps {
  draft: CourseDraft
  /** 예상 총 소요시간(분). 계산하는 중이거나 빵집이 없으면 null */
  totalMinutes: number | null
}

/** 지도와 요약 */
function CoursePreview({ draft, totalMinutes }: CoursePreviewProps) {
  const { title, transport, stops, tags } = draft
  return (
    <>
      <RouteMap
        label="코스 지도"
        stops={stops.map((stop) => ({ ...stop, transportToNext: stop.transportToNext ?? transport }))}
      />
      <div className={styles.summary}>
        <strong className={styles.title}>{title.trim() || '코스 이름을 정해주세요'}</strong>
        <p className="muted">{TRANSPORT_LABELS[transport]} · {stops.length}곳</p>
        {totalMinutes !== null && (
          <>
            <p className={styles.time}>예상 {describeMinutes(totalMinutes)}</p>
            <p className={styles.basis}>{ESTIMATE_NOTE}</p>
          </>
        )}
        <HashTags tags={tags} />
      </div>
    </>
  )
}

export default CoursePreview
