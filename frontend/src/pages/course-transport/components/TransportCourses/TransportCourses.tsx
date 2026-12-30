import { useSession } from '../../../../features/auth/session'
import { getPublicCourses } from '../../../../features/course/api'
import CourseRow from '../../../../features/course/components/CourseRow/CourseRow'
import { describeDistricts, TRANSPORT_LABELS } from '../../../../features/course/describe'
import type { Transport } from '../../../../features/course/types'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { formatMonthDay } from '../../../../shared/lib/date'
import RouteSteps from '../RouteSteps/RouteSteps'
import styles from './TransportCourses.module.css'

/** 대표 이동수단이 transport인 코스 */
function TransportCourses({ transport }: { transport: Transport }) {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(
    (signal) => getPublicCourses({ transport }, signal), `${profile?.id}/${transport}`)
  const label = TRANSPORT_LABELS[transport]

  if (!courses) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  return (
    <section className={styles.courses} aria-label={`${label} 코스`}>
      <SectionTitle lined count={courses.length}>{label} 코스</SectionTitle>
      <ul>
        {courses.map((course) => (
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
      {courses.length === 0 && (
        <div className={styles.empty}><EmptyState message={`아직 ${label} 코스가 없어요.`} /></div>
      )}
    </section>
  )
}

export default TransportCourses
