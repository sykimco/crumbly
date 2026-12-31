import Avatar from '../../../../shared/components/Avatar/Avatar'
import Field from '../../../../shared/components/Field/Field'
import PhotoButton from '../../../../shared/components/PhotoButton/PhotoButton'
import { BREAD_KINDS, BREADS, type BreadKind } from '../../../../shared/lib/bread'
import styles from './AvatarPicker.module.css'

interface AvatarPickerProps {
  avatar: BreadKind
  photoUrl: string | null
  onPhotoChange: (photo: Blob) => void
  onAvatarChange: (avatar: BreadKind) => void
}

/** 가장 크게 보이는 곳(124px)에서도 선명한 크기 */
const PHOTO_SIDE = 400

/** 프로필에 쓸 빵 그림이나 내 사진을 고른다. */
function AvatarPicker({ avatar, photoUrl, onPhotoChange, onAvatarChange }: AvatarPickerProps) {
  return (
    <Field label="프로필 그림">
      <div className={styles.list} role="group" aria-label="프로필 그림">
        {photoUrl && <span className={styles.photo}><Avatar bread={avatar} photoUrl={photoUrl} size="large" /></span>}
        {BREAD_KINDS.map((bread) => (
          <button
            key={bread}
            type="button"
            className={styles.option}
            aria-label={`${BREADS[bread].label} 그림`}
            aria-pressed={!photoUrl && bread === avatar}
            onClick={() => onAvatarChange(bread)}
          >
            <Avatar bread={bread} size="large" />
          </button>
        ))}
      </div>
      <div className={styles.upload}>
        <PhotoButton label={photoUrl ? '사진 바꾸기' : '내 사진 등록'} maxSide={PHOTO_SIDE} onSelect={onPhotoChange} />
        <p className="muted">{photoUrl ? '빵 그림을 고르면 사진 대신 그림이 나와요.' : '빵 그림 대신 내 사진을 쓸 수 있어요.'}</p>
      </div>
    </Field>
  )
}

export default AvatarPicker
