import { useSession } from '../../features/auth/session'
import { getPopularCourses } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import RankRow from './components/RankRow/RankRow'
import styles from './CoursePopularPage.module.css'

/** 위에 크게 보여줄 코스 수 */
const TOP_COUNT = 3

function CoursePopularPage() {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(getPopularCourses, String(profile?.id))

  if (!courses) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  const rest = courses.slice(TOP_COUNT)

  return (
    <div className="container">
      <PageHeader eyebrow="코스" title="인기 코스" description="좋아요를 많이 받은 코스를 10위까지 보여줘요." />
      <div className={styles.top}>
        {courses.length > 0
          ? <CourseGrid ranked courses={courses.slice(0, TOP_COUNT)} />
          : (
            <EmptyState
              message="아직 좋아요를 받은 코스가 없어요. 마음에 드는 코스에 좋아요를 눌러보세요."
              action={<ButtonLink to="/course/explore">전체 코스 보기</ButtonLink>}
            />
          )}
      </div>
      {rest.length > 0 && (
        <ul className={styles.rest}>
          {rest.map((course, index) => <RankRow key={course.courseId} course={course} rank={TOP_COUNT + index + 1} />)}
        </ul>
      )}
    </div>
  )
}

export default CoursePopularPage
