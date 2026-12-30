import { useState } from 'react'
import { findBakeryExtra } from '../../../../features/bakery/api'
import { filterBakeries } from '../../../../features/bakery/filterBakeries'
import type { BakerySummary } from '../../../../features/bakery/types'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import Button from '../../../../shared/components/Button/Button'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import { breadOfBakery } from '../../../../shared/lib/bread'
import styles from './BakerySearch.module.css'

const MAX_RESULTS = 20

interface BakerySearchProps {
  bakeries: BakerySummary[]
  isAdded: (bakeryId: number) => boolean
  onAdd: (bakery: BakerySummary) => void
}

function BakerySearch({ bakeries, isAdded, onAdd }: BakerySearchProps) {
  const [keyword, setKeyword] = useState('')
  const searching = keyword.trim() !== ''
  const results = searching ? filterBakeries(bakeries, { keyword }) : []

  return (
    <section aria-labelledby="search-title">
      <h2 id="search-title" className={`sub-title ${styles.heading}`}>빵집 추가하기</h2>
      <SearchField label="추가할 빵집 검색" placeholder="빵집, 빵, 동네 이름으로 검색" value={keyword} onChange={setKeyword} />

      {searching && (
        <div className={styles.results}>
          <p className={styles.count} role="status">
            {results.length > 0 ? `검색 결과 ${results.length}곳` : '찾는 빵집이 없어요. 다른 이름으로 검색해보세요.'}
          </p>
          <ul>
            {results.slice(0, MAX_RESULTS).map((bakery) => {
              const added = isAdded(bakery.bakeryId)
              const breads = findBakeryExtra(bakery.name)?.breads.map((bread) => bread.name).join(', ')
              return (
                <li key={bakery.bakeryId} className={styles.result}>
                  <BreadTile bread={breadOfBakery(bakery.bakeryId)} size={60} breadSize={52} />
                  <div className={styles.text}>
                    <strong className={styles.name}>{bakery.name}</strong>
                    <span className={styles.meta}>{[bakery.district, breads].filter(Boolean).join(' · ')}</span>
                  </div>
                  <Button
                    disabled={added}
                    aria-label={added ? `${bakery.name} 추가됨` : `${bakery.name} 추가`}
                    onClick={() => onAdd(bakery)}
                  >
                    {added ? '추가됨' : '추가'}
                  </Button>
                </li>
              )
            })}
          </ul>
          {results.length > MAX_RESULTS && (
            <p className={styles.count}>먼저 {MAX_RESULTS}곳만 보여줘요. 이름을 더 적으면 좁혀져요.</p>
          )}
        </div>
      )}
    </section>
  )
}

export default BakerySearch
