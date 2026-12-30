import type { MapLeg } from '../../shared/components/MapView/MapView'
import { useAsync } from '../../shared/hooks/useAsync'
import { getPath } from './api'
import type { Transport } from './types'

interface RouteStop {
  bakeryId: number
  /** 다음 빵집까지의 이동수단. 마지막 빵집의 값은 쓰지 않는다. */
  transportToNext: Transport | null
}

/** 빵집 사이의 실제 길을 구간마다 불러온다. 아직 받지 못한 구간은 비어 있고 지도가 직선으로 잇는다. */
export function useRoute(stops: RouteStop[]) {
  const legs = stops.slice(1).map((stop, index) => ({
    from: stops[index].bakeryId, to: stop.bakeryId, transport: stops[index].transportToNext ?? 'WALK' as const,
  }))
  const key = legs.map(({ from, to, transport }) => `${from}-${to}-${transport}`).join(',')

  const { data, loading } = useAsync((signal) => Promise.all(legs.map(async ({ from, to, transport }): Promise<MapLeg> => {
    // 한 구간을 찾지 못해도 나머지 길은 그린다.
    const path = await getPath(from, to, transport, signal).catch(() => [])
    return { path }
  })), key)

  const route: MapLeg[] = data ?? legs.map(() => ({ path: [] }))
  return { route, hasStraightLeg: !loading && route.some((leg) => leg.path.length === 0) }
}
