import type { ReactNode } from 'react'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
  /** 제목 위의 작은 글자. 어느 메뉴에 있는지 알려준다. */
  eyebrow?: string
  title: string
  description?: ReactNode
  /** 오른쪽에 놓는 버튼 */
  action?: ReactNode
}

function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className={styles.header}>
      <div>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action}
    </div>
  )
}

export default PageHeader
