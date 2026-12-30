import { useState } from 'react'
import downIcon from '../../../../assets/icons/arrow-down.svg'
import upIcon from '../../../../assets/icons/arrow-up.svg'
import closeIcon from '../../../../assets/icons/close.svg'
import type { CourseBakery } from '../../../../features/course/types'
import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { breadOfBakery } from '../../../../shared/lib/bread'
import styles from './StopEditor.module.css'

interface StopEditorProps {
  bakeries: CourseBakery[]
  onMove: (from: number, to: number) => void
  onRemove: (bakeryId: number) => void
}

/** 끌어서 옮기거나, 같은 일을 하는 위아래 버튼으로 순서를 바꾼다. */
function StopEditor({ bakeries, onMove, onRemove }: StopEditorProps) {
  const [dragged, setDragged] = useState<number | null>(null)

  return (
    <section className={styles.section} aria-labelledby="stops-title">
      <h2 id="stops-title" className="sub-title">방문 순서 {bakeries.length}곳</h2>

      {bakeries.length === 0 && (
        <div className={styles.empty}>
          <BreadImage bread="croissant" size={91} />
          <p>아직 담은 빵집이 없어요.<br />위에서 검색해 첫 빵집을 추가해보세요.</p>
        </div>
      )}

      <ol className={styles.list}>
        {bakeries.map((bakery, index) => (
          <li
            key={bakery.bakeryId}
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
            <BreadTile bread={breadOfBakery(bakery.bakeryId)} size={72} breadSize={65} order={index + 1} />
            <div className={styles.text}>
              <strong className={styles.name}>{bakery.name}</strong>
              <span className={styles.meta}>{bakery.district}</span>
            </div>
            <div className={styles.actions}>
              <IconButton
                icon={upIcon}
                label={`${bakery.name} 위로`}
                disabled={index === 0}
                onClick={() => onMove(index, index - 1)}
              />
              <IconButton
                icon={downIcon}
                label={`${bakery.name} 아래로`}
                disabled={index === bakeries.length - 1}
                onClick={() => onMove(index, index + 1)}
              />
              <IconButton
                icon={closeIcon}
                tone="white"
                label={`${bakery.name} 빼기`}
                onClick={() => onRemove(bakery.bakeryId)}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default StopEditor
