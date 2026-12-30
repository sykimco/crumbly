import { useState, type ReactNode } from 'react'
import loaf from '../../../../assets/breads/loaf.svg'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import MapView from '../../../../shared/components/MapView/MapView'
import StepNumber from '../../../../shared/components/StepNumber/StepNumber'
import { toMapPoints } from '../../describe'
import type { CourseStop } from '../../types'
import styles from './StopExplorer.module.css'

interface StopExplorerProps {
  title: string
  stops: CourseStop[]
  /** 다녀온 코스는 실선, 갈 코스는 점선으로 잇는다. */
  route: 'solid' | 'dashed'
  /** 고른 빵집의 이름 아래에 보여줄 내용 */
  renderDetail: (stop: CourseStop) => ReactNode
}

/** 지도와 순서 카드. 어느 쪽에서 빵집을 골라도 아래에 그 빵집의 내용을 보여준다. */
function StopExplorer({ title, stops, route, renderDetail }: StopExplorerProps) {
  const [index, setIndex] = useState(0)
  const current = stops[index]
  if (!current) return null

  return (
    <>
      <div className={styles.map}>
        <MapView
          label={`${title} 지도`}
          points={toMapPoints(stops)}
          route={route}
          selectedId={current.bakeryId}
          onSelect={(bakeryId) => setIndex(stops.findIndex((stop) => stop.bakeryId === bakeryId))}
        />
      </div>

      <section className={styles.panel} aria-label="방문 순서">
        <ol className={styles.steps}>
          {stops.map((stop, order) => (
            <li key={stop.bakeryId}>
              <button
                type="button"
                className={styles.step}
                aria-pressed={order === index}
                onClick={() => setIndex(order)}
              >
                <span className={styles.number}>{order + 1}</span>
                <span className={styles.card}>
                  <img src={loaf} width={91} height={91} alt="" />
                  <strong>{stop.name}</strong>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.detail}>
          <h2 className={styles.name}><StepNumber value={index + 1} />{current.name}</h2>
          {renderDetail(current)}
          <ButtonLink variant="soft" className={styles.link} to={`/bakery-detail/${current.bakeryId}`}>빵집 정보 보기</ButtonLink>
        </div>
      </section>
    </>
  )
}

export default StopExplorer
