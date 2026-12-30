import CourseRow from '../../../../features/course/components/CourseRow/CourseRow'
import StopTags from '../../../../features/course/components/StopTags/StopTags'
import { describePlan } from '../../../../features/course/describe'
import { findPublicBlocker } from '../../../../features/course/publish'
import type { Course } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import Tag from '../../../../shared/components/Tag/Tag'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import { formatMonthDay } from '../../../../shared/lib/date'
import RowFooter from '../RowFooter/RowFooter'

interface VisitedRowProps {
  course: Course
  onPublicChange: (isPublic: boolean) => void
  onDelete: () => void
}

function VisitedRow({ course, onPublicChange, onDelete }: VisitedRowProps) {
  const { courseId, title, coverImageUrl, isPublic, visitedOn, stops, viewCount, likeCount } = course
  const recordPath = `/course/my/${courseId}/record`
  const blocker = findPublicBlocker(visitedOn, stops)

  return (
    <CourseRow
      to={isPublic ? `/course/${courseId}` : recordPath}
      title={title}
      imageUrl={coverImageUrl}
      aside={<Tag tone={isPublic ? 'brand' : 'gray'}>{isPublic ? '공개 중' : '나만 보기'}</Tag>}
      meta={`${formatMonthDay(visitedOn ?? '')} · ${describePlan(course)}`}
    >
      <RowFooter tags={<StopTags stops={stops} />}>
        {!isPublic && blocker
          ? <span className="muted">{blocker}</span>
          : (
            <Button variant="secondary" onClick={() => onPublicChange(!isPublic)}>
              {isPublic ? '나만 보기로 바꾸기' : '공개하기'}
            </Button>
          )}
        <ButtonLink variant="text" to={recordPath}>기록 고치기</ButtonLink>
        <Button variant="text" aria-label={`${title} 지우기`} onClick={onDelete}>지우기</Button>
        {isPublic && <ViewLikeCount views={viewCount} likes={likeCount} />}
      </RowFooter>
    </CourseRow>
  )
}

export default VisitedRow
