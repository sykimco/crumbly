import type { ChangeEvent } from 'react'
import plusIcon from '../../../assets/icons/plus.svg'
import { buttonClass } from '../Button/buttonClass'
import Icon from '../Icon/Icon'
import styles from './PhotoButton.module.css'

interface PhotoButtonProps {
  label: string
  onSelect: (imageUrl: string) => void
}

/** 업로드 API가 없어서 지금은 고른 사진을 이 탭에서만 보여준다. */
function PhotoButton({ label, onSelect }: PhotoButtonProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) onSelect(URL.createObjectURL(file))
    event.target.value = ''
  }

  return (
    <label className={buttonClass({ variant: 'secondary', className: styles.button })}>
      <Icon src={plusIcon} size={18} />{label}
      <input type="file" accept="image/*" className="sr-only" onChange={handleChange} />
    </label>
  )
}

export default PhotoButton
