import Avatar from '../../../../shared/components/Avatar/Avatar'
import Field from '../../../../shared/components/Field/Field'
import { BREAD_KINDS, BREADS, type BreadKind } from '../../../../shared/lib/bread'
import styles from './AvatarPicker.module.css'

interface AvatarPickerProps {
  avatar: BreadKind
  onChange: (avatar: BreadKind) => void
}

function AvatarPicker({ avatar, onChange }: AvatarPickerProps) {
  return (
    <Field label="프로필 그림">
      <div className={styles.list} role="group" aria-label="프로필 그림">
        {BREAD_KINDS.map((bread) => (
          <button
            key={bread}
            type="button"
            className={styles.option}
            aria-label={`${BREADS[bread].label} 그림`}
            aria-pressed={bread === avatar}
            onClick={() => onChange(bread)}
          >
            <Avatar bread={bread} size="large" />
          </button>
        ))}
      </div>
    </Field>
  )
}

export default AvatarPicker
