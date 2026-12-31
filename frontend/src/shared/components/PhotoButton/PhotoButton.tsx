import { useState, type ChangeEvent } from 'react'
import plusIcon from '../../../assets/icons/plus.svg'
import { shrinkPhoto } from '../../lib/photo'
import { buttonClass } from '../Button/buttonClass'
import Icon from '../Icon/Icon'
import styles from './PhotoButton.module.css'

interface PhotoButtonProps {
  label: string
  /** 긴 변을 이 크기(px)까지 줄인다. */
  maxSide?: number
  /** 올리기 좋은 크기로 줄인 JPEG 사진 */
  onSelect: (photo: Blob) => void
}

/** 기기에서 사진 하나를 고른다. */
function PhotoButton({ label, maxSide = 1280, onSelect }: PhotoButtonProps) {
  const [failed, setFailed] = useState(false)

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setFailed(false)
    try {
      onSelect(await shrinkPhoto(file, maxSide))
    } catch {
      setFailed(true)
    }
  }

  return (
    <>
      <label className={buttonClass({ variant: 'secondary', className: styles.button })}>
        <Icon src={plusIcon} size={18} />{label}
        <input type="file" accept="image/*" className="sr-only" onChange={handleChange} />
      </label>
      {failed && <p className="error-text" role="alert">이 사진은 열 수 없어요. JPG나 PNG 사진을 골라주세요.</p>}
    </>
  )
}

export default PhotoButton
