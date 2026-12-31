import Button from '../../../../shared/components/Button/Button'
import type { Story } from '../../useStoryEditor'
import styles from './EditorBar.module.css'

interface EditorBarProps {
  story: Story
  /** 지금까지 적은 제목. 비어 있으면 heading을 보여준다. */
  title: string
  heading: string
  /** 더 필요한 것이나 지금까지 쓴 것의 요약 */
  summary: string
  submitLabel: string
  disabled: boolean
  /** 저장하지 못했는지 */
  failed?: boolean
  onSubmit: () => void
  onCancel: () => void
}

/** 화면 아래에 늘 보이는 요약과 나가기, 등록 버튼 */
function EditorBar({ story, title, heading, summary, submitLabel, disabled, failed = false, onSubmit, onCancel }: EditorBarProps) {
  const error = failed && '저장하지 못했어요. 다시 시도해주세요.'
  return (
    <div className={styles.bar} role="region" aria-label={heading}>
      <div className={styles.inner}>
        <div className={styles.info}>
          <strong className={styles.title}>{title.trim() || heading}</strong>
          <span className={error ? 'error-text' : styles.summary} role="status">
            {error || (story.uploading ? '사진을 올리는 중이에요…' : summary)}
          </span>
        </div>
        <Button variant="secondary" size="large" onClick={onCancel}>나가기</Button>
        <Button size="large" className={styles.submit} disabled={disabled || story.uploading} onClick={onSubmit}>{submitLabel}</Button>
      </div>
    </div>
  )
}

export default EditorBar
