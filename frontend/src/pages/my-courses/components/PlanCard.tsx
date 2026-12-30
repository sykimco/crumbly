import CourseCard from '../../../features/course/components/CourseCard/CourseCard'
import type { Course } from '../../../features/course/types'
import ButtonLink from '../../../shared/components/Button/ButtonLink'

function PlanCard({ course }: { course: Course }) {
  const path = `/course/my/${course.courseId}`

  return (
    <CourseCard
      course={course}
      to={path}
      footer={<ButtonLink variant="text" to={`${path}/record`}>다녀왔어요</ButtonLink>}
    />
  )
}

export default PlanCard
