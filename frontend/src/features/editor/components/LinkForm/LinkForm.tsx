import { useState, type FormEvent } from 'react'
import Button from '../../../../shared/components/Button/Button'
import styles from './LinkForm.module.css'

interface LinkFormProps {
  submitLabel: string
  onSubmit: (url: string) => void
  onCancel: () => void
}

/** 링크 주소를 적는 한 줄 */
function LinkForm({ submitLabel, onSubmit, onCancel }: LinkFormProps) {
  const [value, setValue] = useState('')
  const [invalid, setInvalid] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const url = toWebUrl(value)
    if (url) onSubmit(url)
    else setInvalid(true)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        autoFocus
        className={styles.input}
        aria-label="링크 주소"
        aria-invalid={invalid || undefined}
        placeholder="https://"
        value={value}
        onChange={(event) => { setValue(event.target.value); setInvalid(false) }}
      />
      <Button type="submit" variant="secondary">{submitLabel}</Button>
      <Button variant="text" onClick={onCancel}>취소</Button>
      {invalid && <p className={`error-text ${styles.error}`} role="alert">링크 주소를 다시 확인해주세요.</p>}
    </form>
  )
}

/** http, https 주소만 받는다. javascript: 같은 주소는 null */
function toWebUrl(text: string) {
  const trimmed = text.trim()
  const url = URL.parse(/^[a-z]+:/i.test(trimmed) ? trimmed : `https://${trimmed}`)
  return url && /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : null
}

export default LinkForm
