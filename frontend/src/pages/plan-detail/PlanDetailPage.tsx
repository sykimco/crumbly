import { Navigate, useParams } from 'react-router'
import { getBakeryTips, getMyCourse } from '../../features/course/api'
import StopExplorer from '../../features/course/components/StopExplorer/StopExplorer'
import { describePlan, listCourseTags } from '../../features/course/describe'
import BackLink from '../../shared/components/BackLink/BackLink'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import HashTags from '../../shared/components/HashTags/HashTags'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import PlanNote from './components/PlanNote/PlanNote'
import styles from './PlanDetailPage.module.css'

async function loadPage(courseId: number) {
  const [course, tips] = await Promise.all([getMyCourse(courseId), getBakeryTips()])
  return { course, tips }
}

function PlanDetailPage() {
  const { courseId = '' } = useParams()
  const { data, failed } = useAsync(() => loadPage(Number(courseId)), courseId)

  if (!data) return <PageStatus failed={failed} failedMessage="코스를 찾을 수 없어요." />

  const { course, tips } = data
  const path = `/course/my/${courseId}`
  if (course.visitedOn) return <Navigate to={`${path}/record`} replace />

  const summary = [
    describePlan(course),
    course.source && `${course.source.authorNickname} 님 코스에서 가져왔어요`,
    '나만 볼 수 있어요',
  ].filter(Boolean).join(' · ')

  return (
    <div className="container">
      <BackLink to="/course/my">내 코스</BackLink>
      <PageHeader
        title={course.title}
        description={summary}
        action={(
          <div className={styles.actions}>
            <ButtonLink variant="secondary" to={`${path}/edit`}>코스 바꾸기</ButtonLink>
            <ButtonLink to={`${path}/record`}>다녀왔어요</ButtonLink>
          </div>
        )}
      />
      {course.introduction && <p className={styles.introduction}>{course.introduction}</p>}
      <div className={styles.tags}><HashTags tags={listCourseTags(course)} /></div>
      <StopExplorer
        title={course.title}
        stops={course.stops}
        route="dashed"
        renderDetail={(stop) => <PlanNote stop={stop} tip={tips.find((tip) => tip.bakeryId === stop.bakeryId)} />}
      />
    </div>
  )
}

export default PlanDetailPage
