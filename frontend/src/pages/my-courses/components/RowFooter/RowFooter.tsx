import type { ReactNode } from 'react'
import styles from './RowFooter.module.css'

/** 갈 코스와 다녀온 코스 줄의 아래쪽. 빵집 이름과 버튼의 자리를 맞춘다. */
function RowFooter({ tags, children }: { tags: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className={styles.tags}>{tags}</div>
      <div className={styles.actions}>{children}</div>
    </>
  )
}

export default RowFooter
