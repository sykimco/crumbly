import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import checkIcon from '../../assets/icons/check.svg'
import plusIcon from '../../assets/icons/plus.svg'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import { getBakeries } from '../../features/bakery/api'
import BakeryRow from '../../features/bakery/components/BakeryRow/BakeryRow'
import { filterBakeries } from '../../features/bakery/filterBakeries'
import type { BakerySummary } from '../../features/bakery/types'
import { useFavoriteBakeries } from '../../features/bakery/useFavoriteBakeries'
import { getBakeryTips } from '../../features/course/api'
import { toMapPoints } from '../../features/course/describe'
import Button from '../../shared/components/Button/Button'
import Chip from '../../shared/components/Chip/Chip'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import IconButton from '../../shared/components/IconButton/IconButton'
import MapView, { type MapBounds } from '../../shared/components/MapView/MapView'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SearchField from '../../shared/components/SearchField/SearchField'
import { useAsync } from '../../shared/hooks/useAsync'
import { DISTRICTS } from '../../shared/lib/district'
import PickedBar from './components/PickedBar/PickedBar'
import styles from './BakeryListPage.module.css'

/** 목록에 한 번에 보여줄 빵집 수. 지도에는 모두 표시한다. */
const PAGE_SIZE = 24

function BakeryListPage() {
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { isFavorite, toggleFavorite, saveFailed } = useFavoriteBakeries(profile !== null)
  const { data: bakeries, failed } = useAsync(getBakeries)
  const { data: tips } = useAsync(() => getBakeryTips())
  const [keyword, setKeyword] = useState('')
  const [district, setDistrict] = useState<string | null>(null)
  const [limit, setLimit] = useState(PAGE_SIZE)
  /** 지금 지도에 보이는 범위. 지도가 없거나 아직 맞추는 중이면 null */
  const [bounds, setBounds] = useState<MapBounds | null>(null)
  const [fitKey, setFitKey] = useState(0)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  /** 지도에서 누른 빵집. 목록 맨 앞에 보여준다. */
  const [pinnedId, setPinnedId] = useState<number | null>(null)
  const [pickedIds, setPickedIds] = useState<number[]>([])
  const listRef = useRef<HTMLDivElement>(null)

  if (!bakeries) return <PageStatus failed={failed} failedMessage="빵집 목록을 불러오지 못했어요." />

  const matched = filterBakeries(bakeries, { keyword, district })
  const inView = matched
    .filter((bakery) => bounds === null || isInside(bakery, bounds))
    .sort((a, b) => Number(b.bakeryId === pinnedId) - Number(a.bakeryId === pinnedId))
  const visible = inView.slice(0, limit)
  const selected: BakerySummary | undefined = visible.find((bakery) => bakery.bakeryId === selectedId) ?? visible[0]

  function togglePick(bakeryId: number) {
    setPickedIds((ids) => ids.includes(bakeryId) ? ids.filter((id) => id !== bakeryId) : [...ids, bakeryId])
  }

  /** 조건을 바꾸면 목록을 처음부터 다시 보여준다. */
  function changeFilter(change: () => void) {
    change()
    setLimit(PAGE_SIZE)
    // 지도가 새 결과에 맞춰 움직일 때까지는 범위로 거르지 않는다.
    setBounds(null)
  }

  function handleBoundsChange(next: MapBounds) {
    setBounds(next)
    setLimit(PAGE_SIZE)
  }

  function handlePinSelect(bakeryId: number) {
    setSelectedId(bakeryId)
    setPinnedId(bakeryId)
    listRef.current?.scrollTo({ top: 0 })
  }

  function handleFavorite(bakeryId: number) {
    if (requireLogin('빵집을 찜하려면 로그인이 필요해요.')) void toggleFavorite(bakeryId)
  }

  function resetFilter() {
    changeFilter(() => {
      setKeyword('')
      setDistrict(null)
    })
  }

  function handleCreate() {
    if (requireLogin('코스를 만들려면 로그인이 필요해요.')) navigate(`/course/create?bakeries=${pickedIds.join(',')}`)
  }

  return (
    <div className={styles.page}>
      <section className={styles.panel} aria-label="빵집 목록">
        <div className={styles.search}>
          <h1 className={styles.title}>빵집 찾기</h1>
          <SearchField
            label="빵집 이름, 빵, 동네로 찾기"
            placeholder="빵집, 빵, 동네 이름으로 찾기"
            value={keyword}
            onChange={(value) => changeFilter(() => setKeyword(value))}
          />
          <div className={styles.districts} role="group" aria-label="동네">
            <Chip selected={district === null} onClick={() => changeFilter(() => setDistrict(null))}>대전 전체</Chip>
            {DISTRICTS.map((name) => (
              <Chip key={name} selected={district === name} onClick={() => changeFilter(() => setDistrict(name))}>{name}</Chip>
            ))}
          </div>
        </div>

        <div className={styles.list} ref={listRef}>
          <p className={styles.count} role="status">
            {bounds && inView.length < matched.length ? `지도 안에 ${inView.length}곳` : `${matched.length}곳`}
          </p>
          {saveFailed && <p className={styles.error} role="alert">찜을 저장하지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}

          {visible.map((bakery) => {
            const picked = pickedIds.includes(bakery.bakeryId)
            return (
              <BakeryRow
                key={bakery.bakeryId}
                bakery={bakery}
                favorite={isFavorite(bakery.bakeryId)}
                onToggleFavorite={() => handleFavorite(bakery.bakeryId)}
                highlighted={bakery === selected}
                onHighlight={() => setSelectedId(bakery.bakeryId)}
                tip={tips?.find((tip) => tip.bakeryId === bakery.bakeryId)?.text}
                action={(
                  <IconButton
                    icon={picked ? checkIcon : plusIcon}
                    tone={picked ? 'route' : 'soft'}
                    label={`${bakery.name} 담기`}
                    aria-pressed={picked}
                    onClick={() => togglePick(bakery.bakeryId)}
                  />
                )}
              />
            )
          })}

          {matched.length === 0 && (
            <EmptyState
              message="이 조건에 맞는 빵집이 아직 없어요."
              action={<Button variant="secondary" onClick={resetFilter}>전체 빵집 보기</Button>}
            />
          )}
          {matched.length > 0 && visible.length === 0 && (
            <EmptyState
              message="지금 보는 지역에는 빵집이 없어요."
              action={<Button variant="secondary" onClick={() => setFitKey(fitKey + 1)}>전체 지역 보기</Button>}
            />
          )}
          {visible.length < inView.length && (
            <Button variant="secondary" className={styles.more} onClick={() => setLimit(limit + PAGE_SIZE)}>
              빵집 더 보기
            </Button>
          )}
        </div>

        {pickedIds.length > 0 && <PickedBar count={pickedIds.length} onCreate={handleCreate} />}
      </section>

      <div className={styles.map}>
        <MapView
          fill
          label="빵집 지도"
          points={toMapPoints(matched)}
          selectedId={selected?.bakeryId}
          onSelect={handlePinSelect}
          onBoundsChange={handleBoundsChange}
          fitKey={fitKey}
        />
      </div>
    </div>
  )
}

function isInside({ latitude, longitude }: BakerySummary, { south, west, north, east }: MapBounds) {
  return latitude >= south && latitude <= north && longitude >= west && longitude <= east
}

export default BakeryListPage
