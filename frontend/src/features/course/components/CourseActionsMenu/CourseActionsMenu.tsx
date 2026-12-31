import { useState } from 'react'
import { useNavigate } from 'react-router'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import MoreMenu from '../../../../shared/components/MoreMenu/MoreMenu'
import { deleteCourse } from '../../api'
import type { Course } from '../../types'

/** 내 코스의 수정·삭제 메뉴. 삭제 전 확인을 받는다. */
function CourseActionsMenu({ course }: { course: Pick<Course, 'courseId' | 'title'> }) {
  const navigate = useNavigate()
  const [asking, setAsking] = useState(false)

  async function handleDelete() {
    await deleteCourse(course.courseId)
    navigate('/mypage', { replace: true })
  }

  return (
    <>
      <MoreMenu
        label="코스 메뉴"
        items={[
          { label: '수정', onSelect: () => navigate(`/course/my/${course.courseId}/edit`) },
          { label: '삭제', danger: true, onSelect: () => setAsking(true) },
        ]}
      />
      {asking && (
        <ConfirmDialog
          title={`'${course.title}' 코스를 삭제할까요?`}
          message="삭제하면 되돌릴 수 없어요."
          confirmLabel="삭제"
          onConfirm={handleDelete}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  )
}

export default CourseActionsMenu
