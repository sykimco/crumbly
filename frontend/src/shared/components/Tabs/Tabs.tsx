import styles from './Tabs.module.css'

interface TabsProps<T extends string> {
  label: string
  options: { value: T; label: string; count?: number }[]
  selected: T
  onSelect: (value: T) => void
}

/** 같은 자리의 목록을 바꿔 보는 버튼. 고른 것 아래에 선을 긋는다. */
function Tabs<T extends string>({ label, options, selected, onSelect }: TabsProps<T>) {
  return (
    <div className={styles.tabs} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.tab}
          aria-pressed={option.value === selected}
          onClick={() => onSelect(option.value)}
        >
          {option.label} {option.count}
        </button>
      ))}
    </div>
  )
}

export default Tabs
