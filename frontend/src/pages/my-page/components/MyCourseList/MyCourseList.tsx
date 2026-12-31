import plusIcon from '../../../../assets/icons/plus.svg'
import RouteCard from '../../../../features/course/components/RouteCard/RouteCard'
import type { Course } from '../../../../features/course/types'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './MyCourseList.module.css'

/** 내가 등록한 코스를 한곳에 보여준다. */
function MyCourseList({ courses }: { courses: Course[] }) {
  return (
    <>
      <div className={styles.toolbar}>
        <ButtonLink to="/course/create"><Icon src={plusIcon} size={18} />코스 만들기</ButtonLink>
      </div>
      {courses.length === 0 && (
        <EmptyState
          look="plain"
          message="등록한 코스가 아직 없어요"
          action={<ButtonLink variant="secondary" to="/">코스 둘러보기</ButtonLink>}
        />
      )}
      <ul className={styles.grid}>
        {courses.map((course) => <li key={course.courseId}><RouteCard course={course} /></li>)}
      </ul>
    </>
  )
}

export default MyCourseList
