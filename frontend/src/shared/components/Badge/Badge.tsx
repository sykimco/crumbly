import type { ReactNode } from 'react'
import styles from './Badge.module.css'

interface BadgeProps {
  /** soft는 평소 상태, wash는 진행 중, dark는 막힌 상태, alert는 바로 봐야 하는 것, good은 잘 끝난 것 */
  tone?: 'soft' | 'wash' | 'dark' | 'alert' | 'good'
  children: ReactNode
}

/** 상태를 짧게 적는 알약 */
function Badge({ tone = 'soft', children }: BadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>
}

export default Badge
