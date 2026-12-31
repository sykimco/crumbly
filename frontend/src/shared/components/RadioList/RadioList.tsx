import { useId } from 'react'
import styles from './RadioList.module.css'

interface RadioListProps<T extends string> {
  label: string
  options: { value: T; label: string }[]
  /** 아직 고르지 않았으면 null */
  selected: T | null
  onSelect: (value: T) => void
  /** 짧은 이름은 옆으로 늘어놓는다. */
  inline?: boolean
}

/** 이름이 길거나 하나씩 읽고 골라야 할 때 쓰는 세로 목록. 짧은 것은 ChipGroup을 쓴다. */
function RadioList<T extends string>({ label, options, selected, onSelect, inline = false }: RadioListProps<T>) {
  const name = useId()
  return (
    <fieldset className={styles.list}>
      <legend className={styles.label}>{label}</legend>
      <div className={inline ? styles.inline : undefined}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              className={styles.input}
              name={name}
              checked={option.value === selected}
              onChange={() => onSelect(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default RadioList
