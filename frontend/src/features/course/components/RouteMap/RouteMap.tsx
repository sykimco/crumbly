import MapView from '../../../../shared/components/MapView/MapView'
import { toMapPoints } from '../../describe'
import type { CourseBakery, Transport } from '../../types'
import { useRoute } from '../../useRoute'
import styles from './RouteMap.module.css'

interface RouteMapProps {
  label: string
  /** 방문 순서. transportToNext에 맞는 길을 그린다. */
  stops: (CourseBakery & { transportToNext: Transport | null })[]
  selectedId?: number
  onSelect?: (bakeryId: number) => void
  /** 카드 맨 위에 붙일 때. 높이를 줄이고 모서리는 카드에 맡긴다. */
  compact?: boolean
}

/** 빵집을 실제 길로 이은 지도 */
function RouteMap({ label, stops, selectedId, onSelect, compact = false }: RouteMapProps) {
  const { route, hasStraightLeg } = useRoute(stops)
  return (
    <div className={compact ? styles.compact : undefined}>
      <div className={styles.map}>
        <MapView label={label} points={toMapPoints(stops)} route={route} selectedId={selectedId} onSelect={onSelect} />
      </div>
      {hasStraightLeg && <p className={styles.note}>점선은 직선으로 이은 구간이라 실제 길과 달라요.</p>}
    </div>
  )
}

export default RouteMap
