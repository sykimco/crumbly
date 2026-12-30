import { Link } from 'react-router'
import { describeCourse } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Cover from '../../../../shared/components/Cover/Cover'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import styles from './RankRow.module.css'

function RankRow({ course, rank }: { course: Course; rank: number }) {
  return (
    <li className={styles.item}>
      <Link to={`/course/${course.courseId}`} className={styles.link}>
        <span className={styles.rank}><span className="sr-only">순위</span> {rank}</span>
        <Cover imageUrl={course.coverImageUrl} breadSize={52} className={styles.cover} />
        <span className={styles.text}>
          <strong className={styles.title}>{course.title}</strong>
          <span className="muted">{describeCourse(course)}</span>
        </span>
        <ViewLikeCount views={course.viewCount} likes={course.likeCount} />
      </Link>
    </li>
  )
}

export default RankRow
