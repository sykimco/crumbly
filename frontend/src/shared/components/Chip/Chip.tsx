import type { ButtonHTMLAttributes } from 'react'
import styles from './Chip.module.css'

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean
  /** quiet는 조건이 많은 자리에서 고른 것만 바탕을 칠한다. */
  look?: 'filled' | 'quiet'
}

/** 여러 개 중에서 고르는 알약 모양 버튼 */
function Chip({ selected, look = 'filled', children, ...props }: ChipProps) {
  return (
    <button type="button" className={`${styles.chip} ${styles[look]}`} aria-pressed={selected} {...props}>
      <span className={styles.label}>{children}</span>
    </button>
  )
}

export default Chip
