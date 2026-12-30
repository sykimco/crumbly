import ChipGroup from '../../../../shared/components/ChipGroup/ChipGroup'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import { DISTRICT_OPTIONS } from '../../../../shared/lib/district'
import type { BakeryBrowser } from '../../useBakeryBrowser'
import styles from './BakerySearchPanel.module.css'

function BakerySearchPanel({ browser }: { browser: BakeryBrowser }) {
  return (
    <div className={styles.panel}>
      <div className={styles.heading}>
        <h1 className={styles.title}>대전 {browser.district || '전체'}</h1>
        <span className={styles.count} role="status">{browser.countText}</span>
      </div>
      <SearchField
        label="빵집 이름, 빵, 동네로 찾기"
        placeholder="빵집, 빵, 동네 이름으로 찾기"
        value={browser.keyword}
        onChange={browser.setKeyword}
      />
      <ChipGroup label="동네" look="quiet" options={DISTRICT_OPTIONS} selected={browser.district} onSelect={browser.setDistrict} />
    </div>
  )
}

export default BakerySearchPanel
