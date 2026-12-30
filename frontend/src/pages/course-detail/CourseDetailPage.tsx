import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { getPublicCourse, setLiked } from '../../features/course/api'
import StopTimeline from '../../features/course/components/StopTimeline/StopTimeline'
import { describeWait, toMapPoints } from '../../features/course/describe'
import BackLink from '../../shared/components/BackLink/BackLink'
import Button from '../../shared/components/Button/Button'
import MapView from '../../shared/components/MapView/MapView'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import AuthorModal from '../components/AuthorModal'
import CommentSection from './components/CommentSection/CommentSection'
import CourseHero from './components/CourseHero/CourseHero'
import RelatedCourses from './components/RelatedCourses/RelatedCourses'
import styles from './CourseDetailPage.module.css'

function CourseDetailPage() {
  const { courseId = '' } = useParams()
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { data: course, failed, setData } = useAsync(() => getPublicCourse(Number(courseId)), courseId)
  const [authorId, setAuthorId] = useState<number | null>(null)

  if (!course) return <PageStatus failed={failed} failedMessage="코스를 찾을 수 없어요." />

  async function handleLike(liked: boolean) {
    if (requireLogin('좋아요를 누르려면 로그인이 필요해요.')) setData(await setLiked(Number(courseId), liked))
  }

  function handleTake() {
    if (requireLogin('코스를 가져오려면 로그인이 필요해요.')) navigate(`/course/create?from=${courseId}`)
  }

  return (
    <div className="container">
      <BackLink to="/">코스 둘러보기</BackLink>
      <CourseHero course={course} onLike={handleLike} onAuthorClick={setAuthorId} />

      <div className={styles.columns}>
        <section aria-label="방문 순서">
          <StopTimeline
            stops={course.stops}
            renderDetail={(stop) => (
              <>
                <p className={styles.time}>
                  {stop.arrivedAt && <span>{stop.arrivedAt} 도착</span>}
                  {stop.waitMinutes !== null && <strong>{describeWait(stop.waitMinutes)}</strong>}
                </p>
                {stop.tip && <p>{stop.tip}</p>}
              </>
            )}
          />
        </section>

        <aside className={styles.side}>
          <MapView label={`${course.title} 지도`} points={toMapPoints(course.stops)} route="solid" />
          <Button size="large" className={styles.take} onClick={handleTake}>이 코스 가져오기</Button>
          <p className={styles.note}>가져온 코스는 나만 보이고 마음대로 바꿀 수 있어요.</p>
        </aside>
      </div>

      <CommentSection courseId={course.courseId} onAuthorClick={setAuthorId} />
      <RelatedCourses course={course} />

      <AuthorModal userId={authorId} onClose={() => setAuthorId(null)} />
    </div>
  )
}

export default CourseDetailPage
