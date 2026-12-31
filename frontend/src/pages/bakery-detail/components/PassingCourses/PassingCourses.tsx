import { Link } from 'react-router'
import { describePlan } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import styles from './PassingCourses.module.css'

/** 이 빵집을 지나는 공개 코스. 몇 번째로 들르는지 함께 보여준다. */
function PassingCourses({ courses, bakeryId }: { courses: Course[]; bakeryId: number }) {
  if (courses.length === 0) return null
  return (
    <section aria-labelledby="bakery-courses-title">
      <SectionTitle id="bakery-courses-title" count={courses.length}>이 빵집이 들어간 코스</SectionTitle>
      <ul className={styles.list}>
        {courses.map((course) => (
          <li key={course.courseId}>
            <Link to={`/course/${course.courseId}`} className={styles.course}>
              <strong className={styles.title}>{course.title}</strong>
              <span className={styles.plan}>{describePlan(course)}</span>
              <span className={styles.stops}>
                {course.stops.map((stop, index) => (
                  <span key={stop.bakeryId} className={`${styles.stop} ${stop.bakeryId === bakeryId ? styles.here : ''}`}>
                    {index + 1} {stop.name}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PassingCourses
