import { Link } from 'react-router'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { getPublicCoursesOf } from '../../api'
import { describeCourse } from '../../describe'
import styles from './UserCourseList.module.css'

interface UserCourseListProps {
  userId: number
  onSelect: () => void
}

function UserCourseList({ userId, onSelect }: UserCourseListProps) {
  const { data: courses } = useAsync(() => getPublicCoursesOf(userId), String(userId))
  if (!courses) return null

  return (
    <section className={styles.section}>
      <h3 className="sub-title">공개한 코스 {courses.length}개</h3>
      <ul className={styles.list}>
        {courses.map((course) => (
          <li key={course.courseId}>
            <Link to={`/course/${course.courseId}`} className={styles.course} onClick={onSelect}>
              <strong className={styles.title}>{course.title}</strong>
              <span className={styles.meta}>{describeCourse(course)}</span>
              <ViewLikeCount views={course.viewCount} likes={course.likeCount} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default UserCourseList
