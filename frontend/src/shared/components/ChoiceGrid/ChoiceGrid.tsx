import { toggleValue } from '../../lib/toggle'
import styles from './ChoiceGrid.module.css'

interface ChoiceGridProps<T extends string> {
  label: string
  options: { value: T; label: string }[]
  selected: T[]
  onChange: (selected: T[]) => void
  max: number
}

/** 같은 크기의 네모 버튼에서 max개까지 고른다. */
function ChoiceGrid<T extends string>({ label, options, selected, onChange, max }: ChoiceGridProps<T>) {
  return (
    <div className={styles.grid} role="group" aria-label={label}>
      {options.map(({ value, label: text }) => {
        const active = selected.includes(value)
        return (
          <button
            key={value}
            type="button"
            className={styles.choice}
            aria-pressed={active}
            disabled={!active && max > 1 && selected.length >= max}
            onClick={() => onChange(toggleValue(selected, value, max))}
          >
            {text}
          </button>
        )
      })}
    </div>
  )
}

export default ChoiceGrid
