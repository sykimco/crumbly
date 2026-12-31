import type { ReactNode } from 'react'
import styles from './Finder.module.css'

interface FinderProps {
  /** 화면 낭독기가 읽을 화면 이름 */
  title: string
  /** 문장을 이루는 드롭다운과 글자 */
  children: ReactNode
}

/** 보고 싶은 것을 큰 문장으로 고르는 화면 위쪽 */
function Finder({ title, children }: FinderProps) {
  return (
    <section className={styles.finder}>
      <div className="container-inline wide">
        <h1 className="sr-only">{title}</h1>
        <div className={styles.sentence}>{children}</div>
      </div>
    </section>
  )
}

export default Finder
