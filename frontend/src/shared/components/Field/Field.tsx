import type { ReactNode } from 'react'
import styles from './Field.module.css'

interface FieldProps {
  label: string
  /** 이름 옆의 작은 글자. 예: "선택", "1 / 3" */
  note?: string
  /** 입력칸의 id. 버튼 묶음처럼 입력칸이 없으면 비운다. */
  htmlFor?: string
  children: ReactNode
}

/** 입력 하나의 이름과 내용 */
function Field({ label, note, htmlFor, children }: FieldProps) {
  const name = <>{label}{note && <span className={styles.note}> {note}</span>}</>
  return (
    <div className={styles.field}>
      {htmlFor
        ? <label className={styles.label} htmlFor={htmlFor}>{name}</label>
        : <p className={styles.label}>{name}</p>}
      {children}
    </div>
  )
}

export default Field
