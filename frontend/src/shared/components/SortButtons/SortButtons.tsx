import styles from './SortButtons.module.css'

interface SortButtonsProps<T extends string> {
  options: { value: T; label: string }[]
  selected: T
  onSelect: (value: T) => void
}

function SortButtons<T extends string>({ options, selected, onSelect }: SortButtonsProps<T>) {
  return (
    <div className={styles.group} role="group" aria-label="정렬">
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
