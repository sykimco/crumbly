import { useId, type InputHTMLAttributes } from 'react'
import styles from './TextField.module.css'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  invalid?: boolean
}

function TextField({ label, hint, invalid = false, className = '', ...props }: TextFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined

  return (
    <div className={`${styles.field} ${className}`}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      <input
        id={id}
        className={styles.input}
        aria-invalid={invalid || undefined}
        aria-describedby={hintId}
        {...props}
      />
      {hint && (
        <p id={hintId} className={`${styles.hint} ${invalid ? styles.invalid : ''}`}>{hint}</p>
      )}
    </div>
  )
}

export default TextField
