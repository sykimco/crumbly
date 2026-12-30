import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { describeCourse, describeRoute } from '../../describe'
import type { Course } from '../../types'
import CourseCover from '../CourseCover/CourseCover'
import styles from './CourseCard.module.css'

interface CourseCardProps {
  course: Course
  to: string
  /** 제목 옆에 붙는 짧은 상태. 예: "공개 중" */
  badge?: ReactNode
  /** 카드 맨 아래. 작성자, 조회·좋아요, 버튼처럼 화면마다 다른 내용을 넣는다. */
  footer?: ReactNode
}

function CourseCard({ course, to, badge, footer }: CourseCardProps) {
  return (
    <article className={styles.card}>
      <Link to={to}>
        <CourseCover imageUrl={course.coverImageUrl} />
        <div className={styles.heading}>
          <h3 className={styles.title}>{course.title}</h3>
          {badge}
        </div>
        <p className={styles.meta}>{describeCourse(course)}</p>
        <p className={styles.route}>{describeRoute(course.stops)}</p>
      </Link>
      {footer && <div className={styles.footer}>{footer}</div>}
    </article>
  )
}

export default CourseCard
