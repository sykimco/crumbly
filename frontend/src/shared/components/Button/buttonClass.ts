import styles from './Button.module.css'

export interface ButtonLook {
  variant?: 'primary' | 'secondary' | 'text'
  /** large는 화면을 끝내는 동작에 쓴다. */
  size?: 'medium' | 'large'
  className?: string
}

export function buttonClass({ variant = 'primary', size = 'medium', className = '' }: ButtonLook) {
  return [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ')
}
