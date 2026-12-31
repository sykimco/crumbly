import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { useSession } from '../../../../features/auth/session'
import BakeryRow from '../../../../features/bakery/components/BakeryRow/BakeryRow'
import { useFavoriteBakeries } from '../../../../features/bakery/useFavoriteBakeries'
import Button from '../../../../shared/components/Button/Button'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import type { BakeryBrowser } from '../../useBakeryBrowser'
import styles from './BakeryResults.module.css'

function BakeryResults({ browser }: { browser: BakeryBrowser }) {
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { isFavorite, toggleFavorite, saveFailed } = useFavoriteBakeries(profile !== null)
  const { matched, visible, selected, loading, failed, regionCounts } = browser

  function handleFavorite(bakeryId: number) {
    if (requireLogin('빵집을 찜하려면 로그인이 필요해요.')) void toggleFavorite(bakeryId)
  }

  if (loading) return <PageStatus failed={failed} failedMessage="빵집을 불러오지 못했어요." />
  if (regionCounts && visible.length === 0) {
    return <EmptyState look="plain" message="지도에서 지역을 누르면 그곳의 빵집이 나와요" />
  }

  return (
    <>
      {saveFailed && <p className={`error-text ${styles.error}`} role="alert">찜을 저장하지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}

      {visible.map((bakery) => (
        <BakeryRow
          key={bakery.bakeryId}
          bakery={bakery}
          favorite={isFavorite(bakery.bakeryId)}
          onToggleFavorite={() => handleFavorite(bakery.bakeryId)}
          highlighted={bakery === selected}
          onHighlight={() => browser.highlight(bakery.bakeryId)}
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
