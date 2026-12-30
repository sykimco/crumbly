import { useId, type TextareaHTMLAttributes } from 'react'
import Field from '../Field/Field'
import styles from './TextField.module.css'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  note?: string
  value: string
  maxLength: number
}

function TextArea({ label, note, value, maxLength, ...props }: TextAreaProps) {
  const id = useId()
  return (
    <Field label={label} note={note} htmlFor={id}>
      <textarea id={id} className={`${styles.control} ${styles.area}`} value={value} maxLength={maxLength} {...props} />
      <p className={styles.below}><span /><span>{value.length} / {maxLength}</span></p>
    </Field>
  )
}

export default TextArea
