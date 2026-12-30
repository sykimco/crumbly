import { getPublicCourses } from '../../../../features/course/api'
import CourseGrid from '../../../../features/course/components/CourseGrid/CourseGrid'
import type { Course } from '../../../../features/course/types'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../../../shared/hooks/useAsync'
import styles from './RelatedCourses.module.css'

const MAX_COUNT = 3

function RelatedCourses({ course }: { course: Course }) {
  const { data: courses } = useAsync((signal) => getPublicCourses({}, signal))
  const bakeryIds = new Set(course.stops.map((stop) => stop.bakeryId))
  const related = (courses ?? [])
    .filter((other) => other.courseId !== course.courseId && other.stops.some((stop) => bakeryIds.has(stop.bakeryId)))
    .slice(0, MAX_COUNT)

  if (related.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby="related-title">
      <SectionTitle id="related-title">같은 빵집을 지나는 다른 코스</SectionTitle>
      <CourseGrid courses={related} />
    </section>
  )
}

export default RelatedCourses
