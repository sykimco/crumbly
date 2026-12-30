import calendarIcon from '../../../../assets/icons/calendar.svg'
import clockIcon from '../../../../assets/icons/clock.svg'
import { describeHours, listCourseTags, TRANSPORT_LABELS } from '../../../../features/course/describe'
import { TRANSPORT_ICONS } from '../../../../features/course/transportIcons'
import type { Course } from '../../../../features/course/types'
import HashTags from '../../../../shared/components/HashTags/HashTags'
import Icon from '../../../../shared/components/Icon/Icon'
import { formatDate } from '../../../../shared/lib/date'
import styles from './CourseFacts.module.css'

/** 다녀온 날, 이동수단, 시각. 적지 않은 값은 지어내지 않고 뺀다. */
function CourseFacts({ course }: { course: Course }) {
  const facts = [
    { icon: calendarIcon, label: '다녀온 날', value: course.visitedOn && formatDate(course.visitedOn) },
    { icon: TRANSPORT_ICONS[course.transport], label: '이동수단', value: TRANSPORT_LABELS[course.transport] },
    { icon: clockIcon, label: '첫 빵집 ~ 마지막 빵집 도착', value: describeHours(course.stops) },
  ].filter((fact) => fact.value)

  return (
    <div className={styles.facts}>
      <dl className={styles.list}>
        {facts.map(({ icon, label, value }) => (
          <div key={label} className={styles.fact}>
            <span className={styles.icon}><Icon src={icon} size={36} /></span>
            <div>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}>{value}</dd>
            </div>
          </div>
        ))}
      </dl>
      {course.introduction && <p className={styles.introduction}>{course.introduction}</p>}
      <HashTags tags={listCourseTags(course)} />
    </div>
  )
}

export default CourseFacts
