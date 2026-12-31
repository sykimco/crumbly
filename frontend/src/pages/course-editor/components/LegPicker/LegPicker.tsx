import { describeMinutes, TRANSPORT_OPTIONS } from '../../../../features/course/describe'
import { TRANSPORT_ICONS } from '../../../../features/course/transportIcons'
import type { Transport } from '../../../../features/course/types'
import Dropdown from '../../../../shared/components/Dropdown/Dropdown'
import styles from './LegPicker.module.css'

const OPTIONS = TRANSPORT_OPTIONS.map((option) => ({ ...option, icon: TRANSPORT_ICONS[option.value] }))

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
      <Dropdown
        label={`${from}에서 ${to}까지 이동수단`}
        options={OPTIONS}
        value={transport}
        onChange={onChange}
      />
      <span>{minutes === undefined ? '계산하고 있어요' : describeMinutes(minutes)}</span>
    </div>
  )
}

export default LegPicker
