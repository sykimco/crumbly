import { useSession } from '../../../../features/auth/session'
import { getPublicCourses } from '../../../../features/course/api'
import CourseGrid from '../../../../features/course/components/CourseGrid/CourseGrid'
import type { Course } from '../../../../features/course/types'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { DISTRICTS } from '../../../../shared/lib/district'
import styles from './DistrictCourses.module.css'

/** 고른 동네의 코스. district가 null이면 모든 동네를 나누어 보여준다. */
function DistrictCourses({ district }: { district: string | null }) {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(
    (signal) => getPublicCourses({ district: district ?? undefined }, signal), `${profile?.id}/${district}`)

  if (!courses) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  if (courses.length === 0) {
    return (
      <div className={styles.group}>
        <EmptyState
          message={`아직 ${district ?? '공개된'} 코스가 없어요. 첫 코스를 남겨보세요.`}
          action={<ButtonLink to="/course/create">코스 만들기</ButtonLink>}
        />
      </div>
    )
  }

  const groups = district === null ? groupByDistrict(courses) : [{ name: district, courses }]
  return groups.map((group) => (
    <section key={group.name} className={styles.group} aria-label={`${group.name} 코스`}>
      <SectionTitle lined count={group.courses.length}>{group.name}</SectionTitle>
      <div className={styles.courses}><CourseGrid courses={group.courses} /></div>
    </section>
  ))
}

/** 여러 동네를 지나는 코스는 지나는 동네마다 넣는다. */
function groupByDistrict(courses: Course[]) {
  return DISTRICTS
    .map((name) => ({ name, courses: courses.filter(({ stops }) => stops.some((stop) => stop.district === name)) }))
    .filter((group) => group.courses.length > 0)
}

export default DistrictCourses
