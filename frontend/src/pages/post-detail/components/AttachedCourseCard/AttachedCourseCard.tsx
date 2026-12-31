import { describePlan } from '../../../../features/course/describe'
import type { AttachedCourse } from '../../../../features/user/types'
import { coverUrl } from '../../../../shared/api/images'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import Cover from '../../../../shared/components/Cover/Cover'
import styles from './AttachedCourseCard.module.css'

/** 글에 붙인 코스. 들르는 빵집을 보고 바로 코스로 넘어간다. */
function AttachedCourseCard({ course }: { course: AttachedCourse }) {
  return (
    <section className={styles.card} aria-label="붙인 코스">
      <Cover imageUrl={coverUrl(course.coverImageId)} className={styles.cover} />
      <div className={styles.body}>
        <h2 className={styles.title}>{course.title}</h2>
        <p className={styles.summary}>{describePlan(course)}</p>
        <ol className={styles.stops}>
          {course.stops.map((stop, index) => (
            <li key={stop.bakeryId} className={styles.stop}><span className={styles.order}>{index + 1}</span>{stop.name}</li>
          ))}
        </ol>
        <ButtonLink to={`/course/${course.courseId}`}>이 코스 보기</ButtonLink>
      </div>
    </section>
  )
}

export default AttachedCourseCard
