import { useEffect, useRef, type ReactNode } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import IconButton from '../IconButton/IconButton'
import styles from './Modal.module.css'

interface ModalProps {
  label: string
  onClose: () => void
  children: ReactNode
}

/** 브라우저의 dialog를 써서 초점 가두기, Esc로 닫기, 닫은 뒤 초점 되돌리기를 맡긴다. */
function Modal({ label, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={styles.content}>
        {children}
        <IconButton className={styles.close} icon={closeIcon} label="닫기" tone="white" onClick={onClose} />
      </div>
    </dialog>
  )
}

export default Modal
