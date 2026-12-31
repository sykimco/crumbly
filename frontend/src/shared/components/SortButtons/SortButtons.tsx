import styles from './SortButtons.module.css'

interface SortButtonsProps<T extends string> {
  options: { value: T; label: string }[]
  selected: T
  onSelect: (value: T) => void
  /** 정렬 말고 다른 조건을 고를 때 적는다. */
  label?: string
}

function SortButtons<T extends string>({ options, selected, onSelect, label = '정렬' }: SortButtonsProps<T>) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      {options.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={styles.button}
          aria-pressed={value === selected}
          onClick={() => onSelect(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default SortButtons
