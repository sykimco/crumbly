import CourseCover from '../../../../features/course/components/CourseCover/CourseCover'
import { describeCourse, describeRoute } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import ToggleSwitch from '../../../../shared/components/ToggleSwitch/ToggleSwitch'
import { formatMonthDay } from '../../../../shared/lib/date'
import CoverPhotoPicker from '../CoverPhotoPicker/CoverPhotoPicker'
import styles from './PublishPanel.module.css'

interface PublishPanelProps {
  course: Course
  publicBlocker: string | null
  canSave: boolean
  failed: boolean
  onCoverChange: (imageUrl: string | null) => void
  onPublicChange: (isPublic: boolean) => void
  onSave: () => void
}

function PublishPanel({
  course, publicBlocker, canSave, failed, onCoverChange, onPublicChange, onSave,
}: PublishPanelProps) {
  const { isPublic, visitedOn } = course

  return (
    <aside className={styles.panel}>
      <h2 className="sub-title">공개하면 이렇게 보여요</h2>
      <div className={styles.preview}>
        <CourseCover imageUrl={course.coverImageUrl} />
        <CoverPhotoPicker imageUrl={course.coverImageUrl} onChange={onCoverChange} />
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.meta}>{describeCourse(course)}</p>
        <p className={styles.route}>{describeRoute(course.stops)}</p>
        <p className="muted">
          {course.author.nickname} · {visitedOn ? `${formatMonthDay(visitedOn)} 다녀옴` : '다녀온 날을 적어주세요'}
        </p>
      </div>

      <div className={styles.publish}>
        <div>
          <strong className="sub-title">모두에게 공개</strong>
          <p className="muted">
            {publicBlocker ?? (isPublic ? '누구나 보고 가져갈 수 있어요.' : '지금은 나만 볼 수 있어요.')}
          </p>
        </div>
        <ToggleSwitch
          label="모두에게 공개"
          checked={isPublic}
          disabled={publicBlocker !== null}
          onChange={onPublicChange}
        />
      </div>

      <Button size="large" disabled={!canSave} onClick={onSave}>
        {isPublic ? '저장하고 공개하기' : '나만 보게 저장하기'}
      </Button>
      {failed && <p className={styles.error} role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
    </aside>
  )
}

export default PublishPanel
