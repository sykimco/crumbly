import type { ReactNode } from 'react'
import styles from './EmptyState.module.css'

interface EmptyStateProps {
  message: string
  /** 다음에 할 수 있는 행동 */
  action?: ReactNode
}

function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <div className={styles.box}>
      <p className={styles.message}>{message}</p>
      {action}
    </div>
  )
}

export default EmptyState
