import calendarIcon from '../../../../assets/icons/calendar.svg'
import clockIcon from '../../../../assets/icons/clock.svg'
import { describeMinutes, ESTIMATE_NOTE, TRANSPORT_LABELS } from '../../../../features/course/describe'
import { TRANSPORT_ICONS } from '../../../../features/course/transportIcons'
import type { Course } from '../../../../features/course/types'
import HashTags from '../../../../shared/components/HashTags/HashTags'
import Icon from '../../../../shared/components/Icon/Icon'
import { formatDate } from '../../../../shared/lib/date'
import styles from './CourseFacts.module.css'

/** 다녀온 날, 이동수단, 예상 소요시간 */
function CourseFacts({ course }: { course: Course }) {
  const { visitedOn, transport, estimatedMinutes, introduction, tags } = course
  const facts = [
    { icon: calendarIcon, label: '다녀온 날', value: visitedOn && formatDate(visitedOn) },
    { icon: TRANSPORT_ICONS[transport], label: '대표 이동수단', value: TRANSPORT_LABELS[transport] },
    { icon: clockIcon, label: '예상 소요시간', value: describeMinutes(estimatedMinutes) },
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
      <p className={styles.basis}>{ESTIMATE_NOTE}</p>
      {introduction && <p className={styles.introduction}>{introduction}</p>}
      <HashTags tags={tags} />
    </div>
  )
}

export default CourseFacts
