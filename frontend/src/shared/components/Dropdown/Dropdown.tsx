import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import downIcon from '../../../assets/icons/arrow-down.svg'
import checkIcon from '../../../assets/icons/check.svg'
import Icon from '../Icon/Icon'
import styles from './Dropdown.module.css'

interface DropdownOption<T extends string> {
  value: T
  label: string
  /** assets/icons의 SVG */
  icon?: string
}

interface DropdownProps<T extends string> {
  /** 무엇을 고르는지. 화면에는 보이지 않고 화면 낭독기가 읽는다. */
  label: string
  options: DropdownOption<T>[]
  value: T
  onChange: (value: T) => void
  /** inline은 큰 문장 속에서 글자처럼 보인다. */
  look?: 'button' | 'inline'
}

/** 눌러서 펼친 목록에서 하나를 고른다. 화살표, Home, End, Esc 키로도 쓸 수 있다. */
function Dropdown<T extends string>({ label, options, value, onChange, look = 'button' }: DropdownProps<T>) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const selected = options.find((option) => option.value === value)

  useEffect(() => {
    if (!open) return
    list.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
    // 화면 아래쪽에서 펼쳐도 목록이 다 보이게 한다.
    list.current?.scrollIntoView({ block: 'nearest' })

    function closeOnOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutside)
    return () => document.removeEventListener('pointerdown', closeOnOutside)
  }, [open])

  function close() {
    setOpen(false)
    trigger.current?.focus()
  }

  function handleSelect(next: T) {
    if (next !== value) onChange(next)
    close()
  }

  function handleTriggerKey(event: KeyboardEvent) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    setOpen(true)
  }

  function handleListKey(event: KeyboardEvent) {
    if (event.key === 'Tab') return setOpen(false)

    const items = [...(list.current?.querySelectorAll('button') ?? [])]
    const current = items.findIndex((item) => item === document.activeElement)
    const targets: Record<string, number> = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: (current - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }
    if (event.key === 'Escape') close()
    else if (event.key in targets) items[targets[event.key]].focus()
    else return
    event.preventDefault()
  }

  return (
    <div ref={root} className={styles.dropdown}>
      <button
        ref={trigger}
        type="button"
        className={`${styles.trigger} ${styles[look]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${selected?.label ?? '고르지 않음'}`}
        onClick={() => setOpen(!open)}
        onKeyDown={handleTriggerKey}
      >
        {selected?.icon && <Icon src={selected.icon} />}
        {selected?.label}
        <span className={styles.arrow}><Icon src={downIcon} size={18} /></span>
      </button>
      {open && (
        <ul ref={list} className={styles.list} role="menu" aria-label={label} onKeyDown={handleListKey}>
          {options.map((option) => (
            <li key={option.value} role="none">
              <button
                type="button"
                className={styles.option}
                role="menuitemradio"
                aria-checked={option.value === value}
                tabIndex={-1}
                onClick={() => handleSelect(option.value)}
              >
                {option.icon && <Icon src={option.icon} />}
                <span className={styles.label}>{option.label}</span>
                {option.value === value && <Icon src={checkIcon} size={18} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Dropdown
