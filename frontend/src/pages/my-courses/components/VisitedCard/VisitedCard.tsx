import CourseCard from '../../../../features/course/components/CourseCard/CourseCard'
import type { Course } from '../../../../features/course/types'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import styles from './VisitedCard.module.css'

function VisitedCard({ course }: { course: Course }) {
  const { courseId, isPublic } = course
  const recordPath = `/course/my/${courseId}/record`

  return (
    <CourseCard
      course={course}
      to={isPublic ? `/course/${courseId}` : recordPath}
      badge={<span className={isPublic ? styles.public : styles.private}>{isPublic ? '공개 중' : '나만 보기'}</span>}
      footer={(
        <>
          <ButtonLink variant="text" to={recordPath}>기록 고치기</ButtonLink>
          {isPublic && <ViewLikeCount views={course.viewCount} likes={course.likeCount} />}
        </>
      )}
    />
  )
}

export default VisitedCard
