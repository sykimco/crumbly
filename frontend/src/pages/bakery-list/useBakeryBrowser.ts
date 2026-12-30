import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { filterBakeries } from '../../features/bakery/filterBakeries'
import type { BakerySummary } from '../../features/bakery/types'
import type { MapBounds } from '../../shared/components/MapView/MapView'

/** 목록에 한 번에 보여줄 빵집 수. 지도에는 모두 표시한다. */
const PAGE_SIZE = 24

/** 지도를 움직여 정해지는 값. 어떤 조건에서 정해졌는지(filterKey)를 함께 둔다. */
interface MapState {
  filterKey: string
  bounds: MapBounds | null
  limit: number
}

/** 검색 조건, 지도 범위, 고른 빵집을 이어서 목록에 보여줄 빵집을 정한다. 화면 모양은 모른다. */
export function useBakeryBrowser(bakeries: BakerySummary[]) {
  // 동네는 주소에 둔다. 위쪽 메뉴의 "동네로 바로 찾기"가 이 주소로 들어온다.
  const [params, setParams] = useSearchParams()
  const district = params.get('district') ?? ''
  const [keyword, setKeyword] = useState('')
  const [fitKey, setFitKey] = useState(0)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  /** 지도에서 누른 빵집. 목록 맨 앞에 보여준다. */
  const [pinnedId, setPinnedId] = useState<number | null>(null)

  const filterKey = `${district}/${keyword}`
  const [mapState, setMapState] = useState<MapState | null>(null)
  // 조건이 바뀌면, 지도가 새 결과에 맞춰 움직일 때까지는 범위로 거르지 않는다.
  const { bounds, limit } = mapState?.filterKey === filterKey ? mapState : { bounds: null, limit: PAGE_SIZE }

  const matched = filterBakeries(bakeries, { keyword, district })
  const inView = matched
    .filter((bakery) => bounds === null || isInside(bakery, bounds))
    .toSorted((a, b) => Number(b.bakeryId === pinnedId) - Number(a.bakeryId === pinnedId))
  const visible = inView.slice(0, limit)

  return {
    keyword,
    district,
    matched,
    visible,
    selected: visible.find((bakery) => bakery.bakeryId === selectedId) ?? visible[0],
    fitKey,
    countText: inView.length < matched.length ? `지도 안에 ${inView.length}곳` : `빵집 ${matched.length}곳`,
    hasMore: visible.length < inView.length,
    setKeyword,
    setDistrict: (next: string) => setParams(next ? { district: next } : {}, { replace: true }),
    setBounds: (next: MapBounds) => setMapState({ filterKey, bounds: next, limit: PAGE_SIZE }),
    showMore: () => setMapState({ filterKey, bounds, limit: limit + PAGE_SIZE }),
    showAllArea: () => setFitKey((current) => current + 1),
    resetFilter: () => {
      setKeyword('')
      setParams({}, { replace: true })
    },
    highlight: setSelectedId,
    selectOnMap: (bakeryId: number) => {
      setSelectedId(bakeryId)
      setPinnedId(bakeryId)
    },
  }
}

export type BakeryBrowser = ReturnType<typeof useBakeryBrowser>

function isInside({ latitude, longitude }: BakerySummary, { south, west, north, east }: MapBounds) {
  return latitude >= south && latitude <= north && longitude >= west && longitude <= east
}
