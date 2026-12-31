import { useRef } from 'react'
import MapView from '../../shared/components/MapView/MapView'
import BagTray from './components/BagTray/BagTray'
import BakeryResults from './components/BakeryResults/BakeryResults'
import BakerySearchPanel from './components/BakerySearchPanel/BakerySearchPanel'
import { useBakeryBrowser } from './useBakeryBrowser'
import styles from './BakeryListPage.module.css'

/** 왼쪽 목록과 오른쪽 지도 */
function BakeryListPage() {
  const browser = useBakeryBrowser()
  const listRef = useRef<HTMLDivElement>(null)

  function handlePinSelect(bakeryId: number) {
    browser.selectOnMap(bakeryId)
    listRef.current?.scrollTo({ top: 0 })
  }

  return (
    <div className={styles.page}>
      <section className={styles.panel} aria-label="빵집 목록">
        <BakerySearchPanel browser={browser} />
        <div className={styles.list} ref={listRef}><BakeryResults browser={browser} /></div>
        <BagTray />
      </section>
      <div className={styles.map}>
        <MapView
          label="빵집 지도"
          points={browser.matched.map(({ bakeryId, topKind, ...bakery }) => ({ ...bakery, id: bakeryId, bread: topKind ?? undefined }))}
          regions={browser.regionCounts ? { counts: browser.regionCounts, onSelect: browser.setRegion } : undefined}
          selectedId={browser.selected?.bakeryId}
          onSelect={handlePinSelect}
          onBoundsChange={browser.setBounds}
          fitKey={browser.fitKey}
        />
      </div>
    </div>
  )
}

export default BakeryListPage
