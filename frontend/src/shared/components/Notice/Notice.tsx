import type { ReactNode } from 'react'
import styles from './Notice.module.css'

/** 화면 위쪽에서 지금 상태를 알려주는 한두 줄 */
function Notice({ children }: { children: ReactNode }) {
  return <p className={styles.notice} role="status">{children}</p>
}

export default Notice
