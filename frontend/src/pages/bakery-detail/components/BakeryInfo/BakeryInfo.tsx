import clockIcon from '../../../../assets/icons/clock.svg'
import phoneIcon from '../../../../assets/icons/phone.svg'
import pinIcon from '../../../../assets/icons/pin.svg'
import { describeAverageWait } from '../../../../features/bakery/describeWait'
import type { BakeryDetail } from '../../../../features/bakery/types'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './BakeryInfo.module.css'

/** 값이 없는 항목은 지어내지 않고 줄을 뺀다. */
function BakeryInfo({ bakery }: { bakery: BakeryDetail }) {
  const { waiting } = bakery
  const rows = [
    { icon: pinIcon, label: '주소', value: bakery.address },
    { icon: phoneIcon, label: '전화', value: bakery.phoneNumber },
    { icon: clockIcon, label: '대기', value: waiting && `${describeAverageWait(waiting)} · 기록 ${waiting.recordCount}개` },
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
