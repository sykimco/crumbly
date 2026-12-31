import { useParams } from 'react-router'
import { getBakeryTips, getMyCourse } from '../../features/course/api'
import CourseActionsMenu from '../../features/course/components/CourseActionsMenu/CourseActionsMenu'
import StopExplorer from '../../features/course/components/StopExplorer/StopExplorer'
import { describePlan } from '../../features/course/describe'
import StoryBody from '../../features/editor/components/StoryBody/StoryBody'
import BackLink from '../../shared/components/BackLink/BackLink'
import HashTags from '../../shared/components/HashTags/HashTags'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDate } from '../../shared/lib/date'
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

  const summary = [
    describePlan(course),
    `작성일 ${formatDate(course.createdAt)}`,
    course.source && `${course.source.authorNickname} 님 코스에서 가져왔어요`,
    course.isPublic ? '공개 코스' : '나만 볼 수 있어요',
  ].filter(Boolean).join(' · ')

  return (
    <div className="container">
      <BackLink to="/mypage">마이페이지</BackLink>
      <PageHeader
        title={course.title}
        description={summary}
        action={(
          <div className={styles.actions}>
            <CourseActionsMenu course={course} />
          </div>
        )}
      />
      <div className={styles.tags}><HashTags tags={course.tags} /></div>
      <StopExplorer
        title={course.title}
        stops={course.stops}
        renderDetail={(stop) => <PlanNote stop={stop} tip={tips.find((tip) => tip.bakeryId === stop.bakeryId)} />}
      />
      {course.introduction || course.content ? (
        <section className={styles.story} aria-label="코스 이야기">
          <StoryBody text={course.introduction} content={course.content} />
        </section>
      ) : null}
    </div>
  )
}

export default PlanDetailPage
