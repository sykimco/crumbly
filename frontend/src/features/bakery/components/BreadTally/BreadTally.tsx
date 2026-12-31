import { BREADS, type BreadKind } from '../../../../shared/lib/bread'
import BreadTile from '../BreadTile/BreadTile'
import styles from './BreadTally.module.css'

const MAX_COUNT = 3

/** 리뷰에서 많이 먹었다고 고른 빵 */
function BreadTally({ kinds }: { kinds: { label: BreadKind; count: number }[] }) {
  return (
    <ul className={styles.list}>
      {kinds.slice(0, MAX_COUNT).map(({ label, count }) => (
        <li key={label} className={styles.item}>
          <BreadTile kind={label} breadSize={39} className={styles.tile} />
          <span><strong className={styles.name}>{BREADS[label].label}</strong><span className={styles.count}>{count}명</span></span>
        </li>
      ))}
    </ul>
  )
}

export default BreadTally
