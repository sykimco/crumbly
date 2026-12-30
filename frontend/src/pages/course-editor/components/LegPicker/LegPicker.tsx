import { describeMinutes, TRANSPORT_OPTIONS } from '../../../../features/course/describe'
import { TRANSPORT_ICONS } from '../../../../features/course/transportIcons'
import type { Transport } from '../../../../features/course/types'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './LegPicker.module.css'

interface LegPickerProps {
  from: string
  to: string
  transport: Transport
  /** 예상 이동시간(분). 계산하는 중이면 undefined */
  minutes: number | undefined
  onChange: (transport: Transport) => void
}

/** 두 빵집 사이의 이동수단을 고르고 예상 시간을 본다. */
function LegPicker({ from, to, transport, minutes, onChange }: LegPickerProps) {
  return (
    <div className={styles.leg}>
      <Icon src={TRANSPORT_ICONS[transport]} />
      <select
        className={styles.select}
        aria-label={`${from}에서 ${to}까지 이동수단`}
        value={transport}
        onChange={(event) => onChange(event.target.value as Transport)}
      >
        {TRANSPORT_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </select>
      <span>{minutes === undefined ? '계산하고 있어요' : describeMinutes(minutes)}</span>
    </div>
  )
}

export default LegPicker
