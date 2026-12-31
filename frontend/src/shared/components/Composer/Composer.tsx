import { useState, type FormEvent, type ReactNode } from 'react'
import Button from '../Button/Button'
import styles from './Composer.module.css'

interface ComposerProps {
  label: string
  placeholder?: string
  /** 이미 쓴 글을 고칠 때의 원래 글 */
  initialText?: string
  submitLabel?: string
  /** 있으면 취소 버튼을 보여준다. */
  onCancel?: () => void
  /** 글을 저장했으면 true. true면 적은 내용을 비운다. */
  onSubmit: (text: string) => Promise<boolean>
  /** 글 말고 더 필요한 것이 있으면 false */
  ready?: boolean
  /** 글 칸 위에 놓을 입력. 예: 별점 */
  children?: ReactNode
  /** 이미 쓴 글을 그 자리에서 고칠 때처럼 작게 보여준다. */
  compact?: boolean
}

const MAX_LENGTH = 300

/** 댓글과 리뷰를 쓰는 칸 */
function Composer({
  label, placeholder, initialText = '', submitLabel = '등록', onCancel, onSubmit, ready = true, children, compact = false,
}: ComposerProps) {
  const [draft, setDraft] = useState(initialText)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const text = draft.trim()

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!text || !ready || sending) return
    setSending(true)
    setFailed(false)
    try {
      if (await onSubmit(text)) setDraft('')
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className={`${styles.box} ${compact ? styles.compact : ''}`} onSubmit={handleSubmit}>
      {children}
      <textarea
        className={styles.text}
        aria-label={label}
        rows={compact ? 2 : 3}
        maxLength={MAX_LENGTH}
        placeholder={placeholder}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      <div className={styles.footer}>
        <span className={styles.count}>{draft.length} / {MAX_LENGTH}</span>
        <div className={styles.buttons}>
          {onCancel && <Button variant="text" onClick={onCancel}>취소</Button>}
          <Button type="submit" disabled={!text || !ready || sending}>{submitLabel}</Button>
        </div>
      </div>
      {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
    </form>
  )
}

export default Composer
