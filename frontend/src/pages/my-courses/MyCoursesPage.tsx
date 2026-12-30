import type { ReactNode } from 'react'
import { getMyCourses } from '../../features/course/api'
import { getMyProfile } from '../../features/user/api'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import AddCourseCard from './components/AddCourseCard/AddCourseCard'
import PlanCard from './components/PlanCard'
import VisitedCard from './components/VisitedCard/VisitedCard'
import styles from './MyCoursesPage.module.css'

async function loadPage() {
  const [me, courses] = await Promise.all([getMyProfile(), getMyCourses()])
  return { me, courses }
}

function MyCoursesPage() {
  const { data, failed } = useAsync(loadPage)

  if (!data) return <PageStatus failed={failed} failedMessage="내 코스를 불러오지 못했어요." />

  const { me, courses } = data
  const plans = courses.filter((course) => course.visitedOn === null)
  const visited = courses.filter((course) => course.visitedOn !== null)

  return (
    <div className={`container ${styles.page}`}>
      <h1 className="page-title">{me.nickname} 님의 빵지순례</h1>
      <p className={styles.summary}>갈 코스 {plans.length}개 · 다녀온 코스 {visited.length}개</p>

      <CourseGroup title="갈 코스">
        {plans.map((course) => <PlanCard key={course.courseId} course={course} />)}
        <AddCourseCard to="/course/create" question="또 가고 싶은 곳이 있나요?" action="새 코스 만들기" />
      </CourseGroup>

      <CourseGroup title="다녀온 코스">
        {visited.map((course) => <VisitedCard key={course.courseId} course={course} />)}
        <AddCourseCard to="/" question="다음엔 어디로 갈까요?" action="다른 코스 둘러보기" />
      </CourseGroup>
    </div>
  )
}

function CourseGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.group}>
      <h2 className="section-title">{title}</h2>
      <div className={`course-grid ${styles.grid}`}>{children}</div>
    </section>
  )
}

export default MyCoursesPage
