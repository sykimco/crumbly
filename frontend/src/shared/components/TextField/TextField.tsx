import { useId, type InputHTMLAttributes } from 'react'
import Field from '../Field/Field'
import styles from './TextField.module.css'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  note?: string
  hint?: string
  /** 힌트 오른쪽의 글자 수. 예: "2 / 10" */
  counter?: string
  invalid?: boolean
}

function TextField({ label, note, hint, counter, invalid = false, ...props }: TextFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined

  return (
    <Field label={label} note={note} htmlFor={id}>
      <input
        id={id}
        className={styles.control}
        aria-invalid={invalid || undefined}
        aria-describedby={hintId}
        {...props}
      />
      {(hint || counter) && (
        <p className={`${styles.below} ${invalid ? styles.invalid : ''}`}>
          <span id={hintId}>{hint}</span>
          <span>{counter}</span>
        </p>
      )}
    </Field>
  )
}

export default TextField
