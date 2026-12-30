import CourseRow from '../../../../features/course/components/CourseRow/CourseRow'
import StopTags from '../../../../features/course/components/StopTags/StopTags'
import { describePlan } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import RowFooter from '../RowFooter/RowFooter'

function PlanRow({ course, onDelete }: { course: Course; onDelete: () => void }) {
  const path = `/course/my/${course.courseId}`
  return (
    <CourseRow
      to={path}
      title={course.title}
      imageUrl={course.coverImageUrl}
      meta={[describePlan(course), course.source && `${course.source.authorNickname} 님 코스에서 가져왔어요`].filter(Boolean).join(' · ')}
    >
      <RowFooter tags={<StopTags stops={course.stops} />}>
        <ButtonLink variant="secondary" to={`${path}/record`}>다녀왔어요</ButtonLink>
        <Button variant="text" aria-label={`${course.title} 지우기`} onClick={onDelete}>지우기</Button>
      </RowFooter>
    </CourseRow>
  )
}

export default PlanRow
