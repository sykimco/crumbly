import { useState } from 'react'
import { useSession } from '../../features/auth/session'
import { getPublicCourses } from '../../features/course/api'
import CourseRow from '../../features/course/components/CourseRow/CourseRow'
import { describeDistricts, TRANSPORT_LABELS } from '../../features/course/describe'
import type { Transport } from '../../features/course/types'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import ViewLikeCount from '../../shared/components/ViewLikeCount/ViewLikeCount'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatMonthDay } from '../../shared/lib/date'
import RouteSteps from './components/RouteSteps/RouteSteps'
import TransportTiles from './components/TransportTiles/TransportTiles'
import styles from './CourseTransportPage.module.css'

function CourseTransportPage() {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(getPublicCourses, String(profile?.id))
  const [selected, setSelected] = useState<Transport>('WALK')

  if (!courses) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  const visible = courses.filter((course) => course.transport === selected)

  return (
    <div className="container">
      <PageHeader eyebrow="코스" title="이동수단별 코스" description="오늘 어떻게 움직일지에 맞춰 코스를 골라보세요." />
      <TransportTiles
        countOf={(transport) => courses.filter((course) => course.transport === transport).length}
        selected={selected}
        onSelect={setSelected}
      />
      <section className={styles.courses} aria-label={`${TRANSPORT_LABELS[selected]} 코스`}>
        <SectionTitle lined count={visible.length}>{TRANSPORT_LABELS[selected]} 코스</SectionTitle>
        <ul>
          {visible.map((course) => (
            <CourseRow
              key={course.courseId}
              to={`/course/${course.courseId}`}
              title={course.title}
              imageUrl={course.coverImageUrl}
              aside={<ViewLikeCount views={course.viewCount} likes={course.likeCount} />}
              meta={`대전 ${describeDistricts(course.stops)} · ${course.author.nickname} 님이 ${formatMonthDay(course.visitedOn ?? '')}에 다녀왔어요`}
            >
              <RouteSteps stops={course.stops} />
            </CourseRow>
          ))}
        </ul>
        {visible.length === 0 && (
          <div className={styles.empty}><EmptyState message={`아직 ${TRANSPORT_LABELS[selected]} 코스가 없어요.`} /></div>
        )}
      </section>
    </div>
  )
}

export default CourseTransportPage
