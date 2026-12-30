import { useState, type KeyboardEvent } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import Button from '../Button/Button'
import Icon from '../Icon/Icon'
import styles from './TagInput.module.css'

interface TagInputProps {
  id?: string
  label: string
  /** 직접 적은 태그 */
  tags: string[]
  onAdd: (tag: string) => void
  onRemove: (tag: string) => void
  /** 더 넣을 수 없으면 true */
  full: boolean
  placeholder: string
  maxLength?: number
}

/** 태그를 적어서 넣는다. Enter, 띄어쓰기, 쉼표, 추가 버튼이 모두 같은 일을 한다. */
function TagInput({ id, label, tags, onAdd, onRemove, full, placeholder, maxLength = 10 }: TagInputProps) {
  const [word, setWord] = useState('')
  const canAdd = !full && cleanTag(word) !== ''

  function add(text: string) {
    const tag = cleanTag(text)
    if (tag && !full) onAdd(tag)
    setWord('')
  }

  function handleChange(text: string) {
    if (/[\s,]$/.test(text)) add(text)
    else setWord(text)
  }

  function handleKeyDown(event: KeyboardEvent) {
    // 한글을 조합하는 중의 Enter는 글자를 완성하는 키라서 넘긴다.
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    event.preventDefault()
    add(word)
  }

  return (
    <div className={styles.box}>
      {tags.map((tag) => (
        <span key={tag} className={styles.tag}>
          #{tag}
          <button type="button" className={styles.remove} aria-label={`${tag} 태그 지우기`} onClick={() => onRemove(tag)}>
            <Icon src={closeIcon} size={16} />
          </button>
        </span>
      ))}
      <input
        id={id}
        className={styles.input}
        aria-label={id ? undefined : label}
        value={word}
        maxLength={maxLength}
        disabled={full}
        placeholder={full ? '태그를 다 골랐어요' : placeholder}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button variant="secondary" className={styles.add} disabled={!canAdd} onClick={() => add(word)}>추가</Button>
    </div>
  )
}

function cleanTag(text: string) {
  return text.replace(/[#\s,]/g, '')
}

export default TagInput
