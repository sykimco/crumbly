import { useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { getBakeries, getRegionCounts, NATIONWIDE_LIMIT } from '../../features/bakery/api'
import type { BakerySummary } from '../../features/bakery/types'
import type { BreadKind } from '../../shared/lib/bread'
import { useAsync } from '../../shared/hooks/useAsync'
import { useDebounced } from '../../shared/hooks/useDebounced'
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
export function useBakeryBrowser() {
  // 고른 조건을 주소에 두어, 링크를 보내면 같은 지도가 열린다.
  const [params, setParams] = useSearchParams()
  const region = params.get('region') ?? ''
  const district = params.get('district') ?? ''
  const kind = (params.get('kind') ?? '') as BreadKind | ''
  const noWait = params.has('noWait')
  const { key } = useLocation()
  const searched = params.get('keyword')
  const [keyword, setKeyword] = useState(searched ?? '')
  // 이 화면에 있는 동안 헤더에서 다시 찾아도 검색어를 새로 맞춘다.
  const [handledKey, setHandledKey] = useState(key)
  if (key !== handledKey) {
    setHandledKey(key)
    if (searched !== null) setKeyword(searched)
  }

  const [fitKey, setFitKey] = useState(0)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  /** 지도에서 누른 빵집. 목록 맨 앞에 보여준다. */
  const [pinnedId, setPinnedId] = useState<number | null>(null)

  /** 빈 값은 주소에서 뺀다. */
  function change(values: Record<string, string>) {
    const next = new URLSearchParams(params)
    for (const [name, value] of Object.entries(values)) {
      if (value) next.set(name, value)
      else next.delete(name)
    }
    setParams(next, { replace: true })
  }

  const filterKey = `${region}/${district}/${kind}/${noWait}/${keyword}`
  const [mapState, setMapState] = useState<MapState | null>(null)
  // 조건이 바뀌면, 지도가 새 결과에 맞춰 움직일 때까지는 범위로 거르지 않는다.
  const { bounds, limit } = mapState?.filterKey === filterKey ? mapState : { bounds: null, limit: PAGE_SIZE }

  // 지역을 고르면 그 지역을 모두 받아 두고 이름은 화면에서 거른다. 전국은 너무 많아서 이름도 서버에 묻는다.
  const nationwideKeyword = useDebounced(region ? '' : keyword.trim())
  const { data, failed } = useAsync(
    (signal) => getBakeries({ region, keyword: nationwideKeyword, kind, noWait }, signal),
    `${region}/${nationwideKeyword}/${kind}/${noWait}`,
  )
  const { data: regionCounts } = useAsync(getRegionCounts)
  /** 아무 조건도 없으면 지도에 시·도마다 몇 곳인지만 보여준다. */
  const showRegions = !region && !nationwideKeyword && !kind && !noWait

  const bakeries = data ?? []
  const matched = region ? bakeries.filter((bakery) => matches(bakery, keyword, district)) : bakeries
  const inView = matched
    .filter((bakery) => showRegions || bounds === null || isInside(bakery, bounds))
    .toSorted((a, b) => Number(b.bakeryId === pinnedId) - Number(a.bakeryId === pinnedId))
  const visible = inView.slice(0, limit)

  function describeCount() {
    if (!data) return '찾는 중'
    if (showRegions) return `전국 ${Object.values(regionCounts ?? {}).reduce((sum, count) => sum + count, 0).toLocaleString()}곳`
    if (inView.length < matched.length) return `지도 안에 ${inView.length.toLocaleString()}곳`
    if (!region && matched.length === NATIONWIDE_LIMIT) return `${NATIONWIDE_LIMIT}곳까지 보여줘요`
    return `빵집 ${matched.length.toLocaleString()}곳`
  }

  return {
    keyword,
    region,
    district,
    /** 고른 시·도 안의 시·군·구 */
    districts: region ? [...new Set(bakeries.map((bakery) => bakery.district))].filter(Boolean).toSorted() : [],
    kind,
    noWait,
    loading: data === null,
    failed,
    regionCounts: showRegions ? regionCounts ?? {} : null,
    matched,
    visible,
    selected: visible.find((bakery) => bakery.bakeryId === selectedId) ?? visible[0],
    fitKey,
    countText: describeCount(),
    hasMore: visible.length < inView.length,
    setKeyword,
    setRegion: (next: string) => change({ region: next, district: '' }),
    setDistrict: (next: string) => change({ district: next }),
    setKind: (next: string) => change({ kind: next }),
    setNoWait: (next: boolean) => change({ noWait: next ? '1' : '' }),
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

function matches(bakery: BakerySummary, keyword: string, district: string) {
  return (!district || bakery.district === district)
    && bakery.name.toLowerCase().includes(keyword.trim().toLowerCase())
}

function isInside({ latitude, longitude }: BakerySummary, { south, west, north, east }: MapBounds) {
  return latitude >= south && latitude <= north && longitude >= west && longitude <= east
}
