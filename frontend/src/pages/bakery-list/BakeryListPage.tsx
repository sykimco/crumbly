import { useRef } from 'react'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import { useFavoriteBakeries } from '../../features/bakery/useFavoriteBakeries'
import MapView from '../../shared/components/MapView/MapView'
import BagTray from './components/BagTray/BagTray'
import BakeryPanel from './components/BakeryPanel/BakeryPanel'
import BakeryResults from './components/BakeryResults/BakeryResults'
import BakerySearchPanel from './components/BakerySearchPanel/BakerySearchPanel'
import { useBakeryBrowser } from './useBakeryBrowser'
import styles from './BakeryListPage.module.css'

/** 왼쪽 목록과 오른쪽 지도. 빵집을 누르면 지도 위에 가게 정보가 열린다. */
function BakeryListPage() {
  const browser = useBakeryBrowser()
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { isFavorite, toggleFavorite, saveFailed } = useFavoriteBakeries(profile !== null)
  const panelRef = useRef<HTMLElement>(null)
  const { opened } = browser

  function handleFavorite(bakeryId: number) {
    if (requireLogin('빵집을 찜하려면 로그인이 필요해요.')) void toggleFavorite(bakeryId)
  }

  return (
    <div className={styles.page}>
      <section className={styles.panel} aria-label="빵집 목록">
        <BakerySearchPanel browser={browser} />
        <div className={styles.list}>
          <BakeryResults browser={browser} isFavorite={isFavorite} favoriteFailed={saveFailed} onToggleFavorite={handleFavorite} />
        </div>
        <BagTray />
      </section>
      <div className={styles.map}>
        <MapView
          label="빵집 지도"
          points={browser.matched.map(({ bakeryId, topKind, ...bakery }) => ({ ...bakery, id: bakeryId, bread: topKind ?? undefined }))}
          regions={browser.regionCounts ? { counts: browser.regionCounts, onSelect: browser.setRegion } : undefined}
          selectedId={browser.selected?.bakeryId}
          onSelect={browser.open}
          focus={opened ? { id: opened.bakeryId, cover: panelRef } : undefined}
          onBoundsChange={browser.setBounds}
          fitKey={browser.fitKey}
        />
        {opened && (
          <BakeryPanel
            key={opened.bakeryId}
            ref={panelRef}
            bakery={opened}
            favorite={isFavorite(opened.bakeryId)}
            favoriteFailed={saveFailed}
            onToggleFavorite={() => handleFavorite(opened.bakeryId)}
            onClose={browser.close}
          />
        )}
      </div>
    </div>
  )
}

export default BakeryListPage
