import plusIcon from '../../../../assets/icons/plus.svg'
import { getNearbyBakeries } from '../../../../features/bakery/api'
import type { CourseBakery } from '../../../../features/course/types'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { formatPlace } from '../../../../shared/lib/region'
import styles from './NearbyBakeries.module.css'

const MAX_COUNT = 3

interface NearbyBakeriesProps {
  /** 마지막으로 담은 빵집 */
  last: CourseBakery | null
  isAdded: (bakeryId: number) => boolean
  onAdd: (bakery: CourseBakery) => void
}

/** 마지막 빵집에서 이어 가기 좋은 곳. 담은 빵집이 없으면 보여주지 않는다. */
function NearbyBakeries({ last, isAdded, onAdd }: NearbyBakeriesProps) {
  const { data } = useAsync(async (signal) => last ? getNearbyBakeries(last.bakeryId, signal) : [], String(last?.bakeryId))
  const nearby = (data ?? []).filter((bakery) => !isAdded(bakery.bakeryId)).slice(0, MAX_COUNT)
  if (!last || nearby.length === 0) return null
  return (
    <section className={styles.section} aria-labelledby="nearby-title">
      <h2 id="nearby-title" className={styles.title}>{last.name}에서 가까운 빵집</h2>
      <ul>
        {nearby.map((bakery) => (
          <li key={bakery.bakeryId} className={styles.bakery}>
            <span className={styles.name}>{bakery.name} <span className={styles.district}>{formatPlace(bakery)}</span></span>
            <IconButton icon={plusIcon} label={`${bakery.name} 추가`} onClick={() => onAdd(bakery)} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NearbyBakeries
