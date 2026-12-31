import TextField from '../TextField/TextField'

/** 서버가 받는 가장 긴 시간 */
const MAX_MINUTES = 600

interface WaitFieldProps {
  /** 적지 않았으면 null. 0은 바로 들어갔다는 뜻이다. */
  value: number | null
  onChange: (minutes: number | null) => void
}

/** 빵집에서 기다린 시간을 적는 칸 */
function WaitField({ value, onChange }: WaitFieldProps) {
  return (
    <TextField
      label="기다린 시간(분)"
      note="선택"
      type="number"
      min={0}
      max={MAX_MINUTES}
      value={value ?? ''}
      onChange={(event) => onChange(toMinutes(event.target.value))}
    />
  )
}

function toMinutes(value: string) {
  return value === '' ? null : Math.min(MAX_MINUTES, Math.max(0, Math.trunc(Number(value))))
}

export default WaitField
