import type { ChangeEvent } from 'react'
import { buttonClass } from '../../../../shared/components/Button/buttonClass'
import Button from '../../../../shared/components/Button/Button'
import styles from './CoverPhotoPicker.module.css'

interface CoverPhotoPickerProps {
  imageUrl: string | null
  onChange: (imageUrl: string | null) => void
}

/** 업로드 API가 없어서 지금은 고른 사진을 이 탭에서만 보여준다. */
function CoverPhotoPicker({ imageUrl, onChange }: CoverPhotoPickerProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) onChange(URL.createObjectURL(file))
    event.target.value = ''
  }

  return (
    <div className={styles.picker}>
      <label className={buttonClass({ variant: 'secondary', className: styles.upload })}>
        {imageUrl ? '사진 바꾸기' : '대표 사진 올리기'}
        <input type="file" accept="image/*" className="sr-only" onChange={handleChange} />
      </label>
      {imageUrl && <Button variant="text" onClick={() => onChange(null)}>사진 빼기</Button>}
    </div>
  )
}

export default CoverPhotoPicker
