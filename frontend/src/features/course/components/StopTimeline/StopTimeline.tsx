import type { ReactNode } from 'react'
import { Link } from 'react-router'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import { breadOfBakery } from '../../../../shared/lib/bread'
import type { CourseStop } from '../../types'
import styles from './StopTimeline.module.css'

interface StopTimelineProps {
  stops: CourseStop[]
  /** 빵집 이름 아래에 보여줄 내용. 다녀온 코스와 갈 코스가 다르다. */
  renderDetail: (stop: CourseStop) => ReactNode
}

function StopTimeline({ stops, renderDetail }: StopTimelineProps) {
  return (
    <ol>
      {stops.map((stop, index) => (
        <li key={stop.bakeryId} className={styles.stop}>
          <BreadTile bread={breadOfBakery(stop.bakeryId)} size={84} breadSize={65} order={index + 1} />
          <div className={styles.content}>
            <h3 className={styles.name}>
              <Link to={`/bakery-detail/${stop.bakeryId}`}>{stop.name}</Link>
            </h3>
            {renderDetail(stop)}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default StopTimeline
