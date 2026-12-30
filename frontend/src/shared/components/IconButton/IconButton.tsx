import type { ButtonHTMLAttributes } from 'react'
import Icon from '../Icon/Icon'
import styles from './IconButton.module.css'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string
  /** 화면 낭독기가 읽을 이름. 예: "골목식빵 담기" */
  label: string
  tone?: 'soft' | 'white' | 'primary' | 'route'
}

function IconButton({ icon, label, tone = 'soft', className = '', ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[tone]} ${className}`}
      aria-label={label}
      {...props}
    >
      <Icon src={icon} />
    </button>
  )
}

export default IconButton
