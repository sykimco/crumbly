import type { CourseStop } from '../../../../features/course/types'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import Button from '../../../../shared/components/Button/Button'
import TextField from '../../../../shared/components/TextField/TextField'
import { breadOfBakery } from '../../../../shared/lib/bread'
import styles from './StopRecordCard.module.css'

interface StopRecordCardProps {
  stop: CourseStop
  onChange: (change: Partial<CourseStop>) => void
  onSkip: () => void
}

/** 세 칸 모두 선택 입력이다. 비워 두면 0이 아니라 "적지 않음"으로 남긴다. */
function StopRecordCard({ stop, onChange, onSkip }: StopRecordCardProps) {
  return (
    <li className={styles.card}>
      <BreadTile bread={breadOfBakery(stop.bakeryId)} size={92} breadSize={78} />
      <div className={styles.content}>
        <div className={styles.heading}>
          <h2 className={styles.name}>{stop.name}</h2>
          <Button variant="text" aria-label={`${stop.name} 안 갔어요`} onClick={onSkip}>안 갔어요</Button>
        </div>
        <div className={styles.fields}>
          <TextField
            label="도착한 시각"
            type="time"
            value={stop.arrivedAt ?? ''}
            onChange={(event) => onChange({ arrivedAt: event.target.value || null })}
          />
          <TextField
            label="기다린 시간(분)"
            type="number"
            min={0}
            max={600}
            value={stop.waitMinutes ?? ''}
            onChange={(event) => onChange({ waitMinutes: toMinutes(event.target.value) })}
          />
        </div>
        <TextField
          label="다음 사람에게 한 줄"
          placeholder="11시쯤 소금빵은 이미 품절이었어요"
          maxLength={300}
          value={stop.tip}
          onChange={(event) => onChange({ tip: event.target.value })}
        />
      </div>
    </li>
  )
}

function toMinutes(value: string) {
  return value === '' ? null : Math.max(0, Math.trunc(Number(value)))
}

export default StopRecordCard
