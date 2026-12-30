import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import { BREAD_NAMES, BREADS, type BreadName } from '../../../../shared/lib/bread'
import styles from './BreadFilter.module.css'

interface BreadFilterProps {
  selected: BreadName | null
  onSelect: (bread: BreadName | null) => void
}

function BreadFilter({ selected, onSelect }: BreadFilterProps) {
  const tileClass = (active: boolean) => `${styles.tile} ${active ? styles.selected : ''}`

  return (
    <div className={styles.filter} role="group" aria-label="빵 종류">
      <button type="button" className={styles.option} aria-pressed={selected === null} onClick={() => onSelect(null)}>
        <span className={tileClass(selected === null)}>전체</span>
        모든 빵
      </button>
      {BREAD_NAMES.map((bread) => (
        <button
          key={bread}
          type="button"
          className={styles.option}
          aria-pressed={selected === bread}
          onClick={() => onSelect(bread)}
        >
          <span className={tileClass(selected === bread)} style={{ backgroundColor: BREADS[bread].tile }}>
            <BreadImage bread={bread} size={65} />
          </span>
          {BREADS[bread].label}
        </button>
      ))}
    </div>
  )
}

export default BreadFilter
