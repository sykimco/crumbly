import { describeCourse } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import Cover from '../../../../shared/components/Cover/Cover'
import Field from '../../../../shared/components/Field/Field'
import PhotoButton from '../../../../shared/components/PhotoButton/PhotoButton'
import ToggleSwitch from '../../../../shared/components/ToggleSwitch/ToggleSwitch'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './PublishPanel.module.css'

interface PublishPanelProps {
  course: Course
  publicBlocker: string | null
  canSave: boolean
  failed: boolean
  onCoverChange: (imageUrl: string | null) => void
  onTipPublicChange: (isPublic: boolean) => void
  onPublicChange: (isPublic: boolean) => void
  onSave: () => void
}

function PublishPanel({
  course, publicBlocker, canSave, failed,
  onCoverChange, onTipPublicChange, onPublicChange, onSave,
}: PublishPanelProps) {
  const { title, coverImageUrl, isPublic, isTipPublic, visitedOn, author } = course
  return (
    <aside className={styles.panel} aria-label="공개 설정">
      <Field label="공개하면 이렇게 보여요">
        <div className={styles.preview}>
          <Cover imageUrl={coverImageUrl} className={styles.cover} />
          <strong className={styles.title}>{title}</strong>
          <p className="muted">{describeCourse(course)}</p>
          <p className="muted">
            {author.nickname} · {visitedOn ? `${formatMonthDay(visitedOn)}에 다녀왔어요` : '다녀온 날을 적어주세요'}
          </p>
          <div className={styles.photo}>
            <PhotoButton label={coverImageUrl ? '사진 바꾸기' : '대표 사진 올리기'} onSelect={onCoverChange} />
            {coverImageUrl && <Button variant="text" onClick={() => onCoverChange(null)}>사진 빼기</Button>}
          </div>
          <p className={styles.photoNote}>사진은 아직 이 탭에서만 보여요. 새로고침하면 사라져요.</p>
        </div>
      </Field>

      <div className={styles.publish}>
        <div className={styles.publishRow}>
          <div>
            <strong className={styles.label}>한 줄 후기 공개</strong>
            <p className="muted">
              {publicBlocker ?? (isTipPublic ? '한 줄 후기를 공개해요.' : '한 줄 후기는 나만 볼 수 있어요.')}
            </p>
          </div>
          <ToggleSwitch
            label="한 줄 후기 공개"
            checked={isTipPublic}
            disabled={publicBlocker !== null}
            onChange={onTipPublicChange}
          />
        </div>
        <div className={styles.publishRow}>
          <div>
            <strong className={styles.label}>코스 공개</strong>
            <p className="muted">
              {publicBlocker ?? (isPublic ? '누구나 보고 가져갈 수 있어요.' : '지금은 나만 볼 수 있어요.')}
            </p>
          </div>
          <ToggleSwitch
            label="코스 공개"
            checked={isPublic}
            disabled={publicBlocker !== null}
            onChange={onPublicChange}
          />
        </div>
      </div>

      <Button size="large" disabled={!canSave} onClick={onSave}>{isPublic ? '저장하고 공개하기' : '나만 보게 저장하기'}</Button>
      {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
    </aside>
  )
}

export default PublishPanel
