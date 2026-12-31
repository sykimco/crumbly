import type { KeyboardEvent } from 'react'
import styles from './TitleField.module.css'

interface TitleFieldProps {
  label: string
  value: string
  maxLength: number
  onChange: (title: string) => void
  /** 제목을 다 쓰고 Enter를 누르면 부른다. */
  onEnter?: () => void
}

/** 테두리 없이 크게 쓰는 제목. 길어지면 줄이 늘어난다. */
function TitleField({ label, value, maxLength, onChange, onEnter }: TitleFieldProps) {
  function handleKey(event: KeyboardEvent) {
    // 한글을 조합하는 중의 Enter는 글자를 끝내는 것이라 넘어가지 않는다.
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    event.preventDefault()
    onEnter?.()
  }

  return (
    <textarea
      autoFocus
      rows={1}
      className={styles.title}
      aria-label={label}
      placeholder={label}
      maxLength={maxLength}
      value={value}
      onChange={(event) => onChange(event.target.value.replaceAll('\n', ' '))}
      onKeyDown={handleKey}
    />
  )
}

export default TitleField
