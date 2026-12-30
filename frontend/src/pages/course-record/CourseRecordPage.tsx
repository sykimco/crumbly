import { useParams } from 'react-router'
import { getMyCourse } from '../../features/course/api'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import RecordForm from './components/RecordForm/RecordForm'

function CourseRecordPage() {
  const { courseId = '' } = useParams()
  const { data: course, failed } = useAsync(() => getMyCourse(Number(courseId)), courseId)

  if (!course) return <PageStatus failed={failed} failedMessage="코스를 찾을 수 없어요." />
  return <RecordForm key={course.courseId} course={course} />
}

export default CourseRecordPage
