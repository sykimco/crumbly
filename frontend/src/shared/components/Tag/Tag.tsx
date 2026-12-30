import type { ReactNode } from 'react'
import styles from './Tag.module.css'

interface TagProps {
  children: ReactNode
  tone?: 'soft' | 'white' | 'brand' | 'gray'
}

/** 누를 수 없는 짧은 이름표 */
function Tag({ children, tone = 'soft' }: TagProps) {
  return <span className={`${styles.tag} ${styles[tone]}`}>{children}</span>
}

export default Tag
