import { useEffect, useRef, useState } from 'react'
import moreIcon from '../../../assets/icons/more.svg'
import IconButton from '../IconButton/IconButton'
import styles from './MoreMenu.module.css'

interface MoreMenuProps {
  label: string
  items: { label: string; danger?: boolean; disabled?: boolean; onSelect: () => void }[]
}

/** 점 세 개를 누르면 펼쳐지는 작은 메뉴 */
function MoreMenu({ label, items }: MoreMenuProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function closeOnOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutside)
    return () => document.removeEventListener('pointerdown', closeOnOutside)
  }, [open])

  return (
    <div ref={root} className={styles.menu} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}>
      <IconButton icon={moreIcon} label={label} aria-expanded={open} onClick={() => setOpen(!open)} />
      {open && (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.label}>
              <button type="button" className={`${styles.item} ${item.danger ? styles.danger : ''}`} disabled={item.disabled} onClick={() => { setOpen(false); item.onSelect() }}>{item.label}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MoreMenu
