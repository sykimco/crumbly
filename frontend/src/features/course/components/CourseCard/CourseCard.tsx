import { Link } from 'react-router'
import { coverUrl } from '../../../../shared/api/images'
import Cover from '../../../../shared/components/Cover/Cover'
import Tag from '../../../../shared/components/Tag/Tag'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import { describeCourse } from '../../describe'
import type { Course } from '../../types'
import styles from './CourseCard.module.css'

interface CourseCardProps {
  course: Course
  /** 순위를 적으면 그림자가 있는 카드로 보여준다. */
  rank?: number
}

function CourseCard({ course, rank }: CourseCardProps) {
  return (
    <Link to={course.isPublic ? `/course/${course.courseId}` : `/course/my/${course.courseId}`} className={`${styles.card} ${rank ? styles.ranked : ''}`}>
      {rank && <span className={styles.rank}><span className="sr-only">순위</span> {rank}</span>}
      <Cover imageUrl={coverUrl(course.coverImageId)} breadSize={104} className={styles.cover} />
      <span className={styles.text}>
        <strong className={styles.title}>{course.title}</strong>
        <span className={styles.meta}>{describeCourse(course)}</span>
        {course.isPublic
          ? <ViewLikeCount views={course.viewCount} likes={course.likeCount} />
          : <span className={styles.private}><Tag>나만 보기</Tag></span>}
      </span>
    </Link>
  )
}

export default CourseCard
