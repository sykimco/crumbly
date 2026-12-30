import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { getBakeries } from '../../features/bakery/api'
import BakeryCard from '../../features/bakery/components/BakeryCard/BakeryCard'
import { filterBakeries } from '../../features/bakery/filterBakeries'
import { getBakeryTips } from '../../features/course/api'
import { toMapPoints } from '../../features/course/describe'
import Button from '../../shared/components/Button/Button'
import Chip from '../../shared/components/Chip/Chip'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import MapView from '../../shared/components/MapView/MapView'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SearchField from '../../shared/components/SearchField/SearchField'
import { useAsync } from '../../shared/hooks/useAsync'
import type { BreadName } from '../../shared/lib/bread'
import { DISTRICTS } from '../../shared/lib/district'
import BakeryPreview from './components/BakeryPreview/BakeryPreview'
import BreadFilter from './components/BreadFilter/BreadFilter'
import PickedBar from './components/PickedBar/PickedBar'
import styles from './BakeryListPage.module.css'

function BakeryListPage() {
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { data: bakeries, failed } = useAsync(getBakeries)
  const { data: tips } = useAsync(() => getBakeryTips())
  const [keyword, setKeyword] = useState('')
  const [bread, setBread] = useState<BreadName | null>(null)
  const [district, setDistrict] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [pickedIds, setPickedIds] = useState<number[]>([])

  if (!bakeries) return <PageStatus failed={failed} failedMessage="빵집 목록을 불러오지 못했어요." />

  const visible = filterBakeries(bakeries, { keyword, district, bread })
  const selected = visible.find((bakery) => bakery.bakeryId === selectedId) ?? visible[0]

  function togglePick(bakeryId: number) {
    setPickedIds((ids) => ids.includes(bakeryId) ? ids.filter((id) => id !== bakeryId) : [...ids, bakeryId])
  }

  function resetFilter() {
    setKeyword('')
    setBread(null)
    setDistrict(null)
  }

  function handleCreate() {
    if (requireLogin('코스를 만들려면 로그인이 필요해요.')) navigate(`/course/create?bakeries=${pickedIds.join(',')}`)
  }

  return (
    <div className="container">
      <div className={styles.heading}>
        <h1 className="page-title">어떤 빵이 먹고 싶어요?</h1>
        <div className={styles.search}>
          <SearchField
            label="빵집 이름, 빵, 동네로 찾기"
            placeholder="빵집, 빵, 동네 이름으로 찾기"
            value={keyword}
            onChange={setKeyword}
          />
        </div>
      </div>

      <BreadFilter selected={bread} onSelect={setBread} />

      <div className={styles.districts} role="group" aria-label="동네">
        <Chip selected={district === null} onClick={() => setDistrict(null)}>대전 전체</Chip>
        {DISTRICTS.map((name) => (
          <Chip key={name} selected={district === name} onClick={() => setDistrict(name)}>{name}</Chip>
        ))}
        <span className={styles.count} role="status">{visible.length}곳</span>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          message="이 조건에 맞는 빵집이 아직 없어요."
          action={<Button variant="secondary" onClick={resetFilter}>전체 빵집 보기</Button>}
        />
      ) : (
        <div className={styles.columns}>
          <div className={styles.list}>
            {visible.map((bakery) => (
              <BakeryCard
                key={bakery.bakeryId}
                bakery={bakery}
                picked={pickedIds.includes(bakery.bakeryId)}
                highlighted={bakery === selected}
                onTogglePick={() => togglePick(bakery.bakeryId)}
                onHighlight={() => setSelectedId(bakery.bakeryId)}
              />
            ))}
          </div>
          <div className={styles.side}>
            <MapView
              label="빵집 지도"
              points={toMapPoints(visible)}
              selectedId={selected.bakeryId}
              onSelect={setSelectedId}
            />
            <BakeryPreview
              name={selected.name}
              tip={tips?.find((tip) => tip.bakeryId === selected.bakeryId) ?? null}
            />
          </div>
        </div>
      )}

      {pickedIds.length > 0 && <PickedBar bakeryIds={pickedIds} onCreate={handleCreate} />}
    </div>
  )
}

export default BakeryListPage
