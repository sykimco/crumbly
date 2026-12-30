import NaverMap from './NaverMap'
import { useNaverMaps } from './useNaverMaps'
import styles from './MapView.module.css'

export interface MapPoint {
  id: number
  name: string
  latitude: number
  longitude: number
}

export interface MapBounds {
  south: number
  west: number
  north: number
  east: number
}

export interface MapViewProps {
  label: string
  points: MapPoint[]
  /** 방문 순서대로 잇는 선. 다녀온 코스는 실선, 갈 코스는 점선이다. */
  route?: 'solid' | 'dashed'
  selectedId?: number
  onSelect?: (id: number) => void
  /** 지도를 옮기거나 확대한 뒤, 지금 보이는 범위를 알려준다. */
  onBoundsChange?: (bounds: MapBounds) => void
  /** 값이 바뀌면 모든 점이 보이도록 지도를 다시 맞춘다. */
  fitKey?: number
  /** 정해진 비율 대신 부모 크기를 꽉 채운다. */
  fill?: boolean
}

function MapView(props: MapViewProps) {
  const status = useNaverMaps()

  if (status === 'ready') return <NaverMap {...props} />

  return (
    <div className={`${styles.map} ${props.fill ? styles.fill : ''} ${styles.message}`} role="status">
      {status === 'loading'
        ? '지도를 불러오고 있어요.'
        : '지도를 불러오지 못했어요. 다른 내용은 그대로 볼 수 있어요.'}
    </div>
  )
}

export default MapView
