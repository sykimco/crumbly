import { describePlan, listCourseTags, toMapPoints } from '../../../../features/course/describe'
import Button from '../../../../shared/components/Button/Button'
import HashTags from '../../../../shared/components/HashTags/HashTags'
import MapView from '../../../../shared/components/MapView/MapView'
import type { CourseDraft } from '../../useCourseDraft'
import styles from './CoursePreview.module.css'

interface CoursePreviewProps {
  draft: CourseDraft
  /** 저장 버튼 아래의 안내 */
  note: string
  disabled: boolean
  failed: boolean
  onSave: () => void
}

/** 지도와 요약, 저장 버튼 */
function CoursePreview({ draft, note, disabled, failed, onSave }: CoursePreviewProps) {
  return (
    <>
      <div className={styles.map}><MapView label="코스 지도" points={toMapPoints(draft.bakeries)} route="dashed" /></div>
      <div className={styles.summary}>
        <strong className={styles.title}>{draft.title.trim() || '코스 이름을 정해주세요'}</strong>
        <p className="muted">{describePlan({ stops: draft.bakeries, transport: draft.transport })}</p>
        <HashTags tags={listCourseTags(draft)} />
      </div>
      <Button size="large" className={styles.save} disabled={disabled} onClick={onSave}>갈 코스로 저장하기</Button>
      <p className={styles.note} role="status">{note}</p>
      {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
    </>
  )
}

export default CoursePreview
