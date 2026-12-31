import { NATIONWIDE_LIMIT } from '../../../../features/bakery/api'
import type { BakerySummary } from '../../../../features/bakery/types'
import type { CourseBakery } from '../../../../features/course/types'
import { formatPlace } from '../../../../shared/lib/region'
import styles from './SearchResults.module.css'

const MAX_RESULTS = 8

interface SearchResultsProps {
  results: BakerySummary[]
  isAdded: (bakeryId: number) => boolean
  onAdd: (bakery: CourseBakery) => void
}

function SearchResults({ results, isAdded, onAdd }: SearchResultsProps) {
  return (
    <div className={styles.results}>
      <p className={styles.status} role="status">
        {results.length === 0
          ? '찾는 빵집이 없어요. 다른 이름으로 검색해보세요.'
          : `검색 결과 ${results.length}곳${results.length === NATIONWIDE_LIMIT ? ' 이상' : ''}${results.length > MAX_RESULTS ? ` 중 ${MAX_RESULTS}곳. 이름을 더 적으면 좁혀져요.` : ''}`}
      </p>
      <ul>
        {results.slice(0, MAX_RESULTS).map((bakery) => {
          const added = isAdded(bakery.bakeryId)
          return (
            <li key={bakery.bakeryId}>
              <button type="button" className={styles.result} disabled={added} onClick={() => onAdd(bakery)}>
                <span>{bakery.name} <span className={styles.district}>{formatPlace(bakery)}</span></span>
                <span className={styles.add}>{added ? '추가됨' : '추가'}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default SearchResults
