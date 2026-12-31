import { useState } from 'react'
import downIcon from '../../../../assets/icons/arrow-down.svg'
import upIcon from '../../../../assets/icons/arrow-up.svg'
import closeIcon from '../../../../assets/icons/close.svg'
import type { Transport } from '../../../../features/course/types'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import StepNumber from '../../../../shared/components/StepNumber/StepNumber'
import { formatPlace } from '../../../../shared/lib/region'
import type { DraftStop } from '../../useCourseDraft'
import LegPicker from '../LegPicker/LegPicker'
import styles from './StopEditor.module.css'

interface StopEditorProps {
  stops: DraftStop[]
  /** 대표 이동수단 */
  transport: Transport
  /** 구간 순서의 예상 이동시간(분). 계산하는 중이면 비어 있다. */
  travelMinutes: number[]
  onMove: (from: number, to: number) => void
  onRemove: (bakeryId: number) => void
  onLegChange: (bakeryId: number, transport: Transport) => void
}

/** 끌어서 옮기거나, 같은 일을 하는 위아래 버튼으로 순서를 바꾼다. */
function StopEditor({ stops, transport, travelMinutes, onMove, onRemove, onLegChange }: StopEditorProps) {
  const [dragged, setDragged] = useState<number | null>(null)

  if (stops.length === 0) {
    return <p className={styles.empty}>아직 담은 빵집이 없어요. 위에서 검색해 첫 빵집을 추가해보세요.</p>
  }

  return (
    <ol className={styles.list} aria-label="방문 순서">
      {stops.map(({ bakeryId, name, region, district, transportToNext }, index) => {
        const next = stops.at(index + 1)
        return (
          <li
            key={bakeryId}
            className={dragged === index ? styles.dragged : ''}
            draggable
            onDragStart={() => setDragged(index)}
            onDragEnd={() => setDragged(null)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              if (dragged !== null) onMove(dragged, index)
              setDragged(null)
            }}
          >
            <div className={styles.stop}>
              <StepNumber value={index + 1} />
              <div className={styles.text}>
                <strong className={styles.name}>{name}</strong>
                <span className={styles.district}>{formatPlace({ region, district })}</span>
              </div>
              <div className={styles.actions}>
                <IconButton icon={upIcon} label={`${name} 위로`} disabled={index === 0} onClick={() => onMove(index, index - 1)} />
                <IconButton icon={downIcon} label={`${name} 아래로`} disabled={!next} onClick={() => onMove(index, index + 1)} />
                <IconButton icon={closeIcon} iconSize={20} label={`${name} 빼기`} onClick={() => onRemove(bakeryId)} />
              </div>
            </div>
            {next && (
              <LegPicker
                from={name}
                to={next.name}
                transport={transportToNext ?? transport}
                minutes={travelMinutes[index]}
                onChange={(value) => onLegChange(bakeryId, value)}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

export default StopEditor
