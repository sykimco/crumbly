import type { CourseStop } from '../../../../features/course/types'
import StepNumber from '../../../../shared/components/StepNumber/StepNumber'
import styles from './RouteSteps.module.css'

/** 번호와 빵집 이름을 점선으로 잇는다. */
function RouteSteps({ stops }: { stops: CourseStop[] }) {
  return (
    <ol className={styles.steps}>
      {stops.map((stop, index) => (
        <li key={stop.bakeryId} className={styles.step}>
          <StepNumber value={index + 1} />
          <span>{stop.name}</span>
        </li>
      ))}
    </ol>
  )
}

export default RouteSteps
