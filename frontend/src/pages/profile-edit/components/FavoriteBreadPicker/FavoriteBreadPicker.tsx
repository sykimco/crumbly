import checkIcon from '../../../../assets/icons/check.svg'
import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import Icon from '../../../../shared/components/Icon/Icon'
import { BREAD_NAMES, BREADS, type BreadName } from '../../../../shared/lib/bread'
import styles from './FavoriteBreadPicker.module.css'

const MAX_COUNT = 3

interface FavoriteBreadPickerProps {
  selected: BreadName[]
  onChange: (breads: BreadName[]) => void
}

function FavoriteBreadPicker({ selected, onChange }: FavoriteBreadPickerProps) {
  function toggle(bread: BreadName) {
    onChange(selected.includes(bread) ? selected.filter((name) => name !== bread) : [...selected, bread])
  }

  return (
    <section aria-labelledby="favorite-title">
      <h2 id="favorite-title" className="sub-title">좋아하는 빵</h2>
      <p className="muted">세 가지까지 고를 수 있어요</p>
      <div className={styles.list} role="group" aria-labelledby="favorite-title">
        {BREAD_NAMES.map((bread) => {
          const active = selected.includes(bread)
          return (
            <button
              key={bread}
              type="button"
              className={styles.option}
              aria-pressed={active}
              disabled={!active && selected.length >= MAX_COUNT}
              onClick={() => toggle(bread)}
            >
              <span
                className={`${styles.tile} ${active ? styles.selected : ''}`}
                style={{ backgroundColor: BREADS[bread].tile }}
              >
                <BreadImage bread={bread} size={52} />
                {active && <span className={styles.check}><Icon src={checkIcon} size={16} /></span>}
              </span>
              {BREADS[bread].label}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default FavoriteBreadPicker
