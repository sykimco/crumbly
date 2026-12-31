import clockIcon from '../../../../assets/icons/clock.svg'
import phoneIcon from '../../../../assets/icons/phone.svg'
import pinIcon from '../../../../assets/icons/pin.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import { describeAverageWait } from '../../describeWait'
import type { WaitSummary } from '../../types'
import styles from './BakeryInfo.module.css'

interface BakeryInfoProps {
  address: string
  phoneNumber?: string | null
  waiting: WaitSummary | null
}

/** 주소, 전화, 평균 대기. 값이 없는 항목은 지어내지 않고 줄을 뺀다. */
function BakeryInfo({ address, phoneNumber, waiting }: BakeryInfoProps) {
  return (
    <ul className={styles.info}>
      <li className={styles.row}><span className={styles.icon}><Icon src={pinIcon} size={20} /></span><span>{address}</span></li>
      {phoneNumber && (
        <li className={styles.row}>
          <span className={styles.icon}><Icon src={phoneIcon} size={20} /></span>
          <a href={`tel:${phoneNumber}`} aria-label={`전화 ${phoneNumber}`}>{phoneNumber}</a>
        </li>
      )}
      {waiting && (
        <li className={styles.row}>
          <span className={styles.icon}><Icon src={clockIcon} size={20} /></span>
          <span><strong>{describeAverageWait(waiting)}</strong> <span className={styles.records}>기록 {waiting.recordCount}개</span></span>
        </li>
      )}
    </ul>
  )
}

export default BakeryInfo
