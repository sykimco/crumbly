import { useState } from 'react'
import { useSession } from '../../features/auth/session'
import { getPublicCourses } from '../../features/course/api'
import AuthorButton from '../../features/course/components/AuthorButton/AuthorButton'
import CourseCard from '../../features/course/components/CourseCard/CourseCard'
import type { Transport } from '../../features/course/types'
import Button from '../../shared/components/Button/Button'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import ViewLikeCount from '../../shared/components/ViewLikeCount/ViewLikeCount'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatMonthDay } from '../../shared/lib/date'
import AuthorModal from '../components/AuthorModal'
import HomeHero from './components/HomeHero/HomeHero'
import styles from './HomePage.module.css'

function HomePage() {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(getPublicCourses, String(profile?.id))
  const [district, setDistrict] = useState('')
  const [transport, setTransport] = useState<Transport | ''>('')
  const [authorId, setAuthorId] = useState<number | null>(null)

  const visible = courses?.filter((course) =>
    (!district || course.stops.some((stop) => stop.district === district))
    && (!transport || course.transport === transport))

  function resetFilter() {
    setDistrict('')
    setTransport('')
  }

  return (
    <div className="container">
      <HomeHero
        district={district}
        transport={transport}
        onDistrictChange={setDistrict}
        onTransportChange={setTransport}
      />

      <section id="courses" aria-labelledby="courses-title">
        <div className={styles.heading}>
          <h2 id="courses-title" className="section-title">직접 다녀온 코스</h2>
          {visible && <span className={styles.count}>{visible.length}개</span>}
        </div>

        {!visible && <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />}

        {visible?.length === 0 && (
          <EmptyState
            message="이 조건으로 다녀온 코스가 아직 없어요."
            action={<Button variant="secondary" onClick={resetFilter}>전체 코스 보기</Button>}
          />
        )}

        <div className="course-grid">
          {visible?.map((course) => (
            <CourseCard
              key={course.courseId}
              course={course}
              to={`/course/${course.courseId}`}
              footer={(
                <>
                  <span className={styles.author}>
                    <AuthorButton author={course.author} onClick={setAuthorId} />
                    {course.visitedOn && <span>{formatMonthDay(course.visitedOn)} 다녀옴</span>}
                  </span>
                  <ViewLikeCount views={course.viewCount} likes={course.likeCount} />
                </>
              )}
            />
          ))}
        </div>
      </section>

      <AuthorModal userId={authorId} onClose={() => setAuthorId(null)} />
    </div>
  )
}

export default HomePage
