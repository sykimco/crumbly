import styles from './BakeryInfo.module.css'

interface BakeryInfoProps {
  address: string
  phoneNumber: string | null
  openingHours?: string
  closedOn?: string
}

/** 값이 없는 항목은 지어내지 않고 줄을 뺀다. */
function BakeryInfo({ address, phoneNumber, openingHours, closedOn }: BakeryInfoProps) {
  const rows = [
    ['주소', address],
    ['영업', openingHours],
    ['쉬는 날', closedOn],
    ['전화', phoneNumber],
  ].filter(([, value]) => value)

  return (
    <dl className={styles.info}>
      {rows.map(([label, value]) => (
        <div key={label} className={styles.row}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default BakeryInfo
