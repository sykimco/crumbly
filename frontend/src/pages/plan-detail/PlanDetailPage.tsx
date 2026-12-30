import { Navigate, useParams } from 'react-router'
import { findBakeryExtra } from '../../features/bakery/api'
import { getBakeryTips, getMyCourse } from '../../features/course/api'
import StopTimeline from '../../features/course/components/StopTimeline/StopTimeline'
import BackLink from '../../shared/components/BackLink/BackLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatMonthDay } from '../../shared/lib/date'
import PlanHero from './components/PlanHero/PlanHero'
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
  if (course.visitedOn) return <Navigate to={`/course/my/${courseId}/record`} replace />

  return (
    <div className="container">
      <BackLink to="/course/my">내 코스</BackLink>
      <PlanHero course={course} />

      <section className={styles.section} aria-labelledby="plan-title">
        <h2 id="plan-title" className="section-title">가기 전에 알아두면 좋아요</h2>
        <div className={styles.stops}>
          <StopTimeline
            stops={course.stops}
            renderDetail={(stop) => {
              const tip = tips.find((item) => item.bakeryId === stop.bakeryId)
              const hours = findBakeryExtra(stop.name)?.openingHours
              return (
                <>
                  {hours && <p className={styles.hours}>{hours}</p>}
                  {tip ? (
                    <>
                      <p>{tip.text}</p>
                      <p className={styles.from}>{tip.author.nickname} · {formatMonthDay(tip.visitedOn)}</p>
                    </>
                  ) : <p className={styles.from}>아직 다녀온 사람이 남긴 한 줄이 없어요.</p>}
                </>
              )
            }}
          />
        </div>
      </section>
    </div>
  )
}

export default PlanDetailPage
