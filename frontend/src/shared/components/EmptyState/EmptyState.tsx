import type { ReactNode } from 'react'
import { BREADS } from '../../lib/bread'
import styles from './EmptyState.module.css'

interface EmptyStateProps {
  message: string
  /** 다음에 할 수 있는 행동 */
  action?: ReactNode
  /** plain은 바탕 없이 빵 그림을 함께 보여준다. */
  look?: 'box' | 'plain'
}

function EmptyState({ message, action, look = 'box' }: EmptyStateProps) {
  return (
    <div className={`${styles.state} ${styles[look]}`}>
      {look === 'plain' && <img className={styles.bread} src={BREADS.soft_bread.image} width={78} height={78} alt="" />}
      <p className={styles.message}>{message}</p>
      {action}
    </div>
  )
}

export default EmptyState
