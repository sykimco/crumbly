import plusIcon from '../../../../assets/icons/plus.svg'
import type { BakerySummary } from '../../../../features/bakery/types'
import type { CourseBakery } from '../../../../features/course/types'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { findNearby } from '../../findNearby'
import styles from './NearbyBakeries.module.css'

const MAX_COUNT = 3

interface NearbyBakeriesProps {
  /** 마지막으로 담은 빵집 */
  last: CourseBakery | null
  candidates: BakerySummary[]
  onAdd: (bakery: CourseBakery) => void
}

/** 마지막 빵집에서 이어 가기 좋은 곳. 담은 빵집이 없으면 보여주지 않는다. */
function NearbyBakeries({ last, candidates, onAdd }: NearbyBakeriesProps) {
  if (!last || candidates.length === 0) return null
  return (
    <section className={styles.section} aria-labelledby="nearby-title">
      <h2 id="nearby-title" className={styles.title}>{last.name}에서 가까운 빵집</h2>
      <ul>
        {findNearby(last, candidates, MAX_COUNT).map((bakery) => (
          <li key={bakery.bakeryId} className={styles.bakery}>
            <span className={styles.name}>{bakery.name} <span className={styles.district}>{bakery.district}</span></span>
            <IconButton icon={plusIcon} label={`${bakery.name} 추가`} onClick={() => onAdd(bakery)} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NearbyBakeries
