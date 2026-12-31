import { useState, type FormEvent } from 'react'
import Button from '../../../../shared/components/Button/Button'
import Modal from '../../../../shared/components/Modal/Modal'
import RadioList from '../../../../shared/components/RadioList/RadioList'
import TextArea from '../../../../shared/components/TextField/TextArea'
import { hideContent } from '../../adminApi'
import { CONTENT_NAMES, REASONS } from '../../describe'
import type { ContentRef, Reason } from '../../types'
import styles from './HideDialog.module.css'

const MAX_MEMO = 300

interface HideDialogProps {
  target: ContentRef
  /** 신고를 보고 숨길 때는 가장 많이 온 이유를 미리 골라 둔다. */
  initialReason?: Reason
  onHidden: () => void
  onClose: () => void
}

/** 숨기는 이유를 고른다. 이유는 처리 기록에 남고, 작성자에게도 알릴 수 있다. */
function HideDialog({ target, initialReason, onHidden, onClose }: HideDialogProps) {
  const [reason, setReason] = useState<Reason | null>(initialReason ?? null)
  const [memo, setMemo] = useState('')
  const [notifyAuthor, setNotifyAuthor] = useState(true)
  const [state, setState] = useState<'writing' | 'sending' | 'failed'>('writing')
  const title = `이 ${CONTENT_NAMES[target.type].object} 숨길까요?`

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!reason) return
    setState('sending')
    try {
      await hideContent(target, { reason, memo: memo.trim(), notifyAuthor })
      onHidden()
    } catch {
      setState('failed')
    }
  }

  return (
    <Modal label={title} onClose={onClose}>
      <div className={styles.body}>
        <h2 className={styles.title}>{title}</h2>
        <p className="muted">작성자 말고는 아무도 볼 수 없게 돼요. 지워지지 않아서 언제든 복구할 수 있어요.</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <RadioList label="숨기는 이유" options={REASONS} selected={reason} onSelect={setReason} />
          <TextArea
            label="메모"
            note="관리자만 볼 수 있어요"
            rows={2}
            value={memo}
            maxLength={MAX_MEMO}
            onChange={(event) => setMemo(event.target.value)}
          />
          <label className={styles.check}>
            <input type="checkbox" checked={notifyAuthor} onChange={(event) => setNotifyAuthor(event.target.checked)} />
            작성자에게 이유를 알림으로 보내기
          </label>
          {state === 'failed' && <p className="error-text" role="alert">숨기지 못했어요. 다시 눌러주세요.</p>}
          <div className={styles.actions}>
            <Button variant="secondary" onClick={onClose}>취소</Button>
            <Button type="submit" disabled={!reason || state === 'sending'}>숨기기</Button>
          </div>
        </form>
      </div>
    </Modal>
  )
}

export default HideDialog
