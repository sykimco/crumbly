import styles from './Button.module.css'

export interface ButtonLook {
  /** soft는 카드 안에서 다른 화면으로 가는 작은 버튼에 쓴다. */
  variant?: 'primary' | 'secondary' | 'soft' | 'text'
  /** large는 화면을 끝내는 동작에 쓴다. */
  size?: 'medium' | 'large'
  className?: string
}

export function buttonClass({ variant = 'primary', size = 'medium', className = '' }: ButtonLook) {
  return [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ')
}
