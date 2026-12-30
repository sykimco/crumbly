import Tag from '../../../../shared/components/Tag/Tag'
import type { CourseBakery } from '../../types'
import styles from './StopTags.module.css'

/** 들르는 빵집 이름을 순서대로 적는다. */
function StopTags({ stops }: { stops: Pick<CourseBakery, 'bakeryId' | 'name'>[] }) {
  return (
    <ul className={styles.list} aria-label="들르는 빵집">
      {stops.map((stop) => <li key={stop.bakeryId}><Tag>{stop.name}</Tag></li>)}
    </ul>
  )
}

export default StopTags
