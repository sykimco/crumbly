import plusIcon from '../../../../assets/icons/plus.svg'
import type { BakerySummary } from '../../../../features/bakery/types'
import type { CourseBakery } from '../../../../features/course/types'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { breadOfBakery } from '../../../../shared/lib/bread'
import { findNearby } from '../../findNearby'
import styles from './NearbyBakeries.module.css'

const MAX_COUNT = 3

interface NearbyBakeriesProps {
  /** 마지막으로 담은 빵집 */
  last: CourseBakery | null
  candidates: BakerySummary[]
  onAdd: (bakery: BakerySummary) => void
}

function NearbyBakeries({ last, candidates, onAdd }: NearbyBakeriesProps) {
  const bakeries = last ? findNearby(last, candidates, MAX_COUNT) : candidates.slice(0, MAX_COUNT)
  if (bakeries.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby="nearby-title">
      <h2 id="nearby-title" className="sub-title">
        {last ? `${last.name}에서 가까운 빵집` : '이런 빵집은 어때요?'}
      </h2>
      <p className="muted">{last ? '다음 순서로 이어서 가기 좋아요.' : '무엇을 담을지 고민된다면 여기서 시작해보세요.'}</p>
      <ul className={styles.list}>
        {bakeries.map((bakery) => (
          <li key={bakery.bakeryId} className={styles.bakery}>
            <BreadTile bread={breadOfBakery(bakery.bakeryId)} size={48} breadSize={39} />
            <div className={styles.text}>
              <strong className={styles.name}>{bakery.name}</strong>
              <span className={styles.meta}>{bakery.district}</span>
            </div>
            <IconButton icon={plusIcon} tone="primary" label={`${bakery.name} 추가`} onClick={() => onAdd(bakery)} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NearbyBakeries
