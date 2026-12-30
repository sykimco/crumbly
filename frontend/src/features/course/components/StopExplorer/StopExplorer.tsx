import { useState, type ReactNode } from 'react'
import loaf from '../../../../assets/breads/loaf.svg'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import Icon from '../../../../shared/components/Icon/Icon'
import StepNumber from '../../../../shared/components/StepNumber/StepNumber'
import { describeMinutes, TRANSPORT_LABELS } from '../../describe'
import { TRANSPORT_ICONS } from '../../transportIcons'
import type { CourseStop } from '../../types'
import RouteMap from '../RouteMap/RouteMap'
import styles from './StopExplorer.module.css'

interface StopExplorerProps {
  title: string
  stops: CourseStop[]
  /** 고른 빵집의 이름 아래에 보여줄 내용 */
  renderDetail: (stop: CourseStop) => ReactNode
}

/** 지도와 순서 카드. 어느 쪽에서 빵집을 골라도 아래에 그 빵집의 내용을 보여준다. */
function StopExplorer({ title, stops, renderDetail }: StopExplorerProps) {
  const [index, setIndex] = useState(0)
  const current = stops[index]
  if (!current) return null

  const next = stops.at(index + 1)
  const { transportToNext, travelMinutesToNext } = current

  return (
    <div className={styles.explorer}>
      <RouteMap
        label={`${title} 지도`}
        stops={stops}
        selectedId={current.bakeryId}
        onSelect={(bakeryId) => setIndex(stops.findIndex((stop) => stop.bakeryId === bakeryId))}
      />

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
          {next && transportToNext && travelMinutesToNext !== null && (
            <p className={styles.next}>
              <Icon src={TRANSPORT_ICONS[transportToNext]} />
              다음 {next.name}까지 {TRANSPORT_LABELS[transportToNext]} {describeMinutes(travelMinutesToNext)}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

export default StopExplorer
