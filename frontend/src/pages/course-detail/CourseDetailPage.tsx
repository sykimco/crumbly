import { useNavigate, useParams } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import { getPublicCourse, setLiked } from '../../features/course/api'
import StopExplorer from '../../features/course/components/StopExplorer/StopExplorer'
import BackLink from '../../shared/components/BackLink/BackLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import CommentSection from './components/CommentSection/CommentSection'
import CourseFacts from './components/CourseFacts/CourseFacts'
import CourseHeader from './components/CourseHeader/CourseHeader'
import RelatedCourses from './components/RelatedCourses/RelatedCourses'
import VisitNote from './components/VisitNote/VisitNote'
import styles from './CourseDetailPage.module.css'

function CourseDetailPage() {
  const { courseId = '' } = useParams()
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { data: course, failed, setData } = useAsync(() => getPublicCourse(Number(courseId)), courseId)

  if (!course) return <PageStatus failed={failed} failedMessage="코스를 찾을 수 없어요." />

  async function handleLike(liked: boolean) {
    if (requireLogin('좋아요를 누르려면 로그인이 필요해요.')) setData(await setLiked(Number(courseId), liked))
  }

  function handleTake() {
    if (requireLogin('코스를 가져오려면 로그인이 필요해요.')) navigate(`/course/create?from=${courseId}`)
  }

  return (
    <div className={`container ${styles.page}`}>
      <BackLink to="/course/explore">코스</BackLink>
      <CourseHeader
        course={course}
        mine={course.author.userId === profile?.id}
        onLike={handleLike}
        onTake={handleTake}
      />
      <CourseFacts course={course} />
      <StopExplorer
        key={course.courseId}
        title={course.title}
        stops={course.stops}
        renderDetail={(stop) => <VisitNote stop={stop} />}
      />
      <CommentSection courseId={course.courseId} courseAuthorId={course.author.userId} />
      <RelatedCourses course={course} />
    </div>
  )
}

export default CourseDetailPage
