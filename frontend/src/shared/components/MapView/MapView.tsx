import type { RefObject } from 'react'
import type { BreadKind } from '../../lib/bread'
import NaverMap from './NaverMap'
import { useNaverMaps } from './useNaverMaps'
import styles from './MapView.module.css'

export interface MapPoint {
  id: number
  name: string
  latitude: number
  longitude: number
  /** 주면 소금빵 대신 이 빵을 핀에 그린다. */
  bread?: BreadKind
}

/** 이웃한 두 점 사이의 길. 비어 있으면 직선 점선으로 잇는다. */
export interface MapLeg {
  path: Pick<MapPoint, 'latitude' | 'longitude'>[]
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
  /** 방문 순서대로 놓인 구간. 주면 핀에 번호를 적고, 점과 점 사이를 선으로 잇는다. */
  route?: MapLeg[]
  selectedId?: number
  onSelect?: (id: number) => void
  /** 주면 points 대신 시·도마다 몇 곳인지 보여주고, 누른 시·도를 알려준다. */
  regions?: { counts: Record<string, number>; onSelect: (region: string) => void }
  /** 이 점이 cover에 가려졌으면 보이는 자리로 지도를 옮긴다. cover는 지도 위에 떠 있는 카드다. */
  focus?: { id: number; cover: RefObject<HTMLElement | null> }
  /** 지도를 옮기거나 확대한 뒤, 지금 보이는 범위를 알려준다. */
  onBoundsChange?: (bounds: MapBounds) => void
  /** 값이 바뀌면 모든 점이 보이도록 지도를 다시 맞춘다. */
  fitKey?: number
}

/** 부모의 크기를 꽉 채운다. 높이는 지도를 놓는 자리에서 정한다. */
function MapView(props: MapViewProps) {
  const status = useNaverMaps()

  if (status === 'ready') return <NaverMap {...props} />

  return (
    <div className={`${styles.map} ${styles.message}`} role="status">
      {status === 'loading'
        ? '지도를 불러오고 있어요.'
        : '지도를 불러오지 못했어요. 다른 내용은 그대로 볼 수 있어요.'}
    </div>
  )
}

export default MapView
