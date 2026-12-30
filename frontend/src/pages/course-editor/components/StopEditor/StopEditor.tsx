import { useState } from 'react'
import downIcon from '../../../../assets/icons/arrow-down.svg'
import upIcon from '../../../../assets/icons/arrow-up.svg'
import closeIcon from '../../../../assets/icons/close.svg'
import type { CourseBakery } from '../../../../features/course/types'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import StepNumber from '../../../../shared/components/StepNumber/StepNumber'
import styles from './StopEditor.module.css'

interface StopEditorProps {
  stops: CourseBakery[]
  onMove: (from: number, to: number) => void
  onRemove: (bakeryId: number) => void
}

/** 끌어서 옮기거나, 같은 일을 하는 위아래 버튼으로 순서를 바꾼다. */
function StopEditor({ stops, onMove, onRemove }: StopEditorProps) {
  const [dragged, setDragged] = useState<number | null>(null)

  if (stops.length === 0) {
    return <p className={styles.empty}>아직 담은 빵집이 없어요. 위에서 검색해 첫 빵집을 추가해보세요.</p>
  }

  return (
    <ol className={styles.list} aria-label="방문 순서">
      {stops.map(({ bakeryId, name, district }, index) => (
        <li
          key={bakeryId}
          className={`${styles.stop} ${dragged === index ? styles.dragged : ''}`}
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
          <StepNumber value={index + 1} />
          <div className={styles.text}>
            <strong className={styles.name}>{name}</strong>
            <span className={styles.district}>{district}</span>
          </div>
          <div className={styles.actions}>
            <IconButton icon={upIcon} label={`${name} 위로`} disabled={index === 0} onClick={() => onMove(index, index - 1)} />
            <IconButton icon={downIcon} label={`${name} 아래로`} disabled={index === stops.length - 1} onClick={() => onMove(index, index + 1)} />
            <IconButton icon={closeIcon} iconSize={20} label={`${name} 빼기`} onClick={() => onRemove(bakeryId)} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export default StopEditor
