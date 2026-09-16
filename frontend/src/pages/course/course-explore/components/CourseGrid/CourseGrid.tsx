import type { SharedCourse } from "../../types"
import SharedCourseCard from "../SharedCourseCard/SharedCourseCard"
import styles from './CourseGrid.module.css'
type CourseGridProps = {
    courses : SharedCourse[]
    showRank?: boolean
}

function CourseGrid({
    courses,
    showRank=false
}: CourseGridProps) {
    if (courses.length === 0) {
        return(
            <p className={styles.emptyMessage}>
                표시할 코스가 없습니다.
            </p>
        )
    }
    return (
        <ul className={styles.grid}>
        {courses.map((course, index) => (
            <li key={course.id}>
            <SharedCourseCard
                course={course}
                rank={showRank ? index + 1 : undefined}
            />
            </li>
        ))}
        </ul>
  )
}

export default CourseGrid