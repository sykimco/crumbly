import Avatar from '../../../../shared/components/Avatar/Avatar'
import Field from '../../../../shared/components/Field/Field'
import PhotoButton from '../../../../shared/components/PhotoButton/PhotoButton'
import { BREAD_KINDS, BREADS, type BreadKind } from '../../../../shared/lib/bread'
import styles from './AvatarPicker.module.css'

interface AvatarPickerProps {
  avatar: BreadKind
  photoUrl: string | null
  onChange: (next: { avatar?: BreadKind; photoUrl: string | null }) => void
}

/** 빵 그림을 고르거나 내 사진을 올린다. 그림을 고르면 올린 사진은 뺀다. */
function AvatarPicker({ avatar, photoUrl, onChange }: AvatarPickerProps) {
  return (
    <Field label="프로필 그림">
      <div className={styles.list} role="group" aria-label="프로필 그림">
        {BREAD_KINDS.map((bread) => (
          <button
            key={bread}
            type="button"
            className={styles.option}
            aria-label={`${BREADS[bread].label} 그림`}
            aria-pressed={!photoUrl && bread === avatar}
            onClick={() => onChange({ avatar: bread, photoUrl: null })}
          >
            <Avatar bread={bread} size="large" />
          </button>
        ))}
      </div>
      <PhotoButton label={photoUrl ? '사진 바꾸기' : '내 사진 올리기'} onSelect={(url) => onChange({ photoUrl: url })} />
    </Field>
  )
}

export default AvatarPicker
