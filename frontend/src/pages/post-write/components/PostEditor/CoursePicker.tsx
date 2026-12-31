import Button from '../../../../shared/components/Button/Button'
import type { CourseChoice } from './useAttachments'
import styles from './CoursePicker.module.css'

interface CoursePickerProps {
  courses: CourseChoice[]
  onSelect: (course: CourseChoice) => void
  onCancel: () => void
}

/** 글에 붙일 내 코스를 하나 고른다. */
function CoursePicker({ courses, onSelect, onCancel }: CoursePickerProps) {
  return (
    <div className={styles.picker} role="group" aria-label="붙일 코스">
      <div className={styles.heading}>
        <p>공개한 코스 중에서 하나를 골라주세요.</p>
        <Button variant="text" onClick={onCancel}>취소</Button>
      </div>
      {courses.length === 0 && <p className="muted">아직 공개한 코스가 없어요.</p>}
      <ul className={styles.list}>
        {courses.map((course) => (
          <li key={course.courseId}>
            <button type="button" className={styles.course} onClick={() => onSelect(course)}>{course.title}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CoursePicker
