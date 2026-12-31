import BakeryRow from '../../../../features/bakery/components/BakeryRow/BakeryRow'
import Button from '../../../../shared/components/Button/Button'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import type { BakeryBrowser } from '../../useBakeryBrowser'
import styles from './BakeryResults.module.css'

interface BakeryResultsProps {
  browser: BakeryBrowser
  isFavorite: (bakeryId: number) => boolean
  favoriteFailed: boolean
  onToggleFavorite: (bakeryId: number) => void
}

function BakeryResults({ browser, isFavorite, favoriteFailed, onToggleFavorite }: BakeryResultsProps) {
  const { matched, visible, selected, loading, failed, regionCounts } = browser

  if (loading) return <PageStatus failed={failed} failedMessage="빵집을 불러오지 못했어요." />
  if (regionCounts && visible.length === 0) {
    return <EmptyState look="plain" message="지도에서 지역을 누르면 그곳의 빵집이 나와요" />
  }

  return (
    <>
      {favoriteFailed && <p className={`error-text ${styles.error}`} role="alert">찜을 저장하지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}

      {visible.map((bakery) => (
        <BakeryRow
          key={bakery.bakeryId}
          bakery={bakery}
          favorite={isFavorite(bakery.bakeryId)}
          onToggleFavorite={() => onToggleFavorite(bakery.bakeryId)}
          highlighted={bakery === selected}
          onHighlight={() => browser.highlight(bakery.bakeryId)}
          onOpen={() => browser.open(bakery.bakeryId)}
        />
      ))}

      {browser.hasMore && (
        <div className={styles.more}><Button variant="secondary" onClick={browser.showMore}>빵집 더 보기</Button></div>
      )}

      {matched.length === 0 && (
        <EmptyState
          message="이 조건에 맞는 빵집이 아직 없어요."
          action={<Button variant="secondary" onClick={browser.resetFilter}>전체 빵집 보기</Button>}
        />
      )}
      {matched.length > 0 && visible.length === 0 && (
        <EmptyState
          message="지금 보는 지역에는 빵집이 없어요."
          action={<Button variant="secondary" onClick={browser.showAllArea}>전체 지역 보기</Button>}
        />
      )}
    </>
  )
}

export default BakeryResults
