import calendarIcon from '../../../../assets/icons/calendar.svg'
import clockIcon from '../../../../assets/icons/clock.svg'
import phoneIcon from '../../../../assets/icons/phone.svg'
import pinIcon from '../../../../assets/icons/pin.svg'
import talkIcon from '../../../../assets/icons/talk.svg'
import { findBakeryExtra } from '../../../../features/bakery/api'
import type { BakeryDetail } from '../../../../features/bakery/types'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './BakeryInfo.module.css'

interface BakeryInfoProps {
  bakery: BakeryDetail
  /** 다녀온 사람들이 적은 대기 시간. 최근 순서다. */
  waitMinutes: number[]
}

const MAX_WAITS = 3

/** 값이 없는 항목은 지어내지 않고 줄을 뺀다. */
function BakeryInfo({ bakery, waitMinutes }: BakeryInfoProps) {
  const extra = findBakeryExtra(bakery.name)
  const waits = waitMinutes.slice(0, MAX_WAITS).map((minutes) => `${minutes}분`).join(', ')
  const rows = [
    { icon: pinIcon, label: '주소', value: bakery.address },
    { icon: phoneIcon, label: '전화', value: bakery.phoneNumber },
    { icon: clockIcon, label: '영업', value: extra?.openingHours },
    { icon: calendarIcon, label: '쉬는 날', value: extra?.closedOn },
    { icon: talkIcon, label: '기다림', value: waits && `최근 기록 ${waits}` },
  ].filter((row) => row.value)

  return (
    <dl className={styles.info}>
      {rows.map(({ icon, label, value }) => (
        <div key={label} className={styles.row}>
          <span className={styles.icon}><Icon src={icon} size={23} /></span>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default BakeryInfo
