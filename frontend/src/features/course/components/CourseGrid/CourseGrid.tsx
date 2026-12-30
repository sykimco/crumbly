import type { Course } from '../../types'
import CourseCard from '../CourseCard/CourseCard'
import styles from './CourseGrid.module.css'

interface CourseGridProps {
  courses: Course[]
  /** 첫 코스를 1위로 보고 순위를 적는다. */
  ranked?: boolean
}

function CourseGrid({ courses, ranked = false }: CourseGridProps) {
  return (
    <ul className={styles.grid}>
      {courses.map((course, index) => (
        <li key={course.courseId}><CourseCard course={course} rank={ranked ? index + 1 : undefined} /></li>
      ))}
    </ul>
  )
}

export default CourseGrid
