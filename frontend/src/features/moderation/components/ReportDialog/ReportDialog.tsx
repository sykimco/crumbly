import { useState, type FormEvent } from 'react'
import Button from '../../../../shared/components/Button/Button'
import Modal from '../../../../shared/components/Modal/Modal'
import RadioList from '../../../../shared/components/RadioList/RadioList'
import TextArea from '../../../../shared/components/TextField/TextArea'
import { CONTENT_NAMES, REASONS } from '../../describe'
import type { ReportTarget } from '../../report'
import type { Reason } from '../../types'
import styles from './ReportDialog.module.css'

const MAX_DETAIL = 300

interface ReportDialogProps {
  target: ReportTarget
  onSubmit: (reason: Reason, detail: string) => Promise<void>
  onClose: () => void
}

/** 이유를 골라 신고를 보낸다. 보낸 뒤에는 같은 창에서 결과를 어떻게 알려주는지 말한다. */
function ReportDialog({ target, onSubmit, onClose }: ReportDialogProps) {
  const [reason, setReason] = useState<Reason | null>(null)
  const [detail, setDetail] = useState('')
  const [state, setState] = useState<'writing' | 'sending' | 'failed' | 'sent'>('writing')
  const { label, object } = CONTENT_NAMES[target.type]
  const detailRequired = reason === 'OTHER'

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!reason) return
    setState('sending')
    try {
      await onSubmit(reason, detail.trim())
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <Modal label="신고를 보냈어요" onClose={onClose}>
        <div className={styles.body} role="status">
          <h2 className={styles.title}>신고를 보냈어요</h2>
          <p className="muted">관리자가 확인한 뒤 결과를 알림으로 알려드릴게요.</p>
          <div className={styles.actions}><Button onClick={onClose}>확인</Button></div>
        </div>
      </Modal>
    )
  }

  return (
    <Modal label="신고하기" onClose={onClose}>
      <div className={styles.body}>
        <h2 className={styles.title}>이 {object} 신고할까요?</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.subject}>
            <span className={styles.note}>{label} · {target.subject.author}</span>
            <p className={styles.text}>{target.subject.text}</p>
          </div>
          <RadioList label="어떤 점이 문제인가요?" options={REASONS} selected={reason} onSelect={setReason} />
          {reason && (
            <TextArea
              label="자세히 알려주세요"
              note={detailRequired ? '꼭 적어주세요' : '선택'}
              rows={2}
              placeholder="예: 같은 글을 여러 번 올려요"
              value={detail}
              maxLength={MAX_DETAIL}
              onChange={(event) => setDetail(event.target.value)}
            />
          )}
          <p className={styles.note}>누가 신고했는지는 작성자에게 알리지 않아요.</p>
          {state === 'failed' && <p className="error-text" role="alert">신고를 보내지 못했어요. 다시 눌러주세요.</p>}
          <div className={styles.actions}>
            <Button variant="secondary" onClick={onClose}>취소</Button>
            <Button type="submit" disabled={!reason || (detailRequired && !detail.trim()) || state === 'sending'}>신고하기</Button>
          </div>
        </form>
      </div>
    </Modal>
  )
}

export default ReportDialog
