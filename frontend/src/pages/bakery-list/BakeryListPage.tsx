import { useRef } from 'react'
import { getBakeries } from '../../features/bakery/api'
import type { BakerySummary } from '../../features/bakery/types'
import { toMapPoints } from '../../features/course/describe'
import MapView from '../../shared/components/MapView/MapView'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import BakeryResults from './components/BakeryResults/BakeryResults'
import BakerySearchPanel from './components/BakerySearchPanel/BakerySearchPanel'
import { useBakeryBrowser } from './useBakeryBrowser'
import styles from './BakeryListPage.module.css'

function BakeryListPage() {
  const { data: bakeries, failed } = useAsync(getBakeries)
  if (!bakeries) return <PageStatus failed={failed} failedMessage="빵집 목록을 불러오지 못했어요." />
  return <BakeryMap bakeries={bakeries} />
}

/** 왼쪽 목록과 오른쪽 지도 */
function BakeryMap({ bakeries }: { bakeries: BakerySummary[] }) {
  const browser = useBakeryBrowser(bakeries)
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
      </section>
      <div className={styles.map}>
        <MapView
          label="빵집 지도"
          points={toMapPoints(browser.matched)}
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
