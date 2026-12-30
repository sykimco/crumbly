import type { ReactNode } from 'react'
import styles from './Chip.module.css'

interface ChipProps {
  selected: boolean
  onClick: () => void
  children: ReactNode
}

/** 여러 개 중에서 고르는 글자 버튼 */
function Chip({ selected, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      className={`${styles.chip} ${selected ? styles.selected : ''}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Chip
