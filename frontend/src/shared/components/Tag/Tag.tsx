import type { ReactNode } from 'react'
import styles from './Tag.module.css'

function Tag({ children, tone = 'soft' }: { children: ReactNode; tone?: 'soft' | 'white' }) {
  return <span className={`${styles.tag} ${styles[tone]}`}>{children}</span>
}

export default Tag
