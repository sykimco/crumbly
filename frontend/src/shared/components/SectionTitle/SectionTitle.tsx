import type { ReactNode } from 'react'
import styles from './SectionTitle.module.css'

interface SectionTitleProps {
  id?: string
  children: ReactNode
  count?: number
  /** 아래에 선을 그어 목록의 시작을 보여준다. */
  lined?: boolean
  /** 오른쪽에 놓는 링크나 버튼 */
  action?: ReactNode
}

function SectionTitle({ id, children, count, lined = false, action }: SectionTitleProps) {
  return (
    <div className={`${styles.row} ${lined ? styles.lined : ''}`}>
      <h2 id={id} className={styles.title}>
        {children}
        {count !== undefined && <span className={styles.count}> {count}</span>}
      </h2>
      {action}
    </div>
  )
}

export default SectionTitle
