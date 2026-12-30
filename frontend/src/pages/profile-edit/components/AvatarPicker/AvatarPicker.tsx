import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import { BREAD_NAMES, BREADS, type BreadName } from '../../../../shared/lib/bread'
import styles from './AvatarPicker.module.css'

interface AvatarPickerProps {
  selected: BreadName
  onSelect: (bread: BreadName) => void
}

function AvatarPicker({ selected, onSelect }: AvatarPickerProps) {
  return (
    <section aria-labelledby="avatar-title">
      <h2 id="avatar-title" className="sub-title">프로필 그림</h2>
      <div className={styles.list} role="group" aria-labelledby="avatar-title">
        {BREAD_NAMES.map((bread) => (
          <button
            key={bread}
            type="button"
            className={`${styles.option} ${bread === selected ? styles.selected : ''}`}
            aria-label={`${BREADS[bread].label} 그림`}
            aria-pressed={bread === selected}
            onClick={() => onSelect(bread)}
          >
            <BreadTile bread={bread} size={66} breadSize={52} shape="circle" />
          </button>
        ))}
      </div>
    </section>
  )
}

export default AvatarPicker
