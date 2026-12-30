import { getPublicCourses } from '../../../../features/course/api'
import CourseCard from '../../../../features/course/components/CourseCard/CourseCard'
import type { Course } from '../../../../features/course/types'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import { useAsync } from '../../../../shared/hooks/useAsync'
import styles from './RelatedCourses.module.css'

const MAX_COUNT = 3

function RelatedCourses({ course }: { course: Course }) {
  const { data: courses } = useAsync(getPublicCourses)
  const bakeryIds = new Set(course.stops.map((stop) => stop.bakeryId))
  const related = (courses ?? [])
    .filter((other) => other.courseId !== course.courseId && other.stops.some((stop) => bakeryIds.has(stop.bakeryId)))
    .slice(0, MAX_COUNT)

  if (related.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby="related-title">
      <h2 id="related-title" className="section-title">같은 빵집을 지나는 다른 코스</h2>
      <div className={`course-grid ${styles.grid}`}>
        {related.map((other) => (
          <CourseCard
            key={other.courseId}
            course={other}
            to={`/course/${other.courseId}`}
            footer={<ViewLikeCount views={other.viewCount} likes={other.likeCount} />}
          />
        ))}
      </div>
    </section>
  )
}

export default RelatedCourses
