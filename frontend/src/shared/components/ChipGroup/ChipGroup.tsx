import Chip from '../Chip/Chip'
import styles from './ChipGroup.module.css'

interface ChipGroupProps<T extends string> {
  label: string
  options: { value: T; label: string }[]
  selected: T
  onSelect: (value: T) => void
  look?: 'filled' | 'quiet'
}

/** 하나만 고르는 알약 버튼 묶음 */
function ChipGroup<T extends string>({ label, options, selected, onSelect, look = 'filled' }: ChipGroupProps<T>) {
  return (
    <div className={`${styles.group} ${styles[look]}`} role="group" aria-label={label}>
      {options.map((option) => (
        <Chip key={option.value} look={look} selected={option.value === selected} onClick={() => onSelect(option.value)}>
          {option.label}
        </Chip>
      ))}
    </div>
  )
}

export default ChipGroup
