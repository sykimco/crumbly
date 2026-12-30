import { toMapPoints, TRANSPORT_LABELS } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import MapView from '../../../../shared/components/MapView/MapView'
import { breadOfBakery } from '../../../../shared/lib/bread'
import styles from './PlanHero.module.css'

function PlanHero({ course }: { course: Course }) {
  const { courseId, title, transport, source, stops } = course
  const path = `/course/my/${courseId}`
  const meta = [
    TRANSPORT_LABELS[transport],
    source && `${source.authorNickname} 님 코스에서 가져옴`,
    '나만 볼 수 있어요',
  ].filter(Boolean).join(' · ')

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1 className="page-title">{title}</h1>
        <p className={styles.meta}>{meta}</p>
        <ol className={styles.stops}>
          {stops.map((stop, index) => (
            <li key={stop.bakeryId} className={styles.stop}>
              <BreadTile bread={breadOfBakery(stop.bakeryId)} size={104} breadSize={78} order={index + 1} />
              {stop.name}
            </li>
          ))}
        </ol>
        <div className={styles.actions}>
          <ButtonLink size="large" to={`${path}/record`}>다녀왔어요</ButtonLink>
          <ButtonLink variant="secondary" to={`${path}/edit`}>코스 바꾸기</ButtonLink>
        </div>
      </div>
      <div className={styles.map}>
        <MapView label={`${title} 지도`} points={toMapPoints(stops)} route="dashed" />
      </div>
    </section>
  )
}

export default PlanHero
