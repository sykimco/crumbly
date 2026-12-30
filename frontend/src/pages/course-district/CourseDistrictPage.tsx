import { useState } from 'react'
import { useSession } from '../../features/auth/session'
import { getPublicCourses } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import type { Course } from '../../features/course/types'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import { DISTRICTS } from '../../shared/lib/district'
import DistrictTiles from './components/DistrictTiles/DistrictTiles'
import styles from './CourseDistrictPage.module.css'

const ALL = '전체'

/** 여러 동네를 지나는 코스는 지나는 동네마다 보여준다. */
function CourseDistrictPage() {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(getPublicCourses, String(profile?.id))
  const [selected, setSelected] = useState(ALL)

  if (!courses) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  const districts = DISTRICTS.map((name) => ({ name, courses: findCoursesIn(courses, name) }))
  const groups = districts.filter((group) => group.courses.length > 0 && (selected === ALL || group.name === selected))

  return (
    <div className="container">
      <PageHeader eyebrow="코스" title="동네별 코스" description="가고 싶은 동네를 고르면 그 동네의 코스만 모아 보여줘요." />
      <DistrictTiles
        tiles={[{ name: ALL, count: courses.length }, ...districts.map(({ name, courses: list }) => ({ name, count: list.length }))]}
        selected={selected}
        onSelect={setSelected}
      />
      {groups.map((group) => (
        <section key={group.name} className={styles.group} aria-label={`${group.name} 코스`}>
          <SectionTitle lined count={group.courses.length}>{group.name}</SectionTitle>
          <div className={styles.courses}><CourseGrid courses={group.courses} /></div>
        </section>
      ))}
      {groups.length === 0 && (
        <div className={styles.group}>
          <EmptyState
            message={`아직 ${selected} 코스가 없어요. 첫 코스를 남겨보세요.`}
            action={<ButtonLink to="/course/create">코스 만들기</ButtonLink>}
          />
        </div>
      )}
    </div>
  )
}

function findCoursesIn(courses: Course[], district: string) {
  return courses.filter((course) => course.stops.some((stop) => stop.district === district))
}

export default CourseDistrictPage
