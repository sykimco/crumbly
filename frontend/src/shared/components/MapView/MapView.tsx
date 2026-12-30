import mapImage from '../../../assets/map/daejeon-sample.svg'
import { BREADS, type BreadName } from '../../lib/bread'
import BreadImage from '../BreadImage/BreadImage'
import { toMapPositions } from './toMapPositions'
import styles from './MapView.module.css'

export interface MapPoint {
  id: number
  name: string
  bread: BreadName
  latitude: number
  longitude: number
}

interface MapViewProps {
  label: string
  points: MapPoint[]
  /** 방문 순서대로 잇는 선. 다녀온 코스는 실선, 갈 코스는 점선이다. */
  route?: 'solid' | 'dashed'
  selectedId?: number
  onSelect?: (id: number) => void
}

/** 지도 API를 붙이기 전까지 쓰는 그림 지도. 붙일 때 이 컴포넌트 안쪽만 바꾼다. */
function MapView({ label, points, route, selectedId, onSelect }: MapViewProps) {
  const positions = toMapPositions(points)
  const line = positions.map(({ x, y }) => `${x},${y}`).join(' ')

  return (
    <figure className={styles.figure}>
      <div className={styles.map} role="group" aria-label={label}>
        <img className={styles.background} src={mapImage} alt="" />

        {route && points.length > 1 && (
          <svg className={styles.route} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline className={styles.routeEdge} points={line} />
            <polyline className={`${styles.routeLine} ${styles[route]}`} points={line} />
          </svg>
        )}

        {points.map((point, index) => {
          const position = { left: `${positions[index].x}%`, top: `${positions[index].y}%` }
          const face = (
            <span className={styles.face} style={{ backgroundColor: BREADS[point.bread].tile }}>
              <BreadImage bread={point.bread} size={39} />
            </span>
          )

          if (onSelect) {
            return (
              <button
                key={point.id}
                type="button"
                className={`${styles.pin} ${point.id === selectedId ? styles.selected : ''}`}
                style={position}
                aria-label={point.name}
                aria-pressed={point.id === selectedId}
                onClick={() => onSelect(point.id)}
              >
                {face}
              </button>
            )
          }

          return (
            <span key={point.id} className={styles.pin} style={position}>
              {face}
              {route && <span className={styles.order}>{index + 1}</span>}
              <span className="sr-only">{point.name}</span>
            </span>
          )
        })}
      </div>
      <figcaption className={styles.caption}>지도 연결 전이라 위치는 대략적으로 보여줘요.</figcaption>
    </figure>
  )
}

export default MapView
