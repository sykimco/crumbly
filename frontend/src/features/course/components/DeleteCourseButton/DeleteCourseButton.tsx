import { useState } from 'react'
import { useNavigate } from 'react-router'
import Button from '../../../../shared/components/Button/Button'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import { deleteCourse } from '../../api'
import type { Course } from '../../types'

/** 내 코스를 삭제하고 마이페이지로 간다. */
function DeleteCourseButton({ course }: { course: Pick<Course, 'courseId' | 'title' | 'visitedOn'> }) {
  const navigate = useNavigate()
  const [asking, setAsking] = useState(false)

  async function handleDelete() {
    await deleteCourse(course.courseId)
    navigate(course.visitedOn ? '/mypage?courses=visited' : '/mypage', { replace: true })
  }

  return (
    <>
      <Button variant="text" onClick={() => setAsking(true)}>코스 삭제</Button>
      {asking && (
        <ConfirmDialog
          title={`'${course.title}' 코스를 삭제할까요?`}
          message={course.visitedOn ? '다녀온 기록과 한 줄도 함께 삭제되고, 되돌릴 수 없어요.' : '삭제하면 되돌릴 수 없어요.'}
          confirmLabel="삭제"
          onConfirm={handleDelete}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  )
}

export default DeleteCourseButton
