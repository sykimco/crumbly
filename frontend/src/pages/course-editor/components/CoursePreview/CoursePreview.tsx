import RouteMap from '../../../../features/course/components/RouteMap/RouteMap'
import { describeMinutes, ESTIMATE_NOTE, TRANSPORT_LABELS } from '../../../../features/course/describe'
import Button from '../../../../shared/components/Button/Button'
import HashTags from '../../../../shared/components/HashTags/HashTags'
import type { CourseDraft } from '../../useCourseDraft'
import styles from './CoursePreview.module.css'

interface CoursePreviewProps {
  draft: CourseDraft
  /** 예상 총 소요시간(분). 계산하는 중이거나 빵집이 없으면 null */
  totalMinutes: number | null
  /** 저장 버튼 아래의 안내 */
  note: string
  disabled: boolean
  failed: boolean
  onSave: () => void
}

/** 지도와 요약, 저장 버튼 */
function CoursePreview({ draft, totalMinutes, note, disabled, failed, onSave }: CoursePreviewProps) {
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
      <Button size="large" className={styles.save} disabled={disabled} onClick={onSave}>갈 코스로 저장하기</Button>
      <p className={styles.note} role="status">{note}</p>
      {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
    </>
  )
}

export default CoursePreview
