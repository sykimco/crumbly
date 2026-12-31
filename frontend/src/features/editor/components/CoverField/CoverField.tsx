import { coverUrl } from '../../../../shared/api/images'
import Button from '../../../../shared/components/Button/Button'
import Cover from '../../../../shared/components/Cover/Cover'
import Field from '../../../../shared/components/Field/Field'
import PhotoButton from '../../../../shared/components/PhotoButton/PhotoButton'
import { PHOTO_SIDE } from '../../usePhotoUpload'
import styles from './CoverField.module.css'

interface CoverFieldProps {
  imageId: number | null
  /** 어느 목록에 나오는지, 사진이 없으면 어떻게 보이는지 알려준다. */
  hint: string
  onSelect: (photo: Blob) => void
  onRemove: () => void
}

/** 목록 카드에 나올 대표 사진. 카드와 같은 비율로 미리 보여준다. */
function CoverField({ imageId, hint, onSelect, onRemove }: CoverFieldProps) {
  return (
    <Field label="대표 사진" note="선택">
      <div className={styles.cover}>
        <Cover imageUrl={coverUrl(imageId)} className={styles.preview} />
        <div className={styles.side}>
          <p className="muted">{hint}</p>
          <div className={styles.actions}>
            <PhotoButton label={imageId === null ? '사진 등록' : '사진 바꾸기'} maxSide={PHOTO_SIDE} onSelect={onSelect} />
            {imageId !== null && <Button variant="text" onClick={onRemove}>사진 빼기</Button>}
          </div>
        </div>
      </div>
    </Field>
  )
}

export default CoverField
