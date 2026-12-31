import Dropdown from '../../../../shared/components/Dropdown/Dropdown'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import { REGION_OPTIONS } from '../../../../shared/lib/region'
import type { BakeryBrowser } from '../../useBakeryBrowser'
import styles from './BakerySearchPanel.module.css'


/** 찾는 빵집을 문장으로 고른다. */
function BakerySearchPanel({ browser }: { browser: BakeryBrowser }) {
  return (
    <div className={styles.panel}>
      <h1 className="sr-only">빵집 찾기</h1>
      <div className={styles.sentence}>
        <span className={styles.phrase}>
          <Dropdown look="inline" label="시·도" options={REGION_OPTIONS} value={browser.region} onChange={browser.setRegion} />
          {browser.districts.length > 0 && (
            <Dropdown
              look="inline"
              label="시·군·구"
              options={[{ value: '', label: '전체' }, ...browser.districts.map((name) => ({ value: name, label: name }))]}
              value={browser.district}
              onChange={browser.setDistrict}
            />
          )}
          에서 맛있는 빵집
        </span>
      </div>
      <SearchField label="빵집 이름으로 찾기" placeholder="빵집 이름으로 찾기" value={browser.keyword} onChange={browser.setKeyword} />
      <div className={styles.bottom}>
        <span className={styles.count} role="status">{browser.countText}</span>
      </div>
    </div>
  )
}

export default BakerySearchPanel
