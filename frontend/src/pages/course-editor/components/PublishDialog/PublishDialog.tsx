import { useState } from 'react'
import Button from '../../../../shared/components/Button/Button'
import Modal from '../../../../shared/components/Modal/Modal'
import styles from './PublishDialog.module.css'

interface PublishDialogProps {
  /** 새로 등록할 때는 '등록하기', 고칠 때는 '저장하기' */
  submitLabel: string
  initialPublic: boolean
  /** 빵집이 두 곳 이상이라 공개할 수 있는지 */
  canPublish: boolean
  saving: boolean
  failed: boolean
  onSubmit: (isPublic: boolean) => void
  onClose: () => void
}

/** 등록하기 직전에 누가 볼 수 있는지 고른다. */
function PublishDialog({ submitLabel, initialPublic, canPublish, saving, failed, onSubmit, onClose }: PublishDialogProps) {
  const [isPublic, setIsPublic] = useState(initialPublic && canPublish)

  return (
    <Modal label="공개 범위 고르기" onClose={onClose}>
      <div className={styles.body}>
        <h2 className={styles.title}>누구에게 보여줄까요?</h2>
        <div className={styles.choices} role="radiogroup" aria-label="공개 범위">
          <Choice
            label="모두에게 공개"
            description={canPublish ? '코스 찾기에 나오고, 다른 사람이 가져갈 수 있어요.' : '공개하려면 빵집을 두 곳 이상 담아주세요.'}
            checked={isPublic}
            disabled={!canPublish}
            onSelect={() => setIsPublic(true)}
          />
          <Choice
            label="나만 보기"
            description="마이페이지에서 나만 볼 수 있어요. 나중에 공개할 수 있어요."
            checked={!isPublic}
            onSelect={() => setIsPublic(false)}
          />
        </div>
        {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>취소</Button>
          <Button disabled={saving} onClick={() => onSubmit(isPublic)}>{submitLabel}</Button>
        </div>
      </div>
    </Modal>
  )
}

interface ChoiceProps {
  label: string
  description: string
  checked: boolean
  disabled?: boolean
  onSelect: () => void
}

function Choice({ label, description, checked, disabled, onSelect }: ChoiceProps) {
  return (
    <label className={styles.choice}>
      <input type="radio" name="visibility" className={styles.radio} checked={checked} disabled={disabled} onChange={onSelect} />
      <span>
        <strong className={styles.label}>{label}</strong>
        <span className={styles.description}>{description}</span>
      </span>
    </label>
  )
}

export default PublishDialog
