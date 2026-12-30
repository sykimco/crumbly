import { useState } from 'react'
import Button from '../Button/Button'
import Modal from '../Modal/Modal'
import styles from './ConfirmDialog.module.css'

interface ConfirmDialogProps {
  title: string
  message: string
  confirmLabel: string
  /** 끝나면 부르는 쪽에서 창을 닫는다. */
  onConfirm: () => Promise<void>
  onClose: () => void
}

/** 되돌릴 수 없는 일을 하기 전에 한 번 더 묻는다. */
function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose }: ConfirmDialogProps) {
  const [working, setWorking] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleConfirm() {
    setWorking(true)
    setFailed(false)
    try {
      await onConfirm()
    } catch {
      setFailed(true)
      setWorking(false)
    }
  }

  return (
    <Modal label={title} onClose={onClose}>
      <div className={styles.body}>
        <h2 className={styles.title}>{title}</h2>
        <p className="muted">{message}</p>
        {failed && <p className="error-text" role="alert">처리하지 못했어요. 다시 시도해주세요.</p>}
        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>취소</Button>
          <Button disabled={working} onClick={handleConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
